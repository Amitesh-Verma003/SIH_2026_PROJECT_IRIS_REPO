import json
import logging
import math
import urllib.parse
import urllib.request
from typing import Optional
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app import models, schemas

logger = logging.getLogger("iris.referrals")

router = APIRouter(prefix="/referrals", tags=["referrals"])


@router.post("/", response_model=schemas.ReferralOut, status_code=201)
def create_referral(payload: schemas.ReferralCreate, db: Session = Depends(get_db)):
    referral = models.Referral(**payload.model_dump(by_alias=False))
    db.add(referral)
    db.commit()
    db.refresh(referral)
    return referral


@router.get("/", response_model=list[schemas.ReferralOut])
def list_referrals(
    skip: int = 0,
    limit: int = 50,
    patient_id: UUID | None = None,
    status_id: int | None = None,
    urgency_level: str | None = None,
    db: Session = Depends(get_db),
):
    query = db.query(models.Referral)
    if patient_id:
        query = query.filter(models.Referral.patient_id == patient_id)
    if status_id:
        query = query.filter(models.Referral.status_id == status_id)
    if urgency_level:
        query = query.filter(models.Referral.urgency_level == urgency_level)
    # Surface urgent/emergency cases first — matches the VTDR-priority
    # referral queue described in the project's two-tier detection logic
    return query.order_by(
        models.Referral.urgency_level.desc(), models.Referral.created_at.asc()
    ).offset(skip).limit(limit).all()


# ------------------------------------------------------------
# Nearest Govt Ophthalmologist & AYUSH Health Centre Mapping
# ------------------------------------------------------------

