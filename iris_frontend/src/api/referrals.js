import { get, post, patch } from './client.js';

export function createReferral(data) {
  return post('/referrals/', data);
}

export function listReferrals({ skip = 0, limit = 50, patient_id, status_id, urgency_level } = {}) {
  const params = new URLSearchParams({ skip, limit });
  if (patient_id) params.set('patient_id', patient_id);
  if (status_id) params.set('status_id', status_id);
  if (urgency_level) params.set('urgency_level', urgency_level);
  return get(`/referrals/?${params}`);
}

export function getReferral(referralId) {
  return get(`/referrals/${referralId}`);
}

export function updateReferral(referralId, data) {
  return patch(`/referrals/${referralId}`, data);
}

/**
 * Fetch nearest govt hospital with ophthalmologist (supports live GPS lat/lng or district fallback).
 */
export function getNearestOphthalmologist(districtOrOptions = 'Varanasi') {
  const opts = typeof districtOrOptions === 'string'
    ? { district: districtOrOptions }
    : (districtOrOptions || {});
  const params = new URLSearchParams();
  if (opts.district) params.set('district', opts.district);
  if (opts.state) params.set('state', opts.state);
  if (opts.lat !== null && opts.lat !== undefined) params.set('lat', String(opts.lat));
  if (opts.lng !== null && opts.lng !== undefined) params.set('lng', String(opts.lng));
  return get(`/referrals/nearest-ophthalmologist?${params.toString()}`);
}

/**
 * Fetch BOTH nearest Govt Hospital with Ophthalmologist and nearest AYUSH Health Centre
 * resolved from the user's current coordinates (or district fallback), with Google Maps URLs.
 */
export function getNearestHealthcareCentersApi({ lat = null, lng = null, district = 'Varanasi', state = null } = {}) {
  const params = new URLSearchParams();
  if (lat !== null && lat !== undefined) params.set('lat', String(lat));
  if (lng !== null && lng !== undefined) params.set('lng', String(lng));
  if (district) params.set('district', district);
  if (state) params.set('state', state);
  return get(`/referrals/nearest-centers?${params.toString()}`);
}

/**
 * Dispatch real-time SMS & tele-consultation alerts to both patient and ophthalmologist.
 */
export function notifyParties(data) {
  return post('/referrals/notify-parties', data);
}

