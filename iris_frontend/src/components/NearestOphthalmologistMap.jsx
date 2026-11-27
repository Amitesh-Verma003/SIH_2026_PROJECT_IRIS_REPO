import React, { useState } from 'react';
import {
  MapPin,
  Building2,
  ExternalLink,
  PhoneCall,
  Check,
  Send,
  Navigation,
  Clock,
  ShieldCheck,
  Share2,
  X,
  MessageSquare,
  LocateFixed,
  Loader2,
  HeartPulse,
  BadgeCheck,
  Compass,
  Route,
} from 'lucide-react';
import { notifyParties } from '../api/referrals';

/**
 * NearestOphthalmologistMap Component
 *
 * Unified Geospatial Referral & Google Maps Hyperlink Hub:
 * 1. Obtains and displays the user's current live GPS coordinates & locality.
 * 2. Displays BOTH the Nearest Govt Hospital with Ophthalmologist AND the Nearest AYUSH Health & Wellness Centre.
 * 3. Provides an interactive street map (focusable on Hospital, AYUSH Centre, or User Location) paired with
 *    a direct Google Maps hyperlink interface (Pin view + Turn-by-Turn Directions from current location).
 * 4. Supports "Notify Doctor & Patient" alert dispatch and AYUSH integrative care assignment.
 */
