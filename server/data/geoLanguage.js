export const REGION_PRESETS = [
  {
    id: 'ibadan',
    label: 'Ibadan, Oyo State',
    region: 'Southwest Nigeria',
    lat: 7.3775,
    lng: 3.947,
    lang: 'yo',
    langName: 'Yoruba (Èdè Yorùbá)',
  },
  {
    id: 'kano',
    label: 'Kano, Kano State',
    region: 'Northern Nigeria',
    lat: 12.0022,
    lng: 8.592,
    lang: 'ha',
    langName: 'Hausa (Harshen Hausa)',
  },
  {
    id: 'enugu',
    label: 'Enugu, Enugu State',
    region: 'Southeast Nigeria',
    lat: 6.4584,
    lng: 7.5464,
    lang: 'ig',
    langName: 'Igbo (Asụsụ Igbo)',
  },
  {
    id: 'portharcourt',
    label: 'Port Harcourt, Rivers State',
    region: 'South-South / Niger Delta',
    lat: 4.8156,
    lng: 7.0498,
    lang: 'pcm',
    langName: 'Nigerian Pidgin',
  },
  {
    id: 'abuja',
    label: 'Abuja, FCT',
    region: 'North-Central Nigeria',
    lat: 9.0765,
    lng: 7.3986,
    lang: 'en',
    langName: 'English',
  },
];

export function haversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

/**
 * Determines the farmer's primary local language from their GPS coordinates.
 * Uses regional bounding boxes for Nigeria (Yoruba, Igbo, Hausa, Nigerian Pidgin, English)
 * and nearest-hub fallback so any coordinate resolves deterministically.
 */
export function detectLanguageFromCoords(lat, lng) {
  if (typeof lat !== 'number' || typeof lng !== 'number' || Number.isNaN(lat) || Number.isNaN(lng)) {
    return {
      lang: 'en',
      region: 'Default Region',
      state: 'Abuja FCT',
      confidence: 'fallback',
    };
  }

  // Northern Nigeria (Hausa belt: lat >= 9.6)
  if (lat >= 9.6 && lng >= 3.5 && lng <= 14.5) {
    return {
      lang: 'ha',
      region: 'Northern Nigeria',
      state: lat > 11.2 ? 'Kano / Katsina Zone' : 'Kaduna / Bauchi Zone',
      confidence: 'gps-region',
    };
  }

  // Southwest Nigeria (Yoruba belt: lat 6.2 - 9.2, lng 2.6 - 5.9)
  if (lat >= 6.2 && lat <= 9.2 && lng >= 2.6 && lng <= 5.9) {
    return {
      lang: 'yo',
      region: 'Southwest Nigeria',
      state: lat > 7.0 ? 'Oyo / Osun / Ondo Zone' : 'Lagos / Ogun Zone',
      confidence: 'gps-region',
    };
  }

  // Southeast Nigeria (Igbo belt: lat 5.1 - 7.1, lng 6.6 - 8.5)
  if (lat >= 5.1 && lat <= 7.1 && lng >= 6.6 && lng <= 8.5) {
    return {
      lang: 'ig',
      region: 'Southeast Nigeria',
      state: 'Enugu / Anambra / Imo Zone',
      confidence: 'gps-region',
    };
  }

  // South-South / Niger Delta (Nigerian Pidgin belt: lat 4.1 - 6.3, lng 5.0 - 8.8)
  if (lat >= 4.1 && lat < 6.2 && lng >= 5.0 && lng <= 8.8) {
    return {
      lang: 'pcm',
      region: 'South-South / Niger Delta',
      state: 'Rivers / Delta / Edo Zone',
      confidence: 'gps-region',
    };
  }

  // Nearest regional hub fallback
  let nearest = REGION_PRESETS[4];
  let minDist = Infinity;
  for (const preset of REGION_PRESETS) {
    const d = haversineMeters(lat, lng, preset.lat, preset.lng);
    if (d < minDist) {
      minDist = d;
      nearest = preset;
    }
  }

  return {
    lang: nearest.lang,
    region: nearest.region,
    state: nearest.label,
    confidence: 'nearest-hub',
  };
}