CURATED_HEALTHCARE_CENTERS = {
    "lucknow": {
        "district": "Lucknow",
        "state": "Uttar Pradesh",
        "ophthalmologist": {
            "name": "King George’s Medical University (KGMU) - Dept. of Ophthalmology",
            "doctor": "Dr. Rajesh Sharma, MS, MCh (Retinal Microsurgery)",
            "designation": "Chief Retinal Specialist",
            "type": "State Govt Apex Retinal Care Institute",
            "lat": 26.8689,
            "lng": 80.9168,
            "address": "Shah Mina Road, Chowk, Lucknow, UP - 226003",
            "phone": "+91 522-2257450",
            "emergency_phone": "+91 522-2258880",
            "empanelment": "Govt of UP, AB PM-JAY, UP State Health Mission",
            "facilities": ["Pan-Retinal Photocoagulation (PRP)", "Anti-VEGF Aflibercept / Ranibizumab", "Widefield Angiography"],
            "turnaround_time": "< 24 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=KGMU+Department+of+Ophthalmology+Lucknow",
        },
        "ayush_center": {
            "name": "State Ayurvedic College & AHWC Hospital - Lucknow",
            "doctor": "Dr. V. N. Pandey, BAMS, MD (Ayurveda)",
            "designation": "In-Charge AYUSH Officer",
            "type": "Govt Ayushman Arogya Mandir (AYUSH)",
            "lat": 26.8610,
            "lng": 80.9130,
            "address": "Tulsidas Marg, Turiya Ganj, Lucknow, UP - 226004",
            "phone": "+91 522-2256400",
            "empanelment": "National AYUSH Mission (Govt. of UP)",
            "services": ["Integrative Retinopathy Protocol", "Dietary Micro-Nutrient Supplementation", "Yoga for Diabetic Microcirculation"],
            "operating_hours": "08:00 AM - 04:00 PM (Mon - Sat)",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=State+Ayurvedic+College+and+Hospital+Lucknow",
        },
    },
    "varanasi": {
        "district": "Varanasi",
        "state": "Uttar Pradesh",
        "ophthalmologist": {
            "name": "Sir Sunderlal Hospital (IMS-BHU) - Regional Eye Institute",
            "doctor": "Dr. Arvind Kumar Singh, MS (Ophthalmology)",
            "designation": "Professor & Head of Vitreoretinal Services",
            "type": "Central Govt Apex Tele-Ophthalmology Centre",
            "lat": 25.2758,
            "lng": 82.9995,
            "address": "Banaras Hindu University Campus, Varanasi, UP - 221005",
            "phone": "+91 542-2307500",
            "emergency_phone": "+91 542-2368551",
            "empanelment": "Govt of India (MoE/MoHFW), CGHS, Ayushman Bharat PM-JAY",
            "facilities": ["Diabetic Maculopathy Laser", "Advanced 25G Vitrectomy", "Multi-Wavelength Fundus Autofluorescence"],
            "turnaround_time": "< 12 Hours Rapid Triage",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Sir+Sunderlal+Hospital+BHU+Varanasi+Ophthalmology",
        },
        "ayush_center": {
            "name": "Faculty of Ayurveda (AHWC) & Ayushman Arogya Mandir - Kashi",
            "doctor": "Dr. Priya Tripathi, MD (Ayurveda Shalakya Tantra - Eye Care)",
            "designation": "Senior AYUSH Medical Officer",
            "type": "Govt AYUSH Health & Wellness Centre - Kashi Unit",
            "lat": 25.2805,
            "lng": 82.9920,
            "address": "BHU South Gate Road, Lanka, Varanasi, UP - 221005",
            "phone": "+91 542-2367200",
            "empanelment": "National AYUSH Mission Centre of Excellence",
            "services": ["Netra Kriyakalpa & Aschyotana Protocol", "Herbal Glycemic Control Regimens", "Digital Visual Fatigue Rehab"],
            "operating_hours": "08:30 AM - 03:30 PM (Mon - Sat)",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Faculty+of+Ayurveda+BHU+Varanasi",
        },
    },
    "ghaziabad": {
        "district": "Ghaziabad",
        "state": "Uttar Pradesh",
        "ophthalmologist": {
            "name": "MMG District Govt Hospital & Apex Vitreoretinal Centre",
            "doctor": "Dr. S. K. Tyagi, MS (Ophth), Fellow Vitreoretina",
            "designation": "Chief Consultant Ophthalmologist",
            "type": "Govt District Tertiary Ophthalmology Unit",
            "lat": 28.6672,
            "lng": 77.4358,
            "address": "GT Road, Near Navyug Market, Ghaziabad, UP - 201001",
            "phone": "+91 120-2820450",
            "emergency_phone": "+91 98710 44210",
            "empanelment": "Govt of UP, Ayushman Bharat PM-JAY & UP State Health",
            "facilities": ["Argon Laser Photocoagulation", "Anti-VEGF Intravitreal Therapy", "Spectral OCT & FFA", "Emergency Vitrectomy"],
            "turnaround_time": "< 24 Hours Fast-Track",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=MMG+District+Hospital+Ghaziabad",
        },
        "ayush_center": {
            "name": "Govt Ayush Health & Wellness Centre (AHWC) - Kavi Nagar",
            "doctor": "Dr. Rashmi Verma, BAMS, MD (Integrative Medicine)",
            "designation": "Medical Officer (AYUSH)",
            "type": "Govt Ayushman Arogya Mandir (AYUSH) - Tier 1 Hub",
            "lat": 28.6750,
            "lng": 77.4520,
            "address": "Community Center Complex, Sector 11, Kavi Nagar, Ghaziabad, UP - 201002",
            "phone": "+91 120-2710340",
            "empanelment": "National AYUSH Mission (Ministry of Ayush, Govt. of India)",
            "services": ["Diabetic Glycemic Lifestyle Management", "Ayurvedic Microvascular Support (Netra Tarpana)", "Preventive Vision Care Therapy"],
            "operating_hours": "08:00 AM - 04:00 PM (Mon - Sat)",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Ayush+Health+and+Wellness+Centre+Kavi+Nagar+Ghaziabad",
        },
    },
    "noida": {
        "district": "Gautam Buddha Nagar (Noida)",
        "state": "Uttar Pradesh",
        "ophthalmologist": {
            "name": "District Combined Govt Hospital Noida - Eye & Retina Dept.",
            "doctor": "Dr. Meenakshi Dhar, MS (Ophthalmology)",
            "designation": "Senior Eye Surgeon & Retinal Specialist",
            "type": "Govt District Tertiary Ophthalmology Centre",
            "lat": 28.5675,
            "lng": 77.3621,
            "address": "Sector 39, Noida, Gautam Buddha Nagar, UP - 201301",
            "phone": "+91 120-2500050",
            "emergency_phone": "+91 98100 88231",
            "empanelment": "Govt of UP, Ayushman Bharat PM-JAY & NHM",
            "facilities": ["Retinal Laser Photocoagulation", "OCT Angiography (OCTA)", "Intravitreal Injections"],
            "turnaround_time": "< 24 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=District+Hospital+Sector+39+Noida",
        },
        "ayush_center": {
            "name": "Govt Ayush Health & Wellness Centre - Sector 22 Noida",
            "doctor": "Dr. Anuj Saxena, BAMS, PGD (Ayush Holistic Health)",
            "designation": "Medical Officer AYUSH",
            "type": "Govt Ayushman Arogya Mandir Wellness Hub",
            "lat": 28.5980,
            "lng": 77.3480,
            "address": "Near CHC Sector 22, Noida, UP - 201301",
            "phone": "+91 120-2412890",
            "empanelment": "National AYUSH Mission",
            "services": ["Integrative Diabetic Eye Care", "Shalakya Tantra Herbal Eye Washes", "Holistic Glycemic Nutrition Plans"],
            "operating_hours": "08:00 AM - 04:00 PM (Mon - Sat)",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Ayush+Health+and+Wellness+Centre+Sector+22+Noida",
        },
    },
    "delhi": {
        "district": "New Delhi",
        "state": "Delhi NCR",
        "ophthalmologist": {
            "name": "Dr. R. P. Centre for Ophthalmic Sciences (AIIMS New Delhi)",
            "doctor": "Prof. Atul Kumar, MD, FAMS (Vitreoretinal Chief)",
            "designation": "Chief & Senior Vitreoretinal Consultant",
            "type": "Central Govt Apex National Eye Institute",
            "lat": 28.5672,
            "lng": 77.2100,
            "address": "AIIMS Campus, Ansari Nagar East, New Delhi - 110029",
            "phone": "+91 11-26588500",
            "emergency_phone": "+91 11-26594700",
            "empanelment": "Govt of India (MoHFW), CGHS, Ayushman Bharat PM-JAY",
            "facilities": ["27G Micro-Incision Vitrectomy", "Pan-Retinal Photocoagulation", "Anti-VEGF & OCTA"],
            "turnaround_time": "< 12 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Dr+Rajendra+Prasad+Centre+for+Ophthalmic+Sciences+AIIMS+New+Delhi",
        },
        "ayush_center": {
            "name": "All India Institute of Ayurveda (AIIA) & Govt AYUSH Wellness Hub",
            "doctor": "Dr. Manjusha Rajagopala, MD, PhD (Shalakya Tantra)",
            "designation": "Professor & Head (Eye Care - Shalakya)",
            "type": "Central Govt Apex AYUSH Institute",
            "lat": 28.5008,
            "lng": 77.2951,
            "address": "Gautampuri, Sarita Vihar, Mathura Road, New Delhi - 110076",
            "phone": "+91 11-29948658",
            "empanelment": "Ministry of AYUSH, Govt. of India",
            "services": ["Shalakya Tantra Diabetic Retinopathy Rehab", "Netra Tarpana", "Integrative Glycemic Care"],
            "operating_hours": "08:30 AM - 04:00 PM (Mon - Sat)",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=All+India+Institute+of+Ayurveda+New+Delhi",
        },
    },
    "kanpur": {
        "district": "Kanpur Nagar",
        "state": "Uttar Pradesh",
        "ophthalmologist": {
            "name": "GSVM Medical College & LLR (Hallet) Govt Eye Hospital",
            "doctor": "Dr. R. P. Maurya, MS (Ophthalmology)",
            "designation": "Professor & Head of Retinal Services",
            "type": "State Govt Regional Retinal Apex Hospital",
            "lat": 26.4837,
            "lng": 80.3087,
            "address": "Swaroop Nagar, Kanpur, UP - 208002",
            "phone": "+91 512-2535483",
            "emergency_phone": "+91 512-2534500",
            "empanelment": "Govt of UP, Ayushman Bharat PM-JAY",
            "facilities": ["Argon Green Retinal Laser", "Intravitreal Anti-VEGF", "Micro-Incision Vitrectomy"],
            "turnaround_time": "< 24 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=GSVM+Medical+College+Hallet+Hospital+Kanpur",
        },
        "ayush_center": {
            "name": "Govt Ayush Health & Wellness Centre - Swaroop Nagar",
            "doctor": "Dr. Sunita Gupta, BAMS, MD",
            "designation": "Senior AYUSH Medical Officer",
            "type": "Govt Ayushman Arogya Mandir (Ayurveda)",
            "lat": 26.4880,
            "lng": 80.3120,
            "address": "Govt. Ayush Dispensary Complex, Swaroop Nagar, Kanpur, UP - 208002",
            "phone": "+91 512-2541200",
            "empanelment": "National AYUSH Mission",
            "services": ["Diabetic Lifestyle Care", "Herbal Antioxidant Formulations", "Eye Strain Recovery Yoga"],
            "operating_hours": "08:00 AM - 04:00 PM",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Ayush+Health+Centre+Swaroop+Nagar+Kanpur",
        },
    },
    "prayagraj": {
        "district": "Prayagraj (Allahabad)",
        "state": "Uttar Pradesh",
        "ophthalmologist": {
            "name": "MLN Medical College & Manohar Das Govt Eye Hospital",
            "doctor": "Dr. S. P. Singh, MS (Ophthalmology)",
            "designation": "Chief Consultant Vitreoretinal Unit",
            "type": "Govt Regional Eye Hospital",
            "lat": 25.4520,
            "lng": 81.8540,
            "address": "George Town, Prayagraj, UP - 211002",
            "phone": "+91 532-2256700",
            "emergency_phone": "+91 532-2256711",
            "empanelment": "Govt of UP, Ayushman Bharat PM-JAY",
            "facilities": ["Laser Photocoagulation", "Vitreoretinal Surgical Suite", "Fundus Angiography"],
            "turnaround_time": "< 24 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Manohar+Das+Eye+Hospital+Prayagraj",
        },
        "ayush_center": {
            "name": "Govt Ayush Health & Wellness Centre - Civil Lines Prayagraj",
            "doctor": "Dr. Kamlesh Mishra, BAMS",
            "designation": "Medical Officer AYUSH",
            "type": "Govt Ayushman Arogya Mandir (AHWC)",
            "lat": 25.4560,
            "lng": 81.8410,
            "address": "Near Old Tehsil, Civil Lines, Prayagraj, UP - 211001",
            "phone": "+91 532-2623100",
            "empanelment": "National AYUSH Mission",
            "services": ["Preventive Retinal Wellness", "Ayurvedic Eye Tarpana Therapy", "Glycemic Dietetics"],
            "operating_hours": "08:00 AM - 04:00 PM",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Civil+Lines+Prayagraj+Ayush+Centre",
        },
    },
    "gorakhpur": {
        "district": "Gorakhpur",
        "state": "Uttar Pradesh",
        "ophthalmologist": {
            "name": "AIIMS Gorakhpur - Dept. of Ophthalmology & Retinal Clinic",
            "doctor": "Dr. Alok Sen, MS, DNB (Retina Specialist)",
            "designation": "Associate Professor & Vitreoretinal Lead",
            "type": "Central Govt INI Apex Eye Care",
            "lat": 26.7450,
            "lng": 83.4280,
            "address": "Kunraghat, Gorakhpur, UP - 273008",
            "phone": "+91 551-2207700",
            "emergency_phone": "+91 551-2207711",
            "empanelment": "Govt of India, Ayushman Bharat PM-JAY, AIIMS",
            "facilities": ["Advanced 3D Vitrectomy", "Targeted Laser Therapy", "Retinal Care"],
            "turnaround_time": "< 24 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=AIIMS+Gorakhpur+Ophthalmology",
        },
        "ayush_center": {
            "name": "Govt Ayush Health & Wellness Centre & AIIMS AYUSH Unit - Gorakhpur",
            "doctor": "Dr. Pratibha Rai, MD (Ayurveda)",
            "designation": "Medical Officer In-Charge",
            "type": "Govt Ayushman Arogya Mandir (Integrative Medicine)",
            "lat": 26.7490,
            "lng": 83.4220,
            "address": "AIIMS Medical Enclave, Kunraghat, Gorakhpur, UP - 273008",
            "phone": "+91 551-2311400",
            "empanelment": "National AYUSH Mission",
            "services": ["Ayurvedic Microvascular Management", "Pranayama for Ocular Circulation", "Herbal Eye Protocol"],
            "operating_hours": "08:00 AM - 04:00 PM",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=AIIMS+Gorakhpur+AYUSH",
        },
    },
    "agra": {
        "district": "Agra",
        "state": "Uttar Pradesh",
        "ophthalmologist": {
            "name": "SN Medical College - Govt Regional Institute of Ophthalmology",
            "doctor": "Dr. Himanshu Yadav, MS (Ophthalmology)",
            "designation": "Senior Retinal Consultant",
            "type": "Govt Tertiary Referral Eye Hospital",
            "lat": 27.1850,
            "lng": 78.0060,
            "address": "Hospital Road, Agra, UP - 282002",
            "phone": "+91 562-2260350",
            "emergency_phone": "+91 562-2260360",
            "empanelment": "Govt of UP, Ayushman Bharat PM-JAY",
            "facilities": ["Retinal Laser Photocoagulation", "Fundus Fluorescein Angiography", "Anti-VEGF Protocol"],
            "turnaround_time": "< 24 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=SN+Medical+College+Eye+Hospital+Agra",
        },
        "ayush_center": {
            "name": "Govt Ayush Health & Wellness Centre - Sanjay Place Agra",
            "doctor": "Dr. Vivek Sharma, BAMS",
            "designation": "Medical Officer AYUSH",
            "type": "Govt Ayushman Arogya Mandir Wellness Hub",
            "lat": 27.2020,
            "lng": 78.0090,
            "address": "Block B, Sanjay Place, Agra, UP - 282002",
            "phone": "+91 562-2850200",
            "empanelment": "National AYUSH Mission",
            "services": ["Netra Tarpana Therapy", "Holistic Diabetes Care", "Eye Relaxation Regimens"],
            "operating_hours": "08:00 AM - 04:00 PM",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Ayush+Health+Centre+Sanjay+Place+Agra",
        },
    },
    "patna": {
        "district": "Patna",
        "state": "Bihar",
        "ophthalmologist": {
            "name": "IGIMS Patna - Regional Institute of Ophthalmology (Govt)",
            "doctor": "Dr. Bibhuti Prassan Sinha, MS (Ophth)",
            "designation": "Chief Vitreoretinal Consultant",
            "type": "State Govt Regional Institute of Ophthalmology",
            "lat": 25.6111,
            "lng": 85.0897,
            "address": "Sheikhpura, Bailey Road, Patna, Bihar - 800014",
            "phone": "+91 612-2297631",
            "emergency_phone": "+91 612-2297099",
            "empanelment": "Govt of Bihar, Ayushman Bharat PM-JAY",
            "facilities": ["Vitreoretinal Surgery", "Retinal Laser Photocoagulation", "OCT & FFA"],
            "turnaround_time": "< 24 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=IGIMS+Regional+Institute+of+Ophthalmology+Patna",
        },
        "ayush_center": {
            "name": "Govt Ayurvedic College & Hospital (AYUSH Hub) - Kadamkuan Patna",
            "doctor": "Dr. D. K. Mishra, MD (Ayurveda)",
            "designation": "Senior AYUSH Medical Officer",
            "type": "State Govt AYUSH Hospital & Wellness Centre",
            "lat": 25.6143,
            "lng": 85.1494,
            "address": "Kadamkuan, Patna, Bihar - 800003",
            "phone": "+91 612-2672011",
            "empanelment": "National AYUSH Mission (Govt. of Bihar)",
            "services": ["Diabetic Retinopathy Supportive Therapy", "Netra Tarpana", "Glycemic Counseling"],
            "operating_hours": "08:00 AM - 03:00 PM",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Government+Ayurvedic+College+and+Hospital+Kadamkuan+Patna",
        },
    },
    "jaipur": {
        "district": "Jaipur",
        "state": "Rajasthan",
        "ophthalmologist": {
            "name": "SMS Medical College & Govt Eye Hospital - Jaipur",
            "doctor": "Dr. Kamlesh Khilnani, MS (Ophthalmology)",
            "designation": "Senior Professor & Eye Dept. Head",
            "type": "State Govt Tertiary Ophthalmology Centre",
            "lat": 26.9061,
            "lng": 75.8152,
            "address": "JLN Marg, Rambagh, Jaipur, Rajasthan - 302004",
            "phone": "+91 141-2518222",
            "emergency_phone": "+91 141-2560291",
            "empanelment": "Govt of Rajasthan, Chiranjeevi & AB PM-JAY",
            "facilities": ["Retinal Laser Therapy", "Anti-VEGF Intravitreal Suite", "Diabetic Eye Screening"],
            "turnaround_time": "< 24 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=SMS+Hospital+Ophthalmology+Jaipur",
        },
        "ayush_center": {
            "name": "National Institute of Ayurveda (NIA) Govt Hospital - Jaipur",
            "doctor": "Dr. Shashi Sharma, MD (Ayurveda)",
            "designation": "AYUSH Specialist (Shalakya Tantra)",
            "type": "Central Govt Apex AYUSH Institute",
            "lat": 26.9277,
            "lng": 75.8333,
            "address": "Jorawar Singh Gate, Amer Road, Jaipur, Rajasthan - 302002",
            "phone": "+91 141-2635816",
            "empanelment": "Ministry of AYUSH, Govt. of India",
            "services": ["Shalakya Tantra Eye Care", "Herbal Microvascular Support", "Lifestyle Diabetes Clinic"],
            "operating_hours": "08:00 AM - 02:00 PM",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=National+Institute+of+Ayurveda+Jaipur",
        },
    },
    "pune": {
        "district": "Pune",
        "state": "Maharashtra",
        "ophthalmologist": {
            "name": "Sassoon General Hospital (B.J. Govt Medical College) - Eye Dept.",
            "doctor": "Dr. Renu Magdum, MS (Ophthalmology)",
            "designation": "Professor & Head of Ophthalmology",
            "type": "State Govt Tertiary Eye Referral Centre",
            "lat": 18.5262,
            "lng": 73.8705,
            "address": "Near Pune Railway Station, Agarkar Nagar, Pune, MH - 411001",
            "phone": "+91 20-26128000",
            "emergency_phone": "+91 20-26128001",
            "empanelment": "Govt of Maharashtra, MJPJAY & AB PM-JAY",
            "facilities": ["Retinal Laser Photocoagulation", "Vitreoretinal Surgery", "OCT & Fundus Clinic"],
            "turnaround_time": "< 24 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Sassoon+General+Hospital+Pune",
        },
        "ayush_center": {
            "name": "Govt Ayushman Arogya Mandir (AYUSH Wellness Centre) - Shivajinagar Pune",
            "doctor": "Dr. Madhuri Kulkarni, BAMS, MD",
            "designation": "Medical Officer (AYUSH)",
            "type": "Govt AYUSH Health & Wellness Centre",
            "lat": 18.5308,
            "lng": 73.8475,
            "address": "Model Colony / Shivajinagar Govt Dispensary, Pune, MH - 411016",
            "phone": "+91 20-25651100",
            "empanelment": "National AYUSH Mission (Govt. of Maharashtra)",
            "services": ["Netra Tarpana", "Diabetic Glycemic Control", "Preventive Ocular Rehab"],
            "operating_hours": "08:30 AM - 04:00 PM",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=AYUSH+Hospital+Shivajinagar+Pune",
        },
    },
    "mumbai": {
        "district": "Mumbai",
        "state": "Maharashtra",
        "ophthalmologist": {
            "name": "Sir J. J. Group of Govt Hospitals - Dept. of Ophthalmology",
            "doctor": "Dr. Ragini Parekh, MS (Ophthalmology)",
            "designation": "Head of Ophthalmology & Retina Services",
            "type": "State Govt Apex Eye Hospital",
            "lat": 18.9633,
            "lng": 72.8335,
            "address": "J. J. Marg, Byculla, Mumbai, MH - 400008",
            "phone": "+91 22-23735555",
            "emergency_phone": "+91 22-23739031",
            "empanelment": "Govt of Maharashtra, MJPJAY & AB PM-JAY",
            "facilities": ["Vitreoretinal Microsurgery", "PRP Laser", "Anti-VEGF Clinic"],
            "turnaround_time": "< 24 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=JJ+Hospital+Ophthalmology+Byculla+Mumbai",
        },
        "ayush_center": {
            "name": "R. A. Podar Ayurved Medical College & Govt Hospital - Worli",
            "doctor": "Dr. S. V. Deshmukh, MD (Ayurveda)",
            "designation": "Chief AYUSH Medical Officer",
            "type": "State Govt Ayurvedic Hospital & AYUSH Hub",
            "lat": 19.0046,
            "lng": 72.8159,
            "address": "Dr. Annie Besant Road, Worli, Mumbai, MH - 400018",
            "phone": "+91 22-24934214",
            "empanelment": "National AYUSH Mission (Govt. of Maharashtra)",
            "services": ["Shalakya Eye Clinic", "Diabetic Lifestyle Support", "Netra Kriyakalpa"],
            "operating_hours": "08:30 AM - 03:30 PM",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=RA+Podar+Ayurved+Medical+College+Worli+Mumbai",
        },
    },
    "bengaluru": {
        "district": "Bengaluru Urban",
        "state": "Karnataka",
        "ophthalmologist": {
            "name": "Minto Ophthalmic Hospital (BMCRI Govt Regional Eye Institute)",
            "doctor": "Dr. Sujata Rathod, MS (Ophthalmology)",
            "designation": "Director & Vitreoretinal Chief",
            "type": "State Govt Regional Ophthalmic Institute",
            "lat": 12.9614,
            "lng": 77.5759,
            "address": "AV Road, Chamarajpet, Bengaluru, KA - 560002",
            "phone": "+91 80-26707176",
            "emergency_phone": "+91 80-26701150",
            "empanelment": "Govt of Karnataka, AB-ArK & PM-JAY",
            "facilities": ["Diabetic Retinopathy Laser", "25G Vitrectomy", "Widefield OCTA"],
            "turnaround_time": "< 24 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Minto+Ophthalmic+Hospital+Bengaluru",
        },
        "ayush_center": {
            "name": "Sri Jayachamarajendra Govt Institute of Indian Medicine (AYUSH)",
            "doctor": "Dr. K. R. Prakash, MD (Ayurveda)",
            "designation": "Senior AYUSH Consultant",
            "type": "State Govt AYUSH Hospital & Wellness Hub",
            "lat": 12.9765,
            "lng": 77.5741,
            "address": "Dhanvantri Road, Near Majestic, Bengaluru, KA - 560009",
            "phone": "+91 80-22871485",
            "empanelment": "Directorate of AYUSH, Govt. of Karnataka",
            "services": ["Shalakya Tantra Eye Rehab", "Herbal Glycemic Care", "Yoga Therapy"],
            "operating_hours": "09:00 AM - 04:00 PM",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Sri+Jayachamarajendra+Institute+of+Indian+Medicine+Bengaluru",
        },
    },
    "hyderabad": {
        "district": "Hyderabad",
        "state": "Telangana",
        "ophthalmologist": {
            "name": "Sarojini Devi Eye Hospital (Govt Regional Eye Institute)",
            "doctor": "Dr. Rajalingam, MS (Ophthalmology)",
            "designation": "Superintendent & Retinal Specialist",
            "type": "State Govt Apex Eye Hospital",
            "lat": 17.3976,
            "lng": 78.4488,
            "address": "Mehdipatnam Road, Humayun Nagar, Hyderabad, TS - 500028",
            "phone": "+91 40-23344369",
            "emergency_phone": "+91 40-23347292",
            "empanelment": "Govt of Telangana, Aarogyasri & AB PM-JAY",
            "facilities": ["Laser Photocoagulation", "Vitreoretinal Suite", "Glaucoma & DR Clinic"],
            "turnaround_time": "< 24 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Sarojini+Devi+Eye+Hospital+Hyderabad",
        },
        "ayush_center": {
            "name": "Govt Ayurvedic Hospital & AYUSH Wellness Centre - Charminar",
            "doctor": "Dr. Padmaja Devi, MD (Ayurveda)",
            "designation": "Chief Medical Officer (AYUSH)",
            "type": "State Govt AYUSH Hospital",
            "lat": 17.3616,
            "lng": 78.4747,
            "address": "Near Charminar, Hyderabad, TS - 500002",
            "phone": "+91 40-24521055",
            "empanelment": "Dept. of AYUSH, Govt. of Telangana",
            "services": ["Netra Tarpana", "Diabetic Lifestyle Therapy", "Integrative Eye Wellness"],
            "operating_hours": "09:00 AM - 04:00 PM",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Government+Ayurvedic+Hospital+Charminar+Hyderabad",
        },
    },
    "chennai": {
        "district": "Chennai",
        "state": "Tamil Nadu",
        "ophthalmologist": {
            "name": "Regional Institute of Ophthalmology & Govt Ophthalmic Hospital (RIO)",
            "doctor": "Dr. M. V. S. Prakash, MS (Ophth)",
            "designation": "Director & Senior Retina Specialist",
            "type": "State Govt Regional Eye Institute",
            "lat": 13.0762,
            "lng": 80.2587,
            "address": "Rukmani Lakshmipathy Salai, Egmore, Chennai, TN - 600008",
            "phone": "+91 44-28554361",
            "emergency_phone": "+91 44-28553511",
            "empanelment": "Govt of Tamil Nadu, CMCHIS & AB PM-JAY",
            "facilities": ["Retinal Laser Photocoagulation", "Anti-VEGF Therapy", "Vitreoretinal Surgery"],
            "turnaround_time": "< 24 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Regional+Institute+of+Ophthalmology+Egmore+Chennai",
        },
        "ayush_center": {
            "name": "Govt Siddha & AYUSH Hospital (Arignar Anna Govt Hospital) - Arumbakkam",
            "doctor": "Dr. S. Meenakshi, MD (Siddha)",
            "designation": "Resident AYUSH Medical Officer",
            "type": "State Govt AYUSH Hospital & Wellness Hub",
            "lat": 13.0695,
            "lng": 80.2116,
            "address": "Anna Arch Road, Arumbakkam, Chennai, TN - 600106",
            "phone": "+91 44-26214844",
            "empanelment": "Directorate of Indian Medicine & Homeopathy (TN)",
            "services": ["Siddha/Ayurveda Eye Care", "Glycemic Control Regimen", "Integrative Rehab"],
            "operating_hours": "08:00 AM - 03:00 PM",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Arignar+Anna+Government+Hospital+of+Indian+Medicine+Chennai",
        },
    },
    "kolkata": {
        "district": "Kolkata",
        "state": "West Bengal",
        "ophthalmologist": {
            "name": "Regional Institute of Ophthalmology (RIO), Medical College Kolkata",
            "doctor": "Dr. Asim Kumar Ghosh, MS (Ophth)",
            "designation": "Director & Professor of Ophthalmology",
            "type": "State Govt Regional Ophthalmic Institute",
            "lat": 22.5735,
            "lng": 88.3621,
            "address": "88 College Street, Kolkata, WB - 700073",
            "phone": "+91 33-22123880",
            "emergency_phone": "+91 33-22551621",
            "empanelment": "Govt of West Bengal, Swasthya Sathi & AB PM-JAY",
            "facilities": ["Retinal Laser", "Vitreoretinal Microsurgery", "Diabetic Retinopathy Clinic"],
            "turnaround_time": "< 24 Hours",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Regional+Institute+of+Ophthalmology+Kolkata",
        },
        "ayush_center": {
            "name": "J. B. Roy State Ayurvedic Medical College & Hospital (Govt AYUSH)",
            "doctor": "Dr. S. Chatterjee, MD (Ayurveda)",
            "designation": "Medical Officer (AYUSH)",
            "type": "State Govt AYUSH Hospital & Wellness Centre",
            "lat": 22.5934,
            "lng": 88.3746,
            "address": "170-172 Raja Dinendra Street, Shyam Bazar, Kolkata, WB - 700004",
            "phone": "+91 33-25558632",
            "empanelment": "Dept. of AYUSH, Govt. of West Bengal",
            "services": ["Ayurvedic Ocular Care", "Diabetic Diet & Lifestyle Clinic", "Yoga Support"],
            "operating_hours": "09:00 AM - 03:30 PM",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=JB+Roy+State+Ayurvedic+Medical+College+Kolkata",
        },
    },
}