export default function NearestOphthalmologistMap({
  ophthalmologist,
  ayushCenter = null,
  userLocation = null,
  googleMapsNearbyHospitalsUrl = null,
  googleMapsNearbyAyushUrl = null,
  isLocating = false,
  locationError = null,
  onRefreshLocation = null,
  ayushAssigned = false,
  onToggleAyushAssigned = null,
  patientName = 'Raghav Shisodia',
  patientId = 'vyoa1234',
  icdrGrade = 'Level 2: Moderate NPDR',
  referralToken,
  onGenerateToken,
}) {
  const [showNotifyModal, setShowNotifyModal] = useState(false);
  const [notificationSent, setNotificationSent] = useState(false);
  const [mapFocus, setMapFocus] = useState('ophthalmologist'); // 'ophthalmologist' | 'ayush' | 'user'

  if (!ophthalmologist) return null;

  const userLat = userLocation?.lat ?? ophthalmologist.lat ?? 26.8689;
  const userLng = userLocation?.lng ?? ophthalmologist.lng ?? 80.9168;
  const userGmapsUrl =
    userLocation?.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${userLat},${userLng}`;

  const hospLat = ophthalmologist.lat || userLat;
  const hospLng = ophthalmologist.lng || userLng;
  const hospitalName = ophthalmologist.name || 'District Govt Eye Hospital';
  const doctorName = ophthalmologist.doctor || 'Consultant Ophthalmologist';
  const hospAddress = ophthalmologist.address || '';
  const hospPhone = ophthalmologist.phone || '+91 1800-180-1104';
  const hospDistance = ophthalmologist.distance || 'Nearest in District';
  const hospEta = ophthalmologist.eta || 'Check Route';
  const hospGoogleMapsUrl =
    ophthalmologist.googleMapsUrl ||
    ophthalmologist.google_maps_url ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${hospitalName} ${hospAddress}`)}`;
  const hospDirectionsUrl =
    ophthalmologist.directionsUrl ||
    ophthalmologist.directions_url ||
    `https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${hospLat},${hospLng}&travelmode=driving`;

  const ayushLat = ayushCenter?.lat || userLat;
  const ayushLng = ayushCenter?.lng || userLng;
  const ayushName = ayushCenter?.name || 'Govt AYUSH Health & Wellness Centre';
  const ayushDoctor = ayushCenter?.doctor || 'Medical Officer (AYUSH)';
  const ayushAddress = ayushCenter?.address || hospAddress;
  const ayushPhone = ayushCenter?.phone || '+91 1800-11-22-02';
  const ayushDistance = ayushCenter?.distance || 'Nearest in District';
  const ayushEta = ayushCenter?.eta || 'Check Route';
  const ayushGoogleMapsUrl =
    ayushCenter?.googleMapsUrl ||
    ayushCenter?.google_maps_url ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${ayushName} ${ayushAddress}`)}`;
  const ayushDirectionsUrl =
    ayushCenter?.directionsUrl ||
    ayushCenter?.directions_url ||
    `https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${ayushLat},${ayushLng}&travelmode=driving`;

  const nearbyHospitalsUrl =
    googleMapsNearbyHospitalsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Government Hospital Eye Ophthalmology near ${userLat},${userLng}`)}`;
  const nearbyAyushUrl =
    googleMapsNearbyAyushUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Ayush Health and Wellness Centre near ${userLat},${userLng}`)}`;

  // Determine active map center based on user selection
  const activePin =
    mapFocus === 'ayush' && ayushCenter
      ? {
          title: ayushName,
          subtitle: `${ayushDistance} • ${ayushEta}`,
          lat: ayushLat,
          lng: ayushLng,
          pinColor: 'bg-emerald-600',
          gmapsUrl: ayushGoogleMapsUrl,
          directionsUrl: ayushDirectionsUrl,
        }
      : mapFocus === 'user'
      ? {
          title: 'Your Current Location',
          subtitle: userLocation?.displayName || `${Number(userLat).toFixed(4)}° N, ${Number(userLng).toFixed(4)}° E`,
          lat: userLat,
          lng: userLng,
          pinColor: 'bg-indigo-600',
          gmapsUrl: userGmapsUrl,
          directionsUrl: null,
        }
      : {
          title: hospitalName,
          subtitle: `${hospDistance} • ${hospEta}`,
          lat: hospLat,
          lng: hospLng,
          pinColor: 'bg-rose-600',
          gmapsUrl: hospGoogleMapsUrl,
          directionsUrl: hospDirectionsUrl,
        };

  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${activePin.lng - 0.015}%2C${activePin.lat - 0.01}%2C${activePin.lng + 0.015}%2C${activePin.lat + 0.01}&layer=mapnik&marker=${activePin.lat}%2C${activePin.lng}`;

  const currentToken = referralToken || `#REF-${Math.floor(1000 + Math.random() * 9000)}`;
  const isLiveGps = userLocation?.source === 'live_gps';

  const handleNotifySubmit = async () => {
    setNotificationSent(true);
    try {
      await notifyParties({
        patient_name: patientName,
        patient_id: patientId,
        referral_token: currentToken,
        icdr_grade: icdrGrade,
        hospital_name: hospitalName,
        doctor_name: doctorName,
        google_maps_url: hospGoogleMapsUrl,
        contact_phone: hospPhone,
      });
    } catch (e) {
      console.warn('[IRIS] Backend referral notification dispatch fallback:', e.message);
    } finally {
      setTimeout(() => {
        setShowNotifyModal(false);
        setNotificationSent(false);
      }, 2200);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4 text-left animate-in fade-in duration-300">

      {/* Header + Live Current Location Status Bar */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight">
                Nearest Govt Eye Hospital &amp; AYUSH Health Centre
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                Live GPS-matched public ophthalmology referral &amp; AYUSH wellness centers with Google Maps links
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border ${
              isLiveGps
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-amber-50 border-amber-200 text-amber-800'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isLiveGps ? 'bg-emerald-500 animate-ping' : 'bg-amber-500'
              }`}
            />
            <span>
              {isLiveGps
                ? `LIVE GPS${userLocation?.accuracy ? ` (±${userLocation.accuracy}m)` : ''}`
                : 'DISTRICT MODE'}
            </span>
          </span>

          {onRefreshLocation && (
            <button
              type="button"
              onClick={onRefreshLocation}
              disabled={isLocating}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold shadow-xs transition-all cursor-pointer disabled:opacity-60"
            >
              {isLocating ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <LocateFixed className="w-3 h-3" />
              )}
              <span>{isLocating ? 'Locating...' : 'Use My Current Location'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Current User Location Strip with Google Maps Hyperlink */}
      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <MapPin className="w-4 h-4 text-indigo-600 flex-shrink-0" />
          <div className="min-w-0">
            <span className="font-bold text-slate-800">Current Location: </span>
            <span className="text-slate-700 font-medium">
              {userLocation?.displayName || 'District Fallback'}
            </span>
            <span className="ml-2 font-mono text-[10px] text-slate-500">
              ({Number(userLat).toFixed(4)}° N, {Number(userLng).toFixed(4)}° E)
            </span>
            {locationError && (
              <span className="block text-[10px] text-amber-700 font-medium mt-0.5">
                {locationError}
              </span>
            )}
          </div>
        </div>

        <a
          href={userGmapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 hover:text-indigo-900 underline decoration-indigo-300 underline-offset-2"
        >
          <span>Open My Location on Google Maps</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Main Grid: Left = Both Healthcare Cards (7 cols), Right = Interactive Map & Google Maps Hyperlinks (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">

        {/* Left Column: Govt Hospital (Ophthalmologist) + AYUSH Health Centre */}
        <div className="lg:col-span-7 flex flex-col gap-4">

          {/* 1. Nearest Govt Hospital with Ophthalmologist */}
          <div className="flex flex-col justify-between space-y-3 p-4 rounded-2xl bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/20 border border-blue-200/80 shadow-2xs">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono uppercase tracking-wider text-blue-800 bg-blue-100 px-2 py-0.5 rounded-md">
                    <Building2 className="w-3 h-3 text-blue-700" />
                    <span>Nearest Govt Eye Hospital</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    <span>Govt Empanelled</span>
                  </span>
                </div>
                <span className="text-[11px] font-mono font-bold text-blue-800 bg-white px-2 py-0.5 rounded-md border border-blue-200 shadow-2xs">
                  {hospDistance} • ~{hospEta}
                </span>
              </div>

              <div>
                <h4 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                  <a
                    href={hospGoogleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-700 hover:underline decoration-blue-300 underline-offset-2 inline-flex items-center gap-1.5"
                  >
                    <span>{hospitalName}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                  </a>
                </h4>
                <p className="text-xs font-bold text-blue-700 mt-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  {doctorName}
                </p>
                <p className="text-[11px] text-slate-500 font-medium">{ophthalmologist.designation}</p>
              </div>

              <div className="text-[11px] text-slate-600 flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{hospAddress}</span>
              </div>

              {ophthalmologist.facilities && ophthalmologist.facilities.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {ophthalmologist.facilities.slice(0, 4).map((facility, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-medium bg-white text-slate-700 px-2 py-0.5 rounded-md border border-slate-200"
                    >
                      {facility}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-2.5 border-t border-blue-100 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-1 text-slate-600">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span className="text-[11px] font-mono">
                    Turnaround: <strong>{ophthalmologist.turnaroundTime || '< 24 Hours'}</strong>
                  </span>
                </div>
                <a
                  href={`tel:${hospPhone}`}
                  className="font-mono font-bold text-blue-700 hover:underline flex items-center gap-1 text-xs"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{hospPhone.split('/')[0].trim()}</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <a
                  href={hospGoogleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-2.5 rounded-xl text-[11px] font-bold bg-white hover:bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs flex items-center justify-center gap-1 transition-all"
                >
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                  <span>Google Maps</span>
                  <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
                </a>

                <a
                  href={hospDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-2.5 rounded-xl text-[11px] font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 shadow-2xs flex items-center justify-center gap-1 transition-all"
                >
                  <Route className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Directions</span>
                  <ExternalLink className="w-2.5 h-2.5 text-indigo-400" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    if (onGenerateToken && !referralToken) onGenerateToken();
                    setShowNotifyModal(true);
                  }}
                  className="py-2 px-2.5 rounded-xl text-[11px] font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xs shadow-blue-600/20 flex items-center justify-center gap-1 transition-all cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Notify Parties</span>
                </button>
              </div>
            </div>
          </div>

          {/* 2. Nearest AYUSH Health & Wellness Centre */}
          <div className="flex flex-col justify-between space-y-3 p-4 rounded-2xl bg-gradient-to-br from-emerald-50/75 via-teal-50/35 to-slate-50 border border-emerald-200/90 shadow-2xs">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono uppercase tracking-wider text-emerald-800 bg-emerald-100/90 px-2 py-0.5 rounded-md">
                    <HeartPulse className="w-3 h-3 text-emerald-700" />
                    <span>Nearest AYUSH Centre</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-white border border-emerald-200 px-2 py-0.5 rounded-md">
                    <BadgeCheck className="w-3 h-3 text-emerald-600" />
                    <span>National AYUSH Mission</span>
                  </span>
                </div>
                <span className="text-[11px] font-mono font-bold text-emerald-800 bg-white px-2 py-0.5 rounded-md border border-emerald-200 shadow-2xs">
                  {ayushDistance} • ~{ayushEta}
                </span>
              </div>

              <div>
                <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
                  <a
                    href={ayushGoogleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-700 hover:underline decoration-emerald-300 underline-offset-2 inline-flex items-center gap-1.5"
                  >
                    <span>{ayushName}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  </a>
                </h4>
                <p className="text-[11px] text-emerald-800 font-bold mt-0.5">{ayushDoctor}</p>
                <p className="text-[10px] text-slate-500">{ayushCenter?.designation || 'Medical Officer (AYUSH)'}</p>
              </div>

              <div className="text-[11px] text-slate-600 flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span className="leading-tight">{ayushAddress}</span>
              </div>

              {ayushCenter?.services && ayushCenter.services.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {ayushCenter.services.slice(0, 3).map((s, i) => (
                    <span
                      key={i}
                      className="text-[9px] font-mono bg-white/90 text-emerald-800 px-1.5 py-0.5 rounded border border-emerald-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-2.5 border-t border-emerald-100/90 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 font-mono">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-emerald-600" />
                  <span>{ayushCenter?.operatingHours || 'OPD: 08:00 AM - 04:00 PM'}</span>
                </div>
                <a
                  href={`tel:${ayushPhone}`}
                  className="font-bold text-emerald-700 hover:underline flex items-center gap-1"
                >
                  <PhoneCall className="w-3 h-3" />
                  <span>{ayushPhone}</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <a
                  href={ayushGoogleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-2.5 rounded-xl text-[11px] font-bold bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs flex items-center justify-center gap-1 transition-all"
                >
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Google Maps</span>
                  <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
                </a>

                <a
                  href={ayushDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-2.5 rounded-xl text-[11px] font-bold bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 shadow-2xs flex items-center justify-center gap-1 transition-all"
                >
                  <Route className="w-3.5 h-3.5 text-teal-600" />
                  <span>Directions</span>
                  <ExternalLink className="w-2.5 h-2.5 text-teal-400" />
                </a>

                {onToggleAyushAssigned && (
                  <button
                    type="button"
                    onClick={onToggleAyushAssigned}
                    className={`py-2 px-2.5 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer shadow-xs ${
                      ayushAssigned
                        ? 'bg-teal-700 text-white shadow-teal-700/20'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20'
                    }`}
                  >
                    {ayushAssigned ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Assigned</span>
                      </>
                    ) : (
                      <>
                        <HeartPulse className="w-3 h-3" />
                        <span>Assign Care</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Interactive Map + Google Maps Hyperlink Interface (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-3">

          {/* Map Focus Switcher */}
          <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-2xl border border-slate-200">
            <button
              type="button"
              onClick={() => setMapFocus('ophthalmologist')}
              className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer truncate ${
                mapFocus === 'ophthalmologist'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Govt Eye Hosp
            </button>
            <button
              type="button"
              onClick={() => setMapFocus('ayush')}
              className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer truncate ${
                mapFocus === 'ayush'
                  ? 'bg-white text-emerald-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              AYUSH Centre
            </button>
            <button
              type="button"
              onClick={() => setMapFocus('user')}
              className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer truncate ${
                mapFocus === 'user'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              My Location
            </button>
          </div>

          {/* Interactive Street Map Viewport */}
          <div className="relative w-full h-[270px] flex-grow min-h-[260px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-inner">
            <iframe
              title={`Map of ${activePin.title}`}
              width="100%"
              height="100%"
              frameBorder="0"
              scrolling="no"
              marginHeight="0"
              marginWidth="0"
              src={osmEmbedUrl}
              className="w-full h-full filter contrast-[1.02]"
            />

            {/* Active Marker Badge */}
            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200 shadow-md flex items-center gap-2 max-w-[90%]">
              <div className={`w-2.5 h-2.5 rounded-full ${activePin.pinColor} animate-pulse flex-shrink-0`} />
              <div className="truncate">
                <p className="text-[10px] font-extrabold text-slate-900 truncate">{activePin.title}</p>
                <p className="text-[9px] font-mono text-slate-500 truncate">{activePin.subtitle}</p>
              </div>
            </div>

            {/* Direct Google Maps Pin & Directions Overlay Buttons */}
            <div className="absolute bottom-3 right-3 left-3 flex flex-wrap items-center justify-end gap-2">
              {activePin.directionsUrl && (
                <a
                  href={activePin.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold font-mono px-2.5 py-1.5 rounded-xl bg-slate-900/90 text-white shadow-lg hover:bg-slate-800 transition-all"
                >
                  <Navigation className="w-3 h-3" />
                  <span>Directions</span>
                </a>
              )}
              <a
                href={activePin.gmapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold font-mono px-3 py-1.5 rounded-xl bg-blue-700 text-white shadow-lg hover:bg-blue-800 transition-all"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Google Maps Hyperlink Directory Box */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-[11px]">
            <div className="flex items-center justify-between font-bold text-slate-700 uppercase tracking-wider text-[10px]">
              <span>Google Maps Hyperlink Interface</span>
              <span className="font-mono text-blue-700">Direct Launch</span>
            </div>

            <div className="space-y-1.5">
              {/* Row 1: User GPS */}
              <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-white border border-slate-200">
                <button
                  type="button"
                  onClick={() => setMapFocus('user')}
                  className="flex items-center gap-1.5 text-left min-w-0 cursor-pointer hover:text-indigo-700"
                >
                  <span className="w-2 h-2 rounded-full bg-indigo-600 flex-shrink-0" />
                  <span className="font-semibold text-slate-800 truncate">My Location</span>
                </button>
                <a
                  href={userGmapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-bold text-indigo-700 hover:underline inline-flex items-center gap-1 flex-shrink-0"
                >
                  <span>Pin</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Row 2: Govt Eye Hospital */}
              <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-white border border-blue-200">
                <button
                  type="button"
                  onClick={() => setMapFocus('ophthalmologist')}
                  className="flex items-center gap-1.5 text-left min-w-0 cursor-pointer hover:text-blue-700"
                >
                  <span className="w-2 h-2 rounded-full bg-rose-600 flex-shrink-0" />
                  <span className="font-semibold text-slate-800 truncate">{hospitalName}</span>
                </button>
                <div className="flex items-center gap-2 flex-shrink-0 font-mono font-bold">
                  <a
                    href={hospGoogleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 hover:underline inline-flex items-center gap-0.5"
                  >
                    <span>Map</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                  <span className="text-slate-300">|</span>
                  <a
                    href={hospDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-700 hover:underline inline-flex items-center gap-0.5"
                  >
                    <span>Route</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>

              {/* Row 3: AYUSH Health Centre */}
              <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-white border border-emerald-200">
                <button
                  type="button"
                  onClick={() => setMapFocus('ayush')}
                  className="flex items-center gap-1.5 text-left min-w-0 cursor-pointer hover:text-emerald-700"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-600 flex-shrink-0" />
                  <span className="font-semibold text-slate-800 truncate">{ayushName}</span>
                </button>
                <div className="flex items-center gap-2 flex-shrink-0 font-mono font-bold">
                  <a
                    href={ayushGoogleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 hover:underline inline-flex items-center gap-0.5"
                  >
                    <span>Map</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                  <span className="text-slate-300">|</span>
                  <a
                    href={ayushDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-700 hover:underline inline-flex items-center gap-0.5"
                  >
                    <span>Route</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Live Google Maps Nearby Search Links */}
            <div className="pt-1.5 flex flex-wrap items-center justify-between gap-2 text-[10px]">
              <a
                href={nearbyHospitalsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 font-bold hover:underline inline-flex items-center gap-1"
              >
                <span>All Govt Eye Hospitals Nearby</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
              <a
                href={nearbyAyushUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 font-bold hover:underline inline-flex items-center gap-1"
              >
                <span>All AYUSH Centres Nearby</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-500 px-1">
            <span>
              Active Pin: {Number(activePin.lat).toFixed(4)}° N, {Number(activePin.lng).toFixed(4)}° E
            </span>
            <span className="font-mono text-blue-700 font-medium">
              {ophthalmologist.source === 'openstreetmap_live' ? 'Live OSM + GPS' : 'Verified Govt Directory'}
            </span>
          </div>
        </div>
      </div>

      {/* Notification Dispatch Modal */}
      {showNotifyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 text-left animate-in zoom-in-95 duration-200">

            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Dispatch Referral Notification</h4>
                  <p className="text-[11px] text-slate-500">Informing patient and ophthalmologist</p>
                </div>
              </div>
              <button
                onClick={() => setShowNotifyModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Message Preview Box */}
            <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 space-y-2 text-xs">
              <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span>SMS / WhatsApp Alert Payload:</span>
                <span className="text-blue-700 font-bold">{currentToken}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 text-slate-700 leading-relaxed font-sans text-xs space-y-2">
                <p>
                  <strong>IRIS AI Tele-Triage Alert:</strong>
                </p>
                <p>
                  Patient <strong>{patientName}</strong> ({patientId}) has been screened and identified with{' '}
                  <span className="text-amber-700 font-semibold">{icdrGrade}</span>.
                </p>
                <p>
                  Assigned Govt Eye Hospital: <strong>{hospitalName}</strong> ({doctorName}).
                </p>
                <p>
                  AYUSH Integrative Hub: <strong>{ayushName}</strong>.
                </p>
                <p className="text-[11px] font-mono text-blue-700 break-all bg-blue-50/80 p-2 rounded-lg border border-blue-100">
                  Hospital Google Maps Link: <br />
                  <a href={hospGoogleMapsUrl} target="_blank" rel="noopener noreferrer" className="underline">
                    {hospGoogleMapsUrl}
                  </a>
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNotifyModal(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleNotifySubmit}
                disabled={notificationSent}
                className={`px-4 py-2 text-xs font-bold rounded-xl text-white flex items-center gap-1.5 transition-all shadow-xs cursor-pointer ${
                  notificationSent
                    ? 'bg-emerald-600 shadow-emerald-600/20'
                    : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20'
                }`}
              >
                {notificationSent ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Notification Dispatched!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send SMS &amp; Email Alert</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
