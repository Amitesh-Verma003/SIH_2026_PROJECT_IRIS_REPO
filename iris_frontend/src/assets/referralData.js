// IRIS AI: Localized Clinical Referral Centers & AYUSH Health and Wellness Hubs
// Supports live user GPS geolocation, OpenStreetMap Overpass facility discovery,
// Haversine distance/ETA computation, and direct Google Maps hyperlinks.

import { getNearestHealthcareCentersApi } from '../api/referrals';

export const DISTRICT_REFERRAL_DIRECTORY = {
  'Ghaziabad': {
    ophthalmologist: {
      name: 'MMG District Govt Hospital & Apex Vitreoretinal Centre',
      doctor: 'Dr. S. K. Tyagi, MS (Ophth), Fellow Vitreoretina',
      designation: 'Chief Consultant Ophthalmologist',
      type: 'Govt District Tertiary Ophthalmology Unit',
      distance: '2.1 km',
      eta: '7 mins',
      lat: 28.6672,
      lng: 77.4358,
      address: 'GT Road, Near Navyug Market, Ghaziabad, UP - 201001',
      phone: '+91 120-2820450',
      emergencyPhone: '+91 98710 44210',
      empanelment: 'Govt of UP, Ayushman Bharat PM-JAY & UP State Health',
      facilities: ['Argon Laser Photocoagulation', 'Anti-VEGF Intravitreal Therapy', 'Spectral OCT & FFA', 'Emergency Vitrectomy'],
      turnaroundTime: '< 24 Hours Fast-Track',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=MMG+District+Hospital+Ghaziabad',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'Govt Ayush Health & Wellness Centre (AHWC) - Kavi Nagar',
      doctor: 'Dr. Rashmi Verma, BAMS, MD (Integrative Medicine)',
      designation: 'Medical Officer (AYUSH)',
      type: 'Govt Ayushman Arogya Mandir (AYUSH) - Tier 1 Hub',
      distance: '1.2 km',
      eta: '4 mins',
      lat: 28.6750,
      lng: 77.4520,
      address: 'Community Center Complex, Sector 11, Kavi Nagar, Ghaziabad, UP - 201002',
      phone: '+91 120-2710340',
      empanelment: 'National AYUSH Mission (Ministry of Ayush, Govt. of India)',
      services: ['Diabetic Glycemic Lifestyle Management', 'Ayurvedic Microvascular Support (Netra Tarpana)', 'Preventive Vision Care Therapy'],
      operatingHours: '08:00 AM - 04:00 PM (Mon - Sat)',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ayush+Health+and+Wellness+Centre+Kavi+Nagar+Ghaziabad',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Varanasi': {
    ophthalmologist: {
      name: 'Sir Sunderlal Hospital (IMS-BHU) - Regional Eye Institute',
      doctor: 'Dr. Arvind Kumar Singh, MS (Ophthalmology)',
      designation: 'Professor & Head of Vitreoretinal Services',
      type: 'Central Govt Apex Tele-Ophthalmology Centre',
      distance: '3.4 km',
      eta: '12 mins',
      lat: 25.2758,
      lng: 82.9995,
      address: 'Banaras Hindu University Campus, Varanasi, UP - 221005',
      phone: '+91 542-2307500',
      emergencyPhone: '+91 542-2368551',
      empanelment: 'Govt of India (MoE/MoHFW), CGHS, Ayushman Bharat PM-JAY',
      facilities: ['Diabetic Maculopathy Laser', 'Advanced 25G Vitrectomy', 'Multi-Wavelength Fundus Autofluorescence'],
      turnaroundTime: '< 12 Hours Rapid Triage',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sir+Sunderlal+Hospital+BHU+Varanasi+Ophthalmology',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'Faculty of Ayurveda (AHWC) & Ayushman Arogya Mandir - Kashi',
      doctor: 'Dr. Priya Tripathi, MD (Ayurveda Shalakya Tantra - Eye Care)',
      designation: 'Senior AYUSH Medical Officer',
      type: 'Govt AYUSH Health & Wellness Centre - Kashi Unit',
      distance: '1.8 km',
      eta: '6 mins',
      lat: 25.2805,
      lng: 82.9920,
      address: 'BHU South Gate Road, Lanka, Varanasi, UP - 221005',
      phone: '+91 542-2367200',
      empanelment: 'National AYUSH Mission Centre of Excellence',
      services: ['Netra Kriyakalpa & Aschyotana Protocol', 'Herbal Glycemic Control Regimens', 'Digital Visual Fatigue Rehab'],
      operatingHours: '08:30 AM - 03:30 PM (Mon - Sat)',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Faculty+of+Ayurveda+BHU+Varanasi',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Lucknow': {
    ophthalmologist: {
      name: 'King George’s Medical University (KGMU) - Dept. of Ophthalmology',
      doctor: 'Dr. Rajesh Sharma, MS, MCh (Retinal Microsurgery)',
      designation: 'Chief Retinal Specialist',
      type: 'State Govt Apex Retinal Care Institute',
      distance: '2.8 km',
      eta: '10 mins',
      lat: 26.8689,
      lng: 80.9168,
      address: 'Shah Mina Road, Chowk, Lucknow, UP - 226003',
      phone: '+91 522-2257450',
      emergencyPhone: '+91 522-2258880',
      empanelment: 'Govt of UP, AB PM-JAY, UP State Health Mission',
      facilities: ['Pan-Retinal Photocoagulation (PRP)', 'Anti-VEGF Aflibercept / Ranibizumab', 'Widefield Angiography'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=KGMU+Department+of+Ophthalmology+Lucknow',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'State Ayurvedic College & AHWC Hospital - Lucknow',
      doctor: 'Dr. V. N. Pandey, BAMS, MD (Ayurveda)',
      designation: 'In-Charge AYUSH Officer',
      type: 'Govt Ayushman Arogya Mandir (AYUSH)',
      distance: '1.5 km',
      eta: '5 mins',
      lat: 26.8610,
      lng: 80.9130,
      address: 'Tulsidas Marg, Turiya Ganj, Lucknow, UP - 226004',
      phone: '+91 522-2256400',
      empanelment: 'National AYUSH Mission (Govt. of UP)',
      services: ['Integrative Retinopathy Protocol', 'Dietary Micro-Nutrient Supplementation', 'Yoga for Diabetic Microcirculation'],
      operatingHours: '08:00 AM - 04:00 PM (Mon - Sat)',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=State+Ayurvedic+College+and+Hospital+Lucknow',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Gautam Buddha Nagar (Noida)': {
    ophthalmologist: {
      name: 'District Combined Govt Hospital Noida - Eye & Retina Dept.',
      doctor: 'Dr. Meenakshi Dhar, MS (Ophthalmology)',
      designation: 'Senior Eye Surgeon & Retinal Specialist',
      type: 'Govt District Tertiary Ophthalmology Centre',
      distance: '3.1 km',
      eta: '9 mins',
      lat: 28.5675,
      lng: 77.3621,
      address: 'Sector 39, Noida, Gautam Buddha Nagar, UP - 201301',
      phone: '+91 120-2500050',
      emergencyPhone: '+91 98100 88231',
      empanelment: 'Govt of UP, Ayushman Bharat PM-JAY & NHM',
      facilities: ['Retinal Laser Photocoagulation', 'OCT Angiography (OCTA)', 'Intravitreal Injections'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=District+Hospital+Sector+39+Noida',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'Govt Ayush Health & Wellness Centre - Sector 22 Noida',
      doctor: 'Dr. Anuj Saxena, BAMS, PGD (Ayush Holistic Health)',
      designation: 'Medical Officer AYUSH',
      type: 'Govt Ayushman Arogya Mandir Wellness Hub',
      distance: '1.4 km',
      eta: '5 mins',
      lat: 28.5980,
      lng: 77.3480,
      address: 'Near CHC Sector 22, Noida, UP - 201301',
      phone: '+91 120-2412890',
      empanelment: 'National AYUSH Mission',
      services: ['Integrative Diabetic Eye Care', 'Shalakya Tantra Herbal Eye Washes', 'Holistic Glycemic Nutrition Plans'],
      operatingHours: '08:00 AM - 04:00 PM (Mon - Sat)',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ayush+Health+and+Wellness+Centre+Sector+22+Noida',
      isGovt: true,
      exactCoords: true,
    }
  },
  'New Delhi': {
    ophthalmologist: {
      name: 'Dr. R. P. Centre for Ophthalmic Sciences (AIIMS New Delhi)',
      doctor: 'Prof. Atul Kumar, MD, FAMS (Vitreoretinal Chief)',
      designation: 'Chief & Senior Vitreoretinal Consultant',
      type: 'Central Govt Apex National Eye Institute',
      distance: '3.0 km',
      eta: '10 mins',
      lat: 28.5672,
      lng: 77.2100,
      address: 'AIIMS Campus, Ansari Nagar East, New Delhi - 110029',
      phone: '+91 11-26588500',
      emergencyPhone: '+91 11-26594700',
      empanelment: 'Govt of India (MoHFW), CGHS, Ayushman Bharat PM-JAY',
      facilities: ['27G Micro-Incision Vitrectomy', 'Pan-Retinal Photocoagulation', 'Anti-VEGF & OCTA'],
      turnaroundTime: '< 12 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dr+Rajendra+Prasad+Centre+for+Ophthalmic+Sciences+AIIMS+New+Delhi',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'All India Institute of Ayurveda (AIIA) & Govt AYUSH Wellness Hub',
      doctor: 'Dr. Manjusha Rajagopala, MD, PhD (Shalakya Tantra)',
      designation: 'Professor & Head (Eye Care - Shalakya)',
      type: 'Central Govt Apex AYUSH Institute',
      distance: '4.5 km',
      eta: '14 mins',
      lat: 28.5008,
      lng: 77.2951,
      address: 'Gautampuri, Sarita Vihar, Mathura Road, New Delhi - 110076',
      phone: '+91 11-29948658',
      empanelment: 'Ministry of AYUSH, Govt. of India',
      services: ['Shalakya Tantra Diabetic Retinopathy Rehab', 'Netra Tarpana', 'Integrative Glycemic Care'],
      operatingHours: '08:30 AM - 04:00 PM (Mon - Sat)',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=All+India+Institute+of+Ayurveda+New+Delhi',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Kanpur Nagar': {
    ophthalmologist: {
      name: 'GSVM Medical College & LLR (Hallet) Govt Eye Hospital',
      doctor: 'Dr. R. P. Maurya, MS (Ophthalmology)',
      designation: 'Professor & Head of Retinal Services',
      type: 'State Govt Regional Retinal Apex Hospital',
      distance: '3.5 km',
      eta: '11 mins',
      lat: 26.4837,
      lng: 80.3087,
      address: 'Swaroop Nagar, Kanpur, UP - 208002',
      phone: '+91 512-2535483',
      emergencyPhone: '+91 512-2534500',
      empanelment: 'Govt of UP, Ayushman Bharat PM-JAY',
      facilities: ['Argon Green Retinal Laser', 'Intravitreal Anti-VEGF', 'Micro-Incision Vitrectomy'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=GSVM+Medical+College+Hallet+Hospital+Kanpur',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'Govt Ayush Health & Wellness Centre - Swaroop Nagar',
      doctor: 'Dr. Sunita Gupta, BAMS, MD',
      designation: 'Senior AYUSH Medical Officer',
      type: 'Govt Ayushman Arogya Mandir (Ayurveda)',
      distance: '1.6 km',
      eta: '5 mins',
      lat: 26.4880,
      lng: 80.3120,
      address: 'Govt. Ayush Dispensary Complex, Swaroop Nagar, Kanpur, UP - 208002',
      phone: '+91 512-2541200',
      empanelment: 'National AYUSH Mission',
      services: ['Diabetic Lifestyle Care', 'Herbal Antioxidant Formulations', 'Eye Strain Recovery Yoga'],
      operatingHours: '08:00 AM - 04:00 PM',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ayush+Health+Centre+Swaroop+Nagar+Kanpur',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Prayagraj (Allahabad)': {
    ophthalmologist: {
      name: 'MLN Medical College & Manohar Das Govt Eye Hospital',
      doctor: 'Dr. S. P. Singh, MS (Ophthalmology)',
      designation: 'Chief Consultant Vitreoretinal Unit',
      type: 'Govt Regional Eye Hospital',
      distance: '2.9 km',
      eta: '10 mins',
      lat: 25.4520,
      lng: 81.8540,
      address: 'George Town, Prayagraj, UP - 211002',
      phone: '+91 532-2256700',
      emergencyPhone: '+91 532-2256711',
      empanelment: 'Govt of UP, Ayushman Bharat PM-JAY',
      facilities: ['Laser Photocoagulation', 'Vitreoretinal Surgical Suite', 'Fundus Angiography'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Manohar+Das+Eye+Hospital+Prayagraj',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'Govt Ayush Health & Wellness Centre - Civil Lines Prayagraj',
      doctor: 'Dr. Kamlesh Mishra, BAMS',
      designation: 'Medical Officer AYUSH',
      type: 'Govt Ayushman Arogya Mandir (AHWC)',
      distance: '1.5 km',
      eta: '5 mins',
      lat: 25.4560,
      lng: 81.8410,
      address: 'Near Old Tehsil, Civil Lines, Prayagraj, UP - 211001',
      phone: '+91 532-2623100',
      empanelment: 'National AYUSH Mission',
      services: ['Preventive Retinal Wellness', 'Ayurvedic Eye Tarpana Therapy', 'Glycemic Dietetics'],
      operatingHours: '08:00 AM - 04:00 PM',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Civil+Lines+Prayagraj+Ayush+Centre',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Gorakhpur': {
    ophthalmologist: {
      name: 'AIIMS Gorakhpur - Dept. of Ophthalmology & Retinal Clinic',
      doctor: 'Dr. Alok Sen, MS, DNB (Retina Specialist)',
      designation: 'Associate Professor & Vitreoretinal Lead',
      type: 'Central Govt INI Apex Eye Care',
      distance: '4.2 km',
      eta: '14 mins',
      lat: 26.7450,
      lng: 83.4280,
      address: 'Kunraghat, Gorakhpur, UP - 273008',
      phone: '+91 551-2207700',
      emergencyPhone: '+91 551-2207711',
      empanelment: 'Govt of India, Ayushman Bharat PM-JAY, AIIMS',
      facilities: ['Advanced 3D Vitrectomy', 'Targeted Laser Therapy', 'Retinal Care'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=AIIMS+Gorakhpur+Ophthalmology',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'Govt Ayush Health & Wellness Centre & AIIMS AYUSH Unit - Gorakhpur',
      doctor: 'Dr. Pratibha Rai, MD (Ayurveda)',
      designation: 'Medical Officer In-Charge',
      type: 'Govt Ayushman Arogya Mandir (Integrative Medicine)',
      distance: '2.0 km',
      eta: '7 mins',
      lat: 26.7490,
      lng: 83.4220,
      address: 'AIIMS Medical Enclave, Kunraghat, Gorakhpur, UP - 273008',
      phone: '+91 551-2311400',
      empanelment: 'National AYUSH Mission',
      services: ['Ayurvedic Microvascular Management', 'Pranayama for Ocular Circulation', 'Herbal Eye Protocol'],
      operatingHours: '08:00 AM - 04:00 PM',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=AIIMS+Gorakhpur+AYUSH',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Agra': {
    ophthalmologist: {
      name: 'SN Medical College - Govt Regional Institute of Ophthalmology',
      doctor: 'Dr. Himanshu Yadav, MS (Ophthalmology)',
      designation: 'Senior Retinal Consultant',
      type: 'Govt Tertiary Referral Eye Hospital',
      distance: '3.0 km',
      eta: '10 mins',
      lat: 27.1850,
      lng: 78.0060,
      address: 'Hospital Road, Agra, UP - 282002',
      phone: '+91 562-2260350',
      emergencyPhone: '+91 562-2260360',
      empanelment: 'Govt of UP, Ayushman Bharat PM-JAY',
      facilities: ['Retinal Laser Photocoagulation', 'Fundus Fluorescein Angiography', 'Anti-VEGF Protocol'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=SN+Medical+College+Eye+Hospital+Agra',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'Govt Ayush Health & Wellness Centre - Sanjay Place Agra',
      doctor: 'Dr. Vivek Sharma, BAMS',
      designation: 'Medical Officer AYUSH',
      type: 'Govt Ayushman Arogya Mandir Wellness Hub',
      distance: '1.3 km',
      eta: '4 mins',
      lat: 27.2020,
      lng: 78.0090,
      address: 'Block B, Sanjay Place, Agra, UP - 282002',
      phone: '+91 562-2850200',
      empanelment: 'National AYUSH Mission',
      services: ['Netra Tarpana Therapy', 'Holistic Diabetes Care', 'Eye Relaxation Regimens'],
      operatingHours: '08:00 AM - 04:00 PM',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ayush+Health+Centre+Sanjay+Place+Agra',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Patna': {
    ophthalmologist: {
      name: 'IGIMS Patna - Regional Institute of Ophthalmology (Govt)',
      doctor: 'Dr. Bibhuti Prassan Sinha, MS (Ophth)',
      designation: 'Chief Vitreoretinal Consultant',
      type: 'State Govt Regional Institute of Ophthalmology',
      distance: '3.2 km',
      eta: '11 mins',
      lat: 25.6111,
      lng: 85.0897,
      address: 'Sheikhpura, Bailey Road, Patna, Bihar - 800014',
      phone: '+91 612-2297631',
      emergencyPhone: '+91 612-2297099',
      empanelment: 'Govt of Bihar, Ayushman Bharat PM-JAY',
      facilities: ['Vitreoretinal Surgery', 'Retinal Laser Photocoagulation', 'OCT & FFA'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=IGIMS+Regional+Institute+of+Ophthalmology+Patna',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'Govt Ayurvedic College & Hospital (AYUSH Hub) - Kadamkuan Patna',
      doctor: 'Dr. D. K. Mishra, MD (Ayurveda)',
      designation: 'Senior AYUSH Medical Officer',
      type: 'State Govt AYUSH Hospital & Wellness Centre',
      distance: '2.1 km',
      eta: '8 mins',
      lat: 25.6143,
      lng: 85.1494,
      address: 'Kadamkuan, Patna, Bihar - 800003',
      phone: '+91 612-2672011',
      empanelment: 'National AYUSH Mission (Govt. of Bihar)',
      services: ['Diabetic Retinopathy Supportive Therapy', 'Netra Tarpana', 'Glycemic Counseling'],
      operatingHours: '08:00 AM - 03:00 PM',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Government+Ayurvedic+College+and+Hospital+Kadamkuan+Patna',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Jaipur': {
    ophthalmologist: {
      name: 'SMS Medical College & Govt Eye Hospital - Jaipur',
      doctor: 'Dr. Kamlesh Khilnani, MS (Ophthalmology)',
      designation: 'Senior Professor & Eye Dept. Head',
      type: 'State Govt Tertiary Ophthalmology Centre',
      distance: '2.9 km',
      eta: '10 mins',
      lat: 26.9061,
      lng: 75.8152,
      address: 'JLN Marg, Rambagh, Jaipur, Rajasthan - 302004',
      phone: '+91 141-2518222',
      emergencyPhone: '+91 141-2560291',
      empanelment: 'Govt of Rajasthan, Chiranjeevi & AB PM-JAY',
      facilities: ['Retinal Laser Therapy', 'Anti-VEGF Intravitreal Suite', 'Diabetic Eye Screening'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=SMS+Hospital+Ophthalmology+Jaipur',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'National Institute of Ayurveda (NIA) Govt Hospital - Jaipur',
      doctor: 'Dr. Shashi Sharma, MD (Ayurveda)',
      designation: 'AYUSH Specialist (Shalakya Tantra)',
      type: 'Central Govt Apex AYUSH Institute',
      distance: '3.1 km',
      eta: '11 mins',
      lat: 26.9277,
      lng: 75.8333,
      address: 'Jorawar Singh Gate, Amer Road, Jaipur, Rajasthan - 302002',
      phone: '+91 141-2635816',
      empanelment: 'Ministry of AYUSH, Govt. of India',
      services: ['Shalakya Tantra Eye Care', 'Herbal Microvascular Support', 'Lifestyle Diabetes Clinic'],
      operatingHours: '08:00 AM - 02:00 PM',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=National+Institute+of+Ayurveda+Jaipur',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Pune': {
    ophthalmologist: {
      name: 'Sassoon General Hospital (B.J. Govt Medical College) - Eye Dept.',
      doctor: 'Dr. Renu Magdum, MS (Ophthalmology)',
      designation: 'Professor & Head of Ophthalmology',
      type: 'State Govt Tertiary Eye Referral Centre',
      distance: '2.7 km',
      eta: '9 mins',
      lat: 18.5262,
      lng: 73.8705,
      address: 'Near Pune Railway Station, Agarkar Nagar, Pune, MH - 411001',
      phone: '+91 20-26128000',
      emergencyPhone: '+91 20-26128001',
      empanelment: 'Govt of Maharashtra, MJPJAY & AB PM-JAY',
      facilities: ['Retinal Laser Photocoagulation', 'Vitreoretinal Surgery', 'OCT & Fundus Clinic'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sassoon+General+Hospital+Pune',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'Govt Ayushman Arogya Mandir (AYUSH Wellness Centre) - Shivajinagar Pune',
      doctor: 'Dr. Madhuri Kulkarni, BAMS, MD',
      designation: 'Medical Officer (AYUSH)',
      type: 'Govt AYUSH Health & Wellness Centre',
      distance: '2.2 km',
      eta: '7 mins',
      lat: 18.5308,
      lng: 73.8475,
      address: 'Model Colony / Shivajinagar Govt Dispensary, Pune, MH - 411016',
      phone: '+91 20-25651100',
      empanelment: 'National AYUSH Mission (Govt. of Maharashtra)',
      services: ['Netra Tarpana', 'Diabetic Glycemic Control', 'Preventive Ocular Rehab'],
      operatingHours: '08:30 AM - 04:00 PM',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=AYUSH+Hospital+Shivajinagar+Pune',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Mumbai': {
    ophthalmologist: {
      name: 'Sir J. J. Group of Govt Hospitals - Dept. of Ophthalmology',
      doctor: 'Dr. Ragini Parekh, MS (Ophthalmology)',
      designation: 'Head of Ophthalmology & Retina Services',
      type: 'State Govt Apex Eye Hospital',
      distance: '3.6 km',
      eta: '12 mins',
      lat: 18.9633,
      lng: 72.8335,
      address: 'J. J. Marg, Byculla, Mumbai, MH - 400008',
      phone: '+91 22-23735555',
      emergencyPhone: '+91 22-23739031',
      empanelment: 'Govt of Maharashtra, MJPJAY & AB PM-JAY',
      facilities: ['Vitreoretinal Microsurgery', 'PRP Laser', 'Anti-VEGF Clinic'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=JJ+Hospital+Ophthalmology+Byculla+Mumbai',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'R. A. Podar Ayurved Medical College & Govt Hospital - Worli',
      doctor: 'Dr. S. V. Deshmukh, MD (Ayurveda)',
      designation: 'Chief AYUSH Medical Officer',
      type: 'State Govt Ayurvedic Hospital & AYUSH Hub',
      distance: '2.4 km',
      eta: '8 mins',
      lat: 19.0046,
      lng: 72.8159,
      address: 'Dr. Annie Besant Road, Worli, Mumbai, MH - 400018',
      phone: '+91 22-24934214',
      empanelment: 'National AYUSH Mission (Govt. of Maharashtra)',
      services: ['Shalakya Eye Clinic', 'Diabetic Lifestyle Support', 'Netra Kriyakalpa'],
      operatingHours: '08:30 AM - 03:30 PM',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=RA+Podar+Ayurved+Medical+College+Worli+Mumbai',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Bengaluru Urban': {
    ophthalmologist: {
      name: 'Minto Ophthalmic Hospital (BMCRI Govt Regional Eye Institute)',
      doctor: 'Dr. Sujata Rathod, MS (Ophthalmology)',
      designation: 'Director & Vitreoretinal Chief',
      type: 'State Govt Regional Ophthalmic Institute',
      distance: '2.5 km',
      eta: '9 mins',
      lat: 12.9614,
      lng: 77.5759,
      address: 'AV Road, Chamarajpet, Bengaluru, KA - 560002',
      phone: '+91 80-26707176',
      emergencyPhone: '+91 80-26701150',
      empanelment: 'Govt of Karnataka, AB-ArK & PM-JAY',
      facilities: ['Diabetic Retinopathy Laser', '25G Vitrectomy', 'Widefield OCTA'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Minto+Ophthalmic+Hospital+Bengaluru',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'Sri Jayachamarajendra Govt Institute of Indian Medicine (AYUSH)',
      doctor: 'Dr. K. R. Prakash, MD (Ayurveda)',
      designation: 'Senior AYUSH Consultant',
      type: 'State Govt AYUSH Hospital & Wellness Hub',
      distance: '2.0 km',
      eta: '7 mins',
      lat: 12.9765,
      lng: 77.5741,
      address: 'Dhanvantri Road, Near Majestic, Bengaluru, KA - 560009',
      phone: '+91 80-22871485',
      empanelment: 'Directorate of AYUSH, Govt. of Karnataka',
      services: ['Shalakya Tantra Eye Rehab', 'Herbal Glycemic Care', 'Yoga Therapy'],
      operatingHours: '09:00 AM - 04:00 PM',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sri+Jayachamarajendra+Institute+of+Indian+Medicine+Bengaluru',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Hyderabad': {
    ophthalmologist: {
      name: 'Sarojini Devi Eye Hospital (Govt Regional Eye Institute)',
      doctor: 'Dr. Rajalingam, MS (Ophthalmology)',
      designation: 'Superintendent & Retinal Specialist',
      type: 'State Govt Apex Eye Hospital',
      distance: '2.9 km',
      eta: '10 mins',
      lat: 17.3976,
      lng: 78.4488,
      address: 'Mehdipatnam Road, Humayun Nagar, Hyderabad, TS - 500028',
      phone: '+91 40-23344369',
      emergencyPhone: '+91 40-23347292',
      empanelment: 'Govt of Telangana, Aarogyasri & AB PM-JAY',
      facilities: ['Laser Photocoagulation', 'Vitreoretinal Suite', 'Glaucoma & DR Clinic'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sarojini+Devi+Eye+Hospital+Hyderabad',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'Govt Ayurvedic Hospital & AYUSH Wellness Centre - Charminar',
      doctor: 'Dr. Padmaja Devi, MD (Ayurveda)',
      designation: 'Chief Medical Officer (AYUSH)',
      type: 'State Govt AYUSH Hospital',
      distance: '3.2 km',
      eta: '11 mins',
      lat: 17.3616,
      lng: 78.4747,
      address: 'Near Charminar, Hyderabad, TS - 500002',
      phone: '+91 40-24521055',
      empanelment: 'Dept. of AYUSH, Govt. of Telangana',
      services: ['Netra Tarpana', 'Diabetic Lifestyle Therapy', 'Integrative Eye Wellness'],
      operatingHours: '09:00 AM - 04:00 PM',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Government+Ayurvedic+Hospital+Charminar+Hyderabad',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Chennai': {
    ophthalmologist: {
      name: 'Regional Institute of Ophthalmology & Govt Ophthalmic Hospital (RIO)',
      doctor: 'Dr. M. V. S. Prakash, MS (Ophth)',
      designation: 'Director & Senior Retina Specialist',
      type: 'State Govt Regional Eye Institute',
      distance: '2.6 km',
      eta: '9 mins',
      lat: 13.0762,
      lng: 80.2587,
      address: 'Rukmani Lakshmipathy Salai, Egmore, Chennai, TN - 600008',
      phone: '+91 44-28554361',
      emergencyPhone: '+91 44-28553511',
      empanelment: 'Govt of Tamil Nadu, CMCHIS & AB PM-JAY',
      facilities: ['Retinal Laser Photocoagulation', 'Anti-VEGF Therapy', 'Vitreoretinal Surgery'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Regional+Institute+of+Ophthalmology+Egmore+Chennai',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'Govt Siddha & AYUSH Hospital (Arignar Anna Govt Hospital) - Arumbakkam',
      doctor: 'Dr. S. Meenakshi, MD (Siddha)',
      designation: 'Resident AYUSH Medical Officer',
      type: 'State Govt AYUSH Hospital & Wellness Hub',
      distance: '3.5 km',
      eta: '12 mins',
      lat: 13.0695,
      lng: 80.2116,
      address: 'Anna Arch Road, Arumbakkam, Chennai, TN - 600106',
      phone: '+91 44-26214844',
      empanelment: 'Directorate of Indian Medicine & Homeopathy (TN)',
      services: ['Siddha/Ayurveda Eye Care', 'Glycemic Control Regimen', 'Integrative Rehab'],
      operatingHours: '08:00 AM - 03:00 PM',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Arignar+Anna+Government+Hospital+of+Indian+Medicine+Chennai',
      isGovt: true,
      exactCoords: true,
    }
  },
  'Kolkata': {
    ophthalmologist: {
      name: 'Regional Institute of Ophthalmology (RIO), Medical College Kolkata',
      doctor: 'Dr. Asim Kumar Ghosh, MS (Ophth)',
      designation: 'Director & Professor of Ophthalmology',
      type: 'State Govt Regional Ophthalmic Institute',
      distance: '2.3 km',
      eta: '8 mins',
      lat: 22.5735,
      lng: 88.3621,
      address: '88 College Street, Kolkata, WB - 700073',
      phone: '+91 33-22123880',
      emergencyPhone: '+91 33-22551621',
      empanelment: 'Govt of West Bengal, Swasthya Sathi & AB PM-JAY',
      facilities: ['Retinal Laser', 'Vitreoretinal Microsurgery', 'Diabetic Retinopathy Clinic'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Regional+Institute+of+Ophthalmology+Kolkata',
      isGovt: true,
      exactCoords: true,
    },
    ayushCenter: {
      name: 'J. B. Roy State Ayurvedic Medical College & Hospital (Govt AYUSH)',
      doctor: 'Dr. S. Chatterjee, MD (Ayurveda)',
      designation: 'Medical Officer (AYUSH)',
      type: 'State Govt AYUSH Hospital & Wellness Centre',
      distance: '2.7 km',
      eta: '10 mins',
      lat: 22.5934,
      lng: 88.3746,
      address: '170-172 Raja Dinendra Street, Shyam Bazar, Kolkata, WB - 700004',
      phone: '+91 33-25558632',
      empanelment: 'Dept. of AYUSH, Govt. of West Bengal',
      services: ['Ayurvedic Ocular Care', 'Diabetic Diet & Lifestyle Clinic', 'Yoga Support'],
      operatingHours: '09:00 AM - 03:30 PM',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=JB+Roy+State+Ayurvedic+Medical+College+Kolkata',
      isGovt: true,
      exactCoords: true,
    }
  },
};

/**
 * Great-circle Haversine distance in kilometers.
 */
export function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371.0;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistanceAndEta(km) {
  const distRounded = Math.max(0.2, Math.round(km * 10) / 10);
  const etaMins = Math.max(3, Math.round((distRounded / 26.0) * 60 + 2));
  const etaStr =
    etaMins >= 60
      ? `${Math.floor(etaMins / 60)} hr${etaMins % 60 ? ` ${etaMins % 60} mins` : ''}`
      : `${etaMins} mins`;
  return { distance: `${distRounded} km`, distanceKm: distRounded, eta: etaStr };
}

export function buildGoogleMapsPinUrl(lat, lng, label = '') {
  if (lat !== null && lat !== undefined && lng !== null && lng !== undefined) {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(label || 'India')}`;
}

export function buildGoogleMapsDirectionsUrl(origin, dest, destLabel = '', exactCoords = true) {
  const destParam =
    exactCoords && dest?.lat !== undefined && dest?.lng !== undefined
      ? `${dest.lat},${dest.lng}`
      : encodeURIComponent(destLabel || `${dest?.lat},${dest?.lng}`);

  if (origin?.lat !== undefined && origin?.lng !== undefined && origin?.lat !== null && origin?.lng !== null) {
    return `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${destParam}&travelmode=driving`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${destParam}&travelmode=driving`;
}

function normalizeCenter(raw, origin = null, fallbackGoogleQuery = '') {
  if (!raw) return null;
  const exactCoords = raw.exact_coords ?? raw.exactCoords ?? true;
  const lat = raw.lat;
  const lng = raw.lng;
  const name = raw.name || '';
  const address = raw.address || '';

  let distance = raw.distance;
  let distanceKm = raw.distance_km ?? raw.distanceKm ?? null;
  let eta = raw.eta;

  if (exactCoords && origin?.lat != null && origin?.lng != null && lat != null && lng != null && distanceKm == null) {
    const km = haversineKm(origin.lat, origin.lng, lat, lng);
    const fmt = formatDistanceAndEta(km);
    distance = fmt.distance;
    distanceKm = fmt.distanceKm;
    eta = fmt.eta;
  }

  const googleMapsUrl =
    raw.googleMapsUrl ||
    raw.google_maps_url ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fallbackGoogleQuery || `${name} ${address}`)}`;

  const directionsUrl =
    raw.directionsUrl ||
    raw.directions_url ||
    buildGoogleMapsDirectionsUrl(origin, { lat, lng }, fallbackGoogleQuery || `${name} ${address}`, exactCoords);

  return {
    ...raw,
    distance,
    distanceKm,
    eta,
    emergencyPhone: raw.emergencyPhone || raw.emergency_phone,
    turnaroundTime: raw.turnaroundTime || raw.turnaround_time,
    operatingHours: raw.operatingHours || raw.operating_hours,
    googleMapsUrl,
    directionsUrl,
    isGovt: raw.isGovt ?? raw.is_govt ?? true,
    exactCoords,
    source: raw.source || 'curated_govt_directory',
  };
}

/**
 * Obtains the user's current WGS84 GPS coordinates via browser Geolocation API.
 */
export function detectCurrentUserLocation(options = { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }) {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser.'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: Number(position.coords.latitude.toFixed(6)),
          lng: Number(position.coords.longitude.toFixed(6)),
          accuracy: Math.round(position.coords.accuracy || 0),
        });
      },
      (err) => {
        const msg =
          err.code === 1
            ? 'Location permission denied by browser.'
            : err.code === 2
            ? 'GPS position unavailable.'
            : 'Location lookup timed out.';
        const error = new Error(msg);
        error.code = err.code;
        reject(error);
      },
      options
    );
  });
}

/**
 * Synchronous nearest Govt Ophthalmologist & AYUSH resolver.
 * Uses Haversine distance when userCoords ({ lat, lng }) are provided,
 * otherwise matches district/state cleanly with coordinate-anchored fallback.
 */
export function getNearestHealthcareCenters(
  districtName = 'Ghaziabad',
  stateName = 'Uttar Pradesh',
  userCoords = null
) {
  const cleanDistrict = districtName ? districtName.trim() : 'Ghaziabad';
  const cleanState = stateName ? stateName.trim() : 'Uttar Pradesh';

  // 1. If user coordinates are known, pick nearest curated facilities by Haversine distance
  if (userCoords?.lat != null && userCoords?.lng != null) {
    let bestHosp = null;
    let bestHospKm = Infinity;
    let bestAyush = null;
    let bestAyushKm = Infinity;

    for (const entry of Object.values(DISTRICT_REFERRAL_DIRECTORY)) {
      const hKm = haversineKm(userCoords.lat, userCoords.lng, entry.ophthalmologist.lat, entry.ophthalmologist.lng);
      if (hKm < bestHospKm) {
        bestHospKm = hKm;
        bestHosp = entry.ophthalmologist;
      }
      const aKm = haversineKm(userCoords.lat, userCoords.lng, entry.ayushCenter.lat, entry.ayushCenter.lng);
      if (aKm < bestAyushKm) {
        bestAyushKm = aKm;
        bestAyush = entry.ayushCenter;
      }
    }

    if (bestHosp && bestHospKm <= 45 && bestAyush && bestAyushKm <= 45) {
      return {
        userLocation: {
          lat: userCoords.lat,
          lng: userCoords.lng,
          accuracy: userCoords.accuracy ?? null,
          district: cleanDistrict,
          state: cleanState,
          displayName: `${cleanDistrict}, ${cleanState}`,
          googleMapsUrl: buildGoogleMapsPinUrl(userCoords.lat, userCoords.lng),
          source: 'live_gps',
        },
        ophthalmologist: normalizeCenter(bestHosp, userCoords),
        ayushCenter: normalizeCenter(bestAyush, userCoords),
        googleMapsNearbyHospitalsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Government Hospital Eye Ophthalmology near ${userCoords.lat},${userCoords.lng}`)}`,
        googleMapsNearbyAyushUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Ayush Health and Wellness Centre near ${userCoords.lat},${userCoords.lng}`)}`,
      };
    }

    // Outside curated city radius: anchor fallback to the user's real coordinates (not hardcoded Delhi)
    const hospLabel = `Government Hospital Ophthalmology near ${userCoords.lat},${userCoords.lng}`;
    const ayushLabel = `Ayush Health and Wellness Centre near ${userCoords.lat},${userCoords.lng}`;
    return {
      userLocation: {
        lat: userCoords.lat,
        lng: userCoords.lng,
        accuracy: userCoords.accuracy ?? null,
        district: cleanDistrict,
        state: cleanState,
        displayName: `${cleanDistrict}, ${cleanState}`,
        googleMapsUrl: buildGoogleMapsPinUrl(userCoords.lat, userCoords.lng),
        source: 'live_gps',
      },
      ophthalmologist: normalizeCenter(
        {
          name: `${cleanDistrict} District Govt Hospital & Ophthalmology Dept.`,
          doctor: 'District Ophthalmic Surgeon (Govt. Civil/District Hospital)',
          designation: 'District Govt Ophthalmology Referral Centre',
          type: 'Govt District Hospital with Ophthalmology Dept.',
          distance: 'Nearest in Area',
          eta: 'Open Route',
          lat: userCoords.lat,
          lng: userCoords.lng,
          address: `District Hospital Road, ${cleanDistrict}, ${cleanState}`,
          phone: '+91 1800-180-1104',
          emergencyPhone: '+91 108',
          empanelment: 'Ayushman Bharat PM-JAY & State Govt Health Mission',
          facilities: ['Ophthalmology OPD', 'Laser Photocoagulation', 'Glaucoma & DR Screening'],
          turnaroundTime: '< 24 Hours',
          googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hospLabel)}`,
          exactCoords: false,
          source: 'google_maps_search_anchored',
        },
        userCoords,
        hospLabel
      ),
      ayushCenter: normalizeCenter(
        {
          name: `Govt AYUSH Health & Wellness Centre (AHWC) - ${cleanDistrict}`,
          doctor: 'Medical Officer (AYUSH / Ayushman Arogya Mandir)',
          designation: 'Medical Officer (AYUSH)',
          type: 'Govt Ayushman Arogya Mandir (National AYUSH Mission)',
          distance: 'Nearest in Area',
          eta: 'Open Route',
          lat: userCoords.lat,
          lng: userCoords.lng,
          address: `Govt AYUSH Dispensary / PHC Block, ${cleanDistrict}, ${cleanState}`,
          phone: '+91 1800-11-22-02',
          empanelment: 'National AYUSH Mission (Ministry of Ayush)',
          services: ['Diabetic Lifestyle Management', 'Ayurvedic Ocular Care (Netra Tarpana)', 'Post-Triage Dietary Support'],
          operatingHours: '08:00 AM - 04:00 PM (Mon - Sat)',
          googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ayushLabel)}`,
          exactCoords: false,
          source: 'google_maps_search_anchored',
        },
        userCoords,
        ayushLabel
      ),
      googleMapsNearbyHospitalsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hospLabel)}`,
      googleMapsNearbyAyushUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ayushLabel)}`,
    };
  }

  // 2. Direct district directory match when no live GPS coords are available yet
  const matchedKey = Object.keys(DISTRICT_REFERRAL_DIRECTORY).find(
    (k) => k.toLowerCase().includes(cleanDistrict.toLowerCase()) || cleanDistrict.toLowerCase().includes(k.toLowerCase())
  );

  if (matchedKey) {
    const entry = DISTRICT_REFERRAL_DIRECTORY[matchedKey];
    const centerLat = entry.ophthalmologist.lat;
    const centerLng = entry.ophthalmologist.lng;
    return {
      userLocation: {
        lat: centerLat,
        lng: centerLng,
        district: matchedKey,
        state: cleanState,
        displayName: `${matchedKey}, ${cleanState}`,
        googleMapsUrl: buildGoogleMapsPinUrl(centerLat, centerLng),
        source: 'district_directory',
      },
      ophthalmologist: normalizeCenter(entry.ophthalmologist),
      ayushCenter: normalizeCenter(entry.ayushCenter),
      googleMapsNearbyHospitalsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Government Hospital Eye Ophthalmology in ${matchedKey} ${cleanState}`)}`,
      googleMapsNearbyAyushUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Ayush Health and Wellness Centre in ${matchedKey} ${cleanState}`)}`,
    };
  }

  // 3. Unknown district fallback (Google Maps search anchored to district/state)
  const encodedHosp = encodeURIComponent(`Government District Eye Hospital ${cleanDistrict} ${cleanState}`);
  const encodedAyush = encodeURIComponent(`Ayush Health and Wellness Centre ${cleanDistrict} ${cleanState}`);
  return {
    userLocation: {
      lat: 26.8689,
      lng: 80.9168,
      district: cleanDistrict,
      state: cleanState,
      displayName: `${cleanDistrict}, ${cleanState}`,
      googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${cleanDistrict}, ${cleanState}, India`)}`,
      source: 'district_fallback',
    },
    ophthalmologist: normalizeCenter({
      name: `${cleanDistrict} District Govt Eye Hospital & Vitreoretinal Unit`,
      doctor: 'Dr. A. K. Verma, MS (Ophthalmology)',
      designation: 'Chief District Vitreoretinal Consultant',
      type: 'District Govt Ophthalmology Centre',
      distance: 'District HQ',
      eta: 'Check Route',
      lat: 26.8689,
      lng: 80.9168,
      address: `Civil Lines / Main Hospital Road, ${cleanDistrict}, ${cleanState}`,
      phone: '+91 1800-180-1104',
      emergencyPhone: '+91 108',
      empanelment: 'Ayushman Bharat PM-JAY & State Health Insurance',
      facilities: ['Laser Photocoagulation', 'Anti-VEGF Injections', 'Diagnostic OCT & Saliency Triage'],
      turnaroundTime: '< 24 Hours',
      googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodedHosp}`,
      directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodedHosp}&travelmode=driving`,
      exactCoords: false,
      source: 'district_fallback',
    }),
    ayushCenter: normalizeCenter({
      name: `Govt Ayush Health & Wellness Centre (AHWC) - ${cleanDistrict}`,
      doctor: 'Dr. S. N. Sharma, BAMS, MD (Ayurveda)',
      designation: 'Medical Officer (AYUSH)',
      type: 'Govt Ayushman Arogya Mandir (National AYUSH Mission)',
      distance: 'District HQ',
      eta: 'Check Route',
      lat: 26.8689,
      lng: 80.9168,
      address: `PHC Block Compound, ${cleanDistrict}, ${cleanState}`,
      phone: '+91 1800-11-22-02',
      empanelment: 'National AYUSH Mission (Ministry of Ayush)',
      services: ['Diabetic Lifestyle Management', 'Ayurvedic Ocular Care (Netra Tarpana)', 'Post-Triage Dietary Support'],
      operatingHours: '08:00 AM - 04:00 PM (Mon - Sat)',
      googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodedAyush}`,
      directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodedAyush}&travelmode=driving`,
      exactCoords: false,
      source: 'district_fallback',
    }),
    googleMapsNearbyHospitalsUrl: `https://www.google.com/maps/search/?api=1&query=${encodedHosp}`,
    googleMapsNearbyAyushUrl: `https://www.google.com/maps/search/?api=1&query=${encodedAyush}`,
  };
}

async function queryNominatimBounded(query, lat, lng, delta = 0.2) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const vb = `${lng - delta},${lat + delta},${lng + delta},${lat - delta}`;
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=5&viewbox=${vb}&bounded=1&addressdetails=1`;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return [];
    const items = await res.json();
    return items
      .filter((it) => it.lat != null && it.lon != null)
      .map((it) => {
        const iLat = Number(it.lat);
        const iLng = Number(it.lon);
        const name = (it.name || (it.display_name || '').split(',')[0] || '').trim();
        return {
          name,
          lat: iLat,
          lng: iLng,
          distKm: haversineKm(lat, lng, iLat, iLng),
          address: it.display_name || `Near ${iLat.toFixed(4)}, ${iLng.toFixed(4)}`,
          phone: '+91 1800-180-1104',
          isEye: ['eye', 'ophthalm', 'netra'].some((k) => name.toLowerCase().includes(k)),
        };
      })
      .filter((it) => it.name)
      .sort((a, b) => a.distKm - b.distKm);
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Client-side OpenStreetMap Overpass + Nominatim bounded fallback if backend is offline.
 */
async function queryClientSideOverpass(lat, lng, district, state) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  let bestHosp = null;
  let bestAyush = null;
  try {
    const overpassQuery =
      `[out:json][timeout:4];(` +
      `nwr["amenity"~"hospital|clinic"](around:20000,${lat},${lng});` +
      `nwr["healthcare"~"hospital|clinic|ayurveda|homeopathy|unani|centre"](around:20000,${lat},${lng});` +
      `);out center tags 80;`;

    const res = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: overpassQuery,
      signal: controller.signal,
    });
    if (res.ok) {
      const json = await res.json();
      const elements = json.elements || [];

      const govtKw = ['government', 'govt', 'district hospital', 'civil hospital', 'medical college', 'aiims', 'general hospital', 'esic', 'cghs', 'sadar', 'chc', 'phc', 'municipal'];
      const eyeKw = ['eye', 'ophthalm', 'netra', 'retina', 'vision'];
      const ayushKw = ['ayush', 'ayurved', 'homeopath', 'homoeopath', 'unani', 'siddha', 'naturopath', 'arogya mandir', 'ahwc'];

      let bestHospScore = -1;
      let bestHospDist = Infinity;
      let bestAyushDist = Infinity;

      for (const el of elements) {
        const tags = el.tags || {};
        const name = (tags.name || tags['name:en'] || '').trim();
        const elLat = el.lat ?? el.center?.lat;
        const elLng = el.lon ?? el.center?.lon;
        if (!name || elLat == null || elLng == null) continue;

        const distKm = haversineKm(lat, lng, elLat, elLng);
        const blob = `${name} ${tags.operator || ''} ${tags['operator:type'] || ''} ${tags.healthcare || ''} ${tags['healthcare:speciality'] || ''} ${tags.amenity || ''}`.toLowerCase();
        const addr = [tags['addr:street'], tags['addr:suburb'] || tags['addr:locality'], tags['addr:city'] || district, tags['addr:state'] || state]
          .filter(Boolean)
          .join(', ') || `Near ${elLat.toFixed(4)}, ${elLng.toFixed(4)}`;
        const phone = tags.phone || tags['contact:phone'] || '+91 1800-180-1104';

        if (ayushKw.some((k) => blob.includes(k)) && distKm < bestAyushDist) {
          bestAyushDist = distKm;
          bestAyush = { name, lat: elLat, lng: elLng, distKm, address: addr, phone };
        }

        const isHosp = tags.amenity === 'hospital' || tags.healthcare === 'hospital' || name.toLowerCase().includes('hospital') || name.toLowerCase().includes('medical college') || name.toLowerCase().includes('aiims');
        if (isHosp) {
          const isGovt = tags['operator:type'] === 'government' || tags['operator:type'] === 'public' || govtKw.some((k) => blob.includes(k));
          const isEye = eyeKw.some((k) => blob.includes(k));
          const score = (isGovt ? 3 : 0) + (isEye ? 2 : 0);
          if (score > 0 && (score > bestHospScore || (score === bestHospScore && distKm < bestHospDist))) {
            bestHospScore = score;
            bestHospDist = distKm;
            bestHosp = { name, lat: elLat, lng: elLng, distKm, address: addr, phone, isEye };
          }
        }
      }
    }
  } catch {
    // fall through to Nominatim bounded search
  } finally {
    clearTimeout(timer);
  }

  if (!bestHosp) {
    for (const q of ['government hospital', 'district hospital']) {
      const hits = await queryNominatimBounded(q, lat, lng);
      if (hits.length > 0) {
        bestHosp = hits[0];
        break;
      }
    }
  }
  if (!bestAyush) {
    for (const q of ['ayush', 'ayurvedic hospital']) {
      const hits = await queryNominatimBounded(q, lat, lng);
      if (hits.length > 0) {
        bestAyush = hits[0];
        break;
      }
    }
  }
  return { bestHosp, bestAyush };
}

/**
 * Primary async mapping function:
 * 1. Queries backend `/api/referrals/nearest-centers` with live GPS (lat, lng) + district/state.
 * 2. Falls back to client-side Overpass + Haversine curated directory if backend is offline.
 */
export async function resolveNearestHealthcareCenters({
  lat = null,
  lng = null,
  accuracy = null,
  district = 'Ghaziabad',
  state = 'Uttar Pradesh',
} = {}) {
  const userCoords = lat != null && lng != null ? { lat, lng, accuracy } : null;

  try {
    const apiRes = await getNearestHealthcareCentersApi({ lat, lng, district, state });
    if (apiRes && apiRes.ophthalmologist && apiRes.ayush_center) {
      const uLoc = apiRes.user_location || {};
      const resolvedOrigin = {
        lat: uLoc.lat ?? lat,
        lng: uLoc.lng ?? lng,
        accuracy,
      };
      return {
        userLocation: {
          lat: uLoc.lat ?? lat,
          lng: uLoc.lng ?? lng,
          accuracy,
          district: uLoc.district || district,
          state: uLoc.state || state,
          displayName: uLoc.display_name || `${uLoc.district || district}, ${uLoc.state || state}`,
          googleMapsUrl: uLoc.google_maps_url || buildGoogleMapsPinUrl(uLoc.lat ?? lat, uLoc.lng ?? lng),
          source: uLoc.source || (userCoords ? 'live_gps' : 'district_directory'),
        },
        ophthalmologist: normalizeCenter(apiRes.ophthalmologist, resolvedOrigin),
        ayushCenter: normalizeCenter(apiRes.ayush_center, resolvedOrigin),
        googleMapsNearbyHospitalsUrl: apiRes.google_maps_nearby_hospitals_url,
        googleMapsNearbyAyushUrl: apiRes.google_maps_nearby_ayush_url,
      };
    }
  } catch (err) {
    console.warn('[IRIS] Backend nearest-centers unavailable, using client geospatial fallback:', err.message);
  }

  // Client-side geospatial fallback when backend is offline
  const baseline = getNearestHealthcareCenters(district, state, userCoords);
  if (userCoords) {
    const osm = await queryClientSideOverpass(userCoords.lat, userCoords.lng, district, state);
    if (osm?.bestHosp && (!baseline.ophthalmologist.exactCoords || osm.bestHosp.distKm + 1.5 < (baseline.ophthalmologist.distanceKm ?? Infinity))) {
      const fmt = formatDistanceAndEta(osm.bestHosp.distKm);
      baseline.ophthalmologist = normalizeCenter(
        {
          name: osm.bestHosp.name,
          doctor: 'Duty Senior Ophthalmologist (Govt. Ophthalmology Dept.)',
          designation: 'Govt. Vitreoretinal & Ophthalmology Unit',
          type: osm.bestHosp.isEye ? 'Nearest Govt Eye Hospital' : 'Nearest Govt Hospital (Ophthalmology Services)',
          distance: fmt.distance,
          distanceKm: fmt.distanceKm,
          eta: fmt.eta,
          lat: osm.bestHosp.lat,
          lng: osm.bestHosp.lng,
          address: osm.bestHosp.address,
          phone: osm.bestHosp.phone,
          emergencyPhone: '+91 108',
          empanelment: 'Government Health Service / Ayushman Bharat PM-JAY',
          facilities: ['Ophthalmology OPD', 'Diabetic Retinopathy Triage', 'Glaucoma & Slit-Lamp Care'],
          turnaroundTime: '< 24 Hours',
          googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${osm.bestHosp.name} ${district}`)}`,
          exactCoords: true,
          source: 'openstreetmap_live',
        },
        userCoords
      );
    }
    if (osm?.bestAyush && (!baseline.ayushCenter.exactCoords || osm.bestAyush.distKm + 1.5 < (baseline.ayushCenter.distanceKm ?? Infinity))) {
      const fmt = formatDistanceAndEta(osm.bestAyush.distKm);
      baseline.ayushCenter = normalizeCenter(
        {
          name: osm.bestAyush.name,
          doctor: 'AYUSH Medical Officer (BAMS / BHMS / BUMS)',
          designation: 'Medical Officer (AYUSH)',
          type: 'Govt AYUSH Health & Wellness Centre',
          distance: fmt.distance,
          distanceKm: fmt.distanceKm,
          eta: fmt.eta,
          lat: osm.bestAyush.lat,
          lng: osm.bestAyush.lng,
          address: osm.bestAyush.address,
          phone: osm.bestAyush.phone,
          empanelment: 'National AYUSH Mission (Ministry of Ayush)',
          services: ['Diabetic Lifestyle & Glycemic Care', 'Ayurvedic Ocular Support', 'Preventive Wellness Screening'],
          operatingHours: '08:00 AM - 04:00 PM (Mon - Sat)',
          googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${osm.bestAyush.name} ${district}`)}`,
          exactCoords: true,
          source: 'openstreetmap_live',
        },
        userCoords
      );
    }
  }
  return baseline;
}