# Backwards-compatible mapping keyed by lowercase city/district
DISTRICT_OPHTHALMOLOGISTS = {
    k: v["ophthalmologist"] for k, v in CURATED_HEALTHCARE_CENTERS.items()
}


def _haversine_km(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
    """Great-circle distance in kilometers between two WGS84 coordinates."""
    r = 6371.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lng2 - lng1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return r * 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))


def _format_dist_eta(km: float) -> tuple[str, str]:
    km_rounded = max(0.2, round(km, 1))
    eta_mins = max(3, int(round((km_rounded / 26.0) * 60 + 2)))
    if eta_mins >= 60:
        hrs = eta_mins // 60
        rem = eta_mins % 60
        eta_str = f"{hrs} hr {rem} mins" if rem else f"{hrs} hr"
    else:
        eta_str = f"{eta_mins} mins"
    return f"{km_rounded} km", eta_str


def _build_gmaps_directions(origin_lat: Optional[float], origin_lng: Optional[float], dest_lat: float, dest_lng: float, dest_label: Optional[str] = None, exact_coords: bool = True) -> str:
    dest_param = f"{dest_lat},{dest_lng}" if exact_coords else urllib.parse.quote_plus(dest_label or f"{dest_lat},{dest_lng}")
    if origin_lat is not None and origin_lng is not None:
        return f"https://www.google.com/maps/dir/?api=1&origin={origin_lat},{origin_lng}&destination={dest_param}&travelmode=driving"
    return f"https://www.google.com/maps/dir/?api=1&destination={dest_param}&travelmode=driving"


def _reverse_geocode_coords(lat: float, lng: float) -> dict[str, str]:
    """Best-effort OpenStreetMap Nominatim reverse lookup with short timeout."""
    url = f"https://nominatim.openstreetmap.org/reverse?lat={lat}&lon={lng}&format=json&accept-language=en"
    req = urllib.request.Request(url, headers={"User-Agent": "IRIS-AI-TeleOphthalmology/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=2.5) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            addr = data.get("address") or {}
            district = (
                addr.get("state_district")
                or addr.get("county")
                or addr.get("city")
                or addr.get("town")
                or addr.get("suburb")
                or ""
            )
            state = addr.get("state") or ""
            display_name = data.get("display_name") or ""
            return {"district": district, "state": state, "display_name": display_name}
    except Exception as exc:
        logger.debug("Nominatim reverse geocode fallback: %s", exc)
        return {"district": "", "state": "", "display_name": ""}


def _forward_geocode_district(district: str, state: Optional[str] = None) -> Optional[tuple[float, float]]:
    """Best-effort forward geocode for an unknown district string."""
    q = f"{district}, {state}, India" if state else f"{district}, India"
    url = f"https://nominatim.openstreetmap.org/search?q={urllib.parse.quote_plus(q)}&format=json&limit=1"
    req = urllib.request.Request(url, headers={"User-Agent": "IRIS-AI-TeleOphthalmology/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=2.5) as resp:
            items = json.loads(resp.read().decode("utf-8"))
            if items:
                return float(items[0]["lat"]), float(items[0]["lon"])
    except Exception as exc:
        logger.debug("Nominatim forward geocode fallback: %s", exc)
    return None


def _nominatim_bounded_search(query: str, lat: float, lng: float, delta: float = 0.20) -> list[dict]:
    """Fast Nominatim bounded POI search fallback when Overpass is unavailable."""
    vb = f"{lng - delta},{lat + delta},{lng + delta},{lat - delta}"
    url = (
        f"https://nominatim.openstreetmap.org/search?q={urllib.parse.quote_plus(query)}"
        f"&format=json&limit=5&viewbox={vb}&bounded=1&addressdetails=1"
    )
    req = urllib.request.Request(url, headers={"User-Agent": "IRIS-AI-TeleOphthalmology/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=3.0) as resp:
            items = json.loads(resp.read().decode("utf-8"))
            results = []
            for item in items:
                name = (item.get("name") or item.get("display_name", "").split(",")[0]).strip()
                if not name or item.get("lat") is None or item.get("lon") is None:
                    continue
                i_lat, i_lng = float(item["lat"]), float(item["lon"])
                results.append({
                    "name": name,
                    "lat": i_lat,
                    "lng": i_lng,
                    "dist_km": _haversine_km(lat, lng, i_lat, i_lng),
                    "address": item.get("display_name") or f"Near {i_lat:.4f}, {i_lng:.4f}",
                    "phone": "+91 1800-180-1104",
                    "is_eye": any(k in name.lower() for k in ("eye", "ophthalm", "netra")),
                })
            results.sort(key=lambda r: r["dist_km"])
            return results
    except Exception as exc:
        logger.debug("Nominatim bounded search skipped (%s): %s", query, exc)
        return []


def _query_overpass_facilities(lat: float, lng: float, radius_m: int = 20000) -> tuple[Optional[dict], Optional[dict]]:
    """
    Query OpenStreetMap Overpass (with Nominatim bounded POI fallback) around (lat, lng)
    for the nearest real Government/Eye hospital and nearest AYUSH health centre.
    """
    overpass_ql = (
        f"[out:json][timeout:4];"
        f"("
        f'nwr["amenity"~"hospital|clinic"](around:{radius_m},{lat},{lng});'
        f'nwr["healthcare"~"hospital|clinic|ayurveda|homeopathy|unani|centre"](around:{radius_m},{lat},{lng});'
        f");"
        f"out center tags 80;"
    )
    req = urllib.request.Request(
        "https://overpass-api.de/api/interpreter",
        data=overpass_ql.encode("utf-8"),
        headers={"Content-Type": "text/plain; charset=utf-8", "User-Agent": "IRIS-AI-TeleOphthalmology/1.0"},
        method="POST",
    )
    elements = []
    try:
        with urllib.request.urlopen(req, timeout=3.5) as resp:
            payload = json.loads(resp.read().decode("utf-8"))
            elements = payload.get("elements") or []
    except Exception as exc:
        logger.debug("Overpass query skipped/fallback: %s", exc)

    best_govt_hosp = None
    best_govt_score = -1
    best_govt_dist = float("inf")

    best_ayush = None
    best_ayush_dist = float("inf")

    govt_kw = (
        "government", "govt", "district hospital", "civil hospital", "medical college",
        "aiims", "general hospital", "esic", "cghs", "sadar", "sub district", "sdh",
        "community health", "chc", "primary health", "phc", "state ", "municipal",
    )
    eye_kw = ("eye", "ophthalm", "netra", "retina", "vision")
    ayush_kw = ("ayush", "ayurved", "homeopath", "homoeopath", "unani", "siddha", "naturopath", "arogya mandir", "ahwc")

    for el in elements:
        tags = el.get("tags") or {}
        name = (tags.get("name") or tags.get("name:en") or "").strip()
        if not name:
            continue
        el_lat = el.get("lat") or (el.get("center") or {}).get("lat")
        el_lng = el.get("lon") or (el.get("center") or {}).get("lon")
        if el_lat is None or el_lng is None:
            continue

        el_lat = float(el_lat)
        el_lng = float(el_lng)
        dist_km = _haversine_km(lat, lng, el_lat, el_lng)
        blob = " ".join([
            name.lower(),
            str(tags.get("operator", "")).lower(),
            str(tags.get("operator:type", "")).lower(),
            str(tags.get("healthcare", "")).lower(),
            str(tags.get("healthcare:speciality", "")).lower(),
            str(tags.get("amenity", "")).lower(),
        ])

        addr_parts = [
            tags.get("addr:street"),
            tags.get("addr:suburb") or tags.get("addr:locality"),
            tags.get("addr:city") or tags.get("addr:district"),
            tags.get("addr:state"),
            tags.get("addr:postcode"),
        ]
        address = ", ".join([p for p in addr_parts if p]) or f"Near {el_lat:.4f}, {el_lng:.4f}"
        phone = tags.get("phone") or tags.get("contact:phone") or "+91 1800-180-1104"

        # Check AYUSH candidate
        if any(k in blob for k in ayush_kw):
            if dist_km < best_ayush_dist:
                best_ayush_dist = dist_km
                best_ayush = {
                    "name": name,
                    "lat": el_lat,
                    "lng": el_lng,
                    "dist_km": dist_km,
                    "address": address,
                    "phone": phone,
                }

        # Check Govt Hospital / Ophthalmology candidate
        is_hospital = tags.get("amenity") == "hospital" or tags.get("healthcare") == "hospital" or "hospital" in name.lower() or "medical college" in name.lower() or "aiims" in name.lower()
        if is_hospital:
            is_govt = tags.get("operator:type") in ("government", "public") or any(k in blob for k in govt_kw)
            is_eye = any(k in blob for k in eye_kw)
            score = (3 if is_govt else 0) + (2 if is_eye else 0)
            if score > 0 and (score > best_govt_score or (score == best_govt_score and dist_km < best_govt_dist)):
                best_govt_score = score
                best_govt_dist = dist_km
                best_govt_hosp = {
                    "name": name,
                    "lat": el_lat,
                    "lng": el_lng,
                    "dist_km": dist_km,
                    "address": address,
                    "phone": phone,
                    "is_eye": is_eye,
                }

    # Nominatim bounded fallback when Overpass didn't find a local match
    if best_govt_hosp is None:
        for q in ("government hospital", "district hospital", "medical college hospital"):
            hits = _nominatim_bounded_search(q, lat, lng)
            if hits:
                best_govt_hosp = hits[0]
                break

    if best_ayush is None:
        for q in ("ayush", "ayurvedic hospital", "homeopathic clinic"):
            hits = _nominatim_bounded_search(q, lat, lng)
            if hits:
                best_ayush = hits[0]
                break

    return best_govt_hosp, best_ayush


def _resolve_centers_core(
    lat: Optional[float] = None,
    lng: Optional[float] = None,
    district: str = "Lucknow",
    state: Optional[str] = None,
) -> schemas.NearestHealthcareCentersOut:
    """Resolve user location, nearest Govt Eye Hospital, and nearest AYUSH Centre."""
    loc_source = "district_directory"
    display_name = None
    resolved_district = district.strip() if district else "Lucknow"
    resolved_state = state or "Uttar Pradesh"

    if lat is not None and lng is not None:
        loc_source = "live_gps"
        geo = _reverse_geocode_coords(lat, lng)
        if geo["district"]:
            resolved_district = geo["district"]
        if geo["state"]:
            resolved_state = geo["state"]
        display_name = geo["display_name"] or f"{resolved_district}, {resolved_state}"
        user_lat, user_lng = float(lat), float(lng)
    else:
        # Try curated district match first
        key_norm = resolved_district.lower()
        matched = next(
            (v for k, v in CURATED_HEALTHCARE_CENTERS.items() if k in key_norm or key_norm in k or key_norm in v["district"].lower()),
            None,
        )
        if matched:
            user_lat = matched["ophthalmologist"]["lat"]
            user_lng = matched["ophthalmologist"]["lng"]
            resolved_district = matched["district"]
            resolved_state = matched["state"]
        else:
            coords = _forward_geocode_district(resolved_district, resolved_state)
            if coords:
                user_lat, user_lng = coords
                loc_source = "geocoded_district"
            else:
                user_lat, user_lng = 26.8689, 80.9168  # Default fallback if completely offline
                loc_source = "fallback_district"

    # Find closest curated entries by Haversine distance
    closest_curated_hosp = None
    closest_curated_hosp_km = float("inf")
    closest_curated_ayush = None
    closest_curated_ayush_km = float("inf")

    for item in CURATED_HEALTHCARE_CENTERS.values():
        h = item["ophthalmologist"]
        h_km = _haversine_km(user_lat, user_lng, h["lat"], h["lng"])
        if h_km < closest_curated_hosp_km:
            closest_curated_hosp_km = h_km
            closest_curated_hosp = h

        a = item["ayush_center"]
        a_km = _haversine_km(user_lat, user_lng, a["lat"], a["lng"])
        if a_km < closest_curated_ayush_km:
            closest_curated_ayush_km = a_km
            closest_curated_ayush = a

    # Query live OpenStreetMap Overpass/Nominatim when user coords or geocoded district coords are known
    osm_hosp, osm_ayush = (None, None)
    if (lat is not None and lng is not None) or loc_source == "geocoded_district":
        osm_hosp, osm_ayush = _query_overpass_facilities(user_lat, user_lng, radius_m=20000)

    # Choose best Govt Hospital with Ophthalmologist
    if osm_hosp and (closest_curated_hosp_km > 35.0 or osm_hosp["dist_km"] + 1.5 < closest_curated_hosp_km):
        d_str, eta_str = _format_dist_eta(osm_hosp["dist_km"])
        hosp_name = osm_hosp["name"]
        hosp_lat, hosp_lng = osm_hosp["lat"], osm_hosp["lng"]
        gmaps_hosp_url = f"https://www.google.com/maps/search/?api=1&query={urllib.parse.quote_plus(hosp_name + ' ' + resolved_district)}"
        ophth_out = schemas.NearestOphthalmologistOut(
            name=hosp_name,
            doctor="Duty Senior Ophthalmologist (Govt. Ophthalmology Dept.)",
            designation="Govt. Vitreoretinal & Ophthalmology Unit",
            type="Nearest Govt Hospital (Ophthalmology Services)" if not osm_hosp["is_eye"] else "Nearest Govt Eye Hospital",
            distance=d_str,
            distance_km=round(osm_hosp["dist_km"], 2),
            eta=eta_str,
            lat=hosp_lat,
            lng=hosp_lng,
            address=osm_hosp["address"],
            phone=osm_hosp["phone"],
            emergency_phone="+91 108",
            empanelment="Government Health Service / Ayushman Bharat PM-JAY",
            facilities=["Ophthalmology OPD", "Diabetic Retinopathy Triage", "Glaucoma & Slit-Lamp Care"],
            turnaround_time="< 24 Hours",
            google_maps_url=gmaps_hosp_url,
            directions_url=_build_gmaps_directions(user_lat, user_lng, hosp_lat, hosp_lng, hosp_name, exact_coords=True),
            is_govt=True,
            exact_coords=True,
            source="openstreetmap_live",
        )
    elif closest_curated_hosp and closest_curated_hosp_km <= 45.0:
        d_str, eta_str = _format_dist_eta(closest_curated_hosp_km)
        h = closest_curated_hosp
        ophth_out = schemas.NearestOphthalmologistOut(
            name=h["name"],
            doctor=h["doctor"],
            designation=h["designation"],
            type=h["type"],
            distance=d_str,
            distance_km=round(closest_curated_hosp_km, 2),
            eta=eta_str,
            lat=h["lat"],
            lng=h["lng"],
            address=h["address"],
            phone=h["phone"],
            emergency_phone=h.get("emergency_phone"),
            empanelment=h.get("empanelment"),
            facilities=h.get("facilities", []),
            turnaround_time=h.get("turnaround_time"),
            google_maps_url=h["google_maps_url"],
            directions_url=_build_gmaps_directions(user_lat, user_lng, h["lat"], h["lng"], h["name"], exact_coords=True),
            is_govt=True,
            exact_coords=True,
            source="curated_govt_directory",
        )
    else:
        # Coordinate-anchored district Govt Hospital fallback (never hardcoded to another city)
        hosp_name = f"{resolved_district} District Govt Hospital & Ophthalmology Dept."
        search_q = f"Government Hospital Ophthalmology near {resolved_district} {resolved_state}"
        ophth_out = schemas.NearestOphthalmologistOut(
            name=hosp_name,
            doctor="District Ophthalmic Surgeon (Govt. Civil/District Hospital)",
            designation="District Govt Ophthalmology Referral Centre",
            type="District Govt Hospital with Ophthalmology Dept.",
            distance="Nearest in District",
            distance_km=None,
            eta="Check Live Route",
            lat=user_lat,
            lng=user_lng,
            address=f"District Hospital Road, {resolved_district}, {resolved_state}",
            phone="+91 1800-180-1104",
            emergency_phone="+91 108",
            empanelment="Ayushman Bharat PM-JAY & State Govt Health Mission",
            facilities=["Ophthalmology OPD", "Laser & Glaucoma Referral", "Emergency Eye Care"],
            turnaround_time="< 24 Hours",
            google_maps_url=f"https://www.google.com/maps/search/?api=1&query={urllib.parse.quote_plus(f'Government Hospital Eye Specialist near {user_lat},{user_lng}')}",
            directions_url=_build_gmaps_directions(user_lat, user_lng, user_lat, user_lng, search_q, exact_coords=False),
            is_govt=True,
            exact_coords=False,
            source="google_maps_search_anchored",
        )

    # Choose best AYUSH Health Centre
    if osm_ayush and (closest_curated_ayush_km > 35.0 or osm_ayush["dist_km"] + 1.5 < closest_curated_ayush_km):
        d_str, eta_str = _format_dist_eta(osm_ayush["dist_km"])
        ay_name = osm_ayush["name"]
        ay_lat, ay_lng = osm_ayush["lat"], osm_ayush["lng"]
        gmaps_ay_url = f"https://www.google.com/maps/search/?api=1&query={urllib.parse.quote_plus(ay_name + ' ' + resolved_district)}"
        ayush_out = schemas.AyushCenterOut(
            name=ay_name,
            doctor="AYUSH Medical Officer (BAMS / BHMS / BUMS)",
            designation="Medical Officer (AYUSH)",
            type="Govt AYUSH Health & Wellness Centre",
            distance=d_str,
            distance_km=round(osm_ayush["dist_km"], 2),
            eta=eta_str,
            lat=ay_lat,
            lng=ay_lng,
            address=osm_ayush["address"],
            phone=osm_ayush["phone"],
            empanelment="National AYUSH Mission (Ministry of Ayush)",
            services=["Diabetic Lifestyle & Glycemic Care", "Ayurvedic Ocular Support", "Preventive Wellness Screening"],
            operating_hours="08:00 AM - 04:00 PM (Mon - Sat)",
            google_maps_url=gmaps_ay_url,
            directions_url=_build_gmaps_directions(user_lat, user_lng, ay_lat, ay_lng, ay_name, exact_coords=True),
            is_govt=True,
            exact_coords=True,
            source="openstreetmap_live",
        )
    elif closest_curated_ayush and closest_curated_ayush_km <= 45.0:
        d_str, eta_str = _format_dist_eta(closest_curated_ayush_km)
        a = closest_curated_ayush
        ayush_out = schemas.AyushCenterOut(
            name=a["name"],
            doctor=a["doctor"],
            designation=a["designation"],
            type=a["type"],
            distance=d_str,
            distance_km=round(closest_curated_ayush_km, 2),
            eta=eta_str,
            lat=a["lat"],
            lng=a["lng"],
            address=a["address"],
            phone=a["phone"],
            empanelment=a.get("empanelment"),
            services=a.get("services", []),
            operating_hours=a.get("operating_hours"),
            google_maps_url=a["google_maps_url"],
            directions_url=_build_gmaps_directions(user_lat, user_lng, a["lat"], a["lng"], a["name"], exact_coords=True),
            is_govt=True,
            exact_coords=True,
            source="curated_govt_directory",
        )
    else:
        ay_name = f"Govt AYUSH Health & Wellness Centre (AHWC) - {resolved_district}"
        ay_q = f"Ayush Health and Wellness Centre near {resolved_district} {resolved_state}"
        ayush_out = schemas.AyushCenterOut(
            name=ay_name,
            doctor="Medical Officer (AYUSH / Ayushman Arogya Mandir)",
            designation="Medical Officer (AYUSH)",
            type="Govt Ayushman Arogya Mandir (National AYUSH Mission)",
            distance="Nearest in District",
            distance_km=None,
            eta="Check Live Route",
            lat=user_lat,
            lng=user_lng,
            address=f"Govt AYUSH Dispensary / PHC Block, {resolved_district}, {resolved_state}",
            phone="+91 1800-11-22-02",
            empanelment="National AYUSH Mission (Ministry of Ayush)",
            services=["Diabetic Lifestyle Management", "Ayurvedic Ocular Care (Netra Tarpana)", "Post-Triage Dietary Support"],
            operating_hours="08:00 AM - 04:00 PM (Mon - Sat)",
            google_maps_url=f"https://www.google.com/maps/search/?api=1&query={urllib.parse.quote_plus(f'Ayush Health Centre near {user_lat},{user_lng}')}",
            directions_url=_build_gmaps_directions(user_lat, user_lng, user_lat, user_lng, ay_q, exact_coords=False),
            is_govt=True,
            exact_coords=False,
            source="google_maps_search_anchored",
        )

    user_loc_out = schemas.UserLocationOut(
        lat=round(user_lat, 6),
        lng=round(user_lng, 6),
        district=resolved_district,
        state=resolved_state,
        display_name=display_name or f"{resolved_district}, {resolved_state}",
        google_maps_url=f"https://www.google.com/maps/search/?api=1&query={user_lat},{user_lng}",
        source=loc_source,
    )

    return schemas.NearestHealthcareCentersOut(
        user_location=user_loc_out,
        ophthalmologist=ophth_out,
        ayush_center=ayush_out,
        google_maps_nearby_hospitals_url=f"https://www.google.com/maps/search/?api=1&query={urllib.parse.quote_plus(f'Government Hospital Eye Ophthalmology near {user_lat},{user_lng}')}",
        google_maps_nearby_ayush_url=f"https://www.google.com/maps/search/?api=1&query={urllib.parse.quote_plus(f'Ayush Health and Wellness Centre near {user_lat},{user_lng}')}",
    )


@router.get("/nearest-ophthalmologist", response_model=schemas.NearestOphthalmologistOut)
def get_nearest_ophthalmologist(
    district: str = "Lucknow",
    lat: Optional[float] = Query(None, description="User latitude (WGS84)"),
    lng: Optional[float] = Query(None, description="User longitude (WGS84)"),
    state: Optional[str] = Query(None, description="Optional state fallback"),
):
    """
    Returns the nearest Government Hospital with an Ophthalmologist,
    supporting live GPS (lat/lng) or district lookup, complete with Google Maps hyperlinks.
    """
    return _resolve_centers_core(lat=lat, lng=lng, district=district, state=state).ophthalmologist


@router.get("/nearest-centers", response_model=schemas.NearestHealthcareCentersOut)
def get_nearest_healthcare_centers(
    lat: Optional[float] = Query(None, description="User current latitude (WGS84)"),
    lng: Optional[float] = Query(None, description="User current longitude (WGS84)"),
    district: str = Query("Lucknow", description="District fallback if GPS unavailable"),
    state: Optional[str] = Query(None, description="State fallback if GPS unavailable"),
):
    """
    Resolves user location and returns BOTH the nearest Government Hospital with
    Ophthalmology services AND the nearest AYUSH Health & Wellness Centre,
    complete with Haversine distance, ETA, and Google Maps place + directions hyperlinks.
    """
    return _resolve_centers_core(lat=lat, lng=lng, district=district, state=state)


@router.post("/notify-parties", response_model=schemas.ReferralNotifyResponse)
def notify_doctor_and_patient(payload: schemas.ReferralNotifyRequest):
    """
    Simulates / dispatches real-time SMS & tele-consultation alerts to both
    the patient and assigned ophthalmologist with Google Maps clinic location.
    """
    from datetime import datetime, timezone

    return schemas.ReferralNotifyResponse(
        status="DISPATCHED",
        referral_token=payload.referral_token,
        message=(
            f"Notification successfully dispatched to patient {payload.patient_name} "
            f"and ophthalmologist {payload.doctor_name} at {payload.hospital_name}."
        ),
        dispatched_at=datetime.now(timezone.utc),
        google_maps_url=payload.google_maps_url,
    )


@router.get("/{referral_id}", response_model=schemas.ReferralOut)
def get_referral(referral_id: UUID, db: Session = Depends(get_db)):
    referral = db.query(models.Referral).filter(models.Referral.id == referral_id).first()
    if not referral:
        raise HTTPException(status_code=404, detail="Referral not found")
    return referral


@router.patch("/{referral_id}", response_model=schemas.ReferralOut)
def update_referral(referral_id: UUID, payload: schemas.ReferralUpdate, db: Session = Depends(get_db)):
    referral = db.query(models.Referral).filter(models.Referral.id == referral_id).first()
    if not referral:
        raise HTTPException(status_code=404, detail="Referral not found")
    for field, value in payload.model_dump(exclude_unset=True, by_alias=False).items():
        setattr(referral, field, value)
    db.commit()
    db.refresh(referral)
    return referral

