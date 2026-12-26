import { useEffect, useState, useRef } from 'react';
import {
  Sprout,
  BellRing,
  Camera,
  MapPin,
  Volume2,
  VolumeX,
  ShieldCheck,
  Stethoscope,
  Navigation,
  Plus,
  CheckCircle2,
  AlertTriangle,
  History,
  Upload,
} from 'lucide-react';

const SAMPLES = [
  {
    id: 'cassava_mosaic',
    label: 'Cassava Leaf (Sample)',
    crop: 'Cassava',
    image: '/samples/cassava_mosaic.jpg',
    symptoms: 'Yellow-green mottled patches and mild leaf curl',
  },
  {
    id: 'tomato_early_blight',
    label: 'Tomato Leaf (Sample)',
    crop: 'Tomato',
    image: '/samples/tomato_early_blight.jpg',
    symptoms: 'Dark brown concentric target spots on lower leaves',
  },
  {
    id: 'maize_leaf_blight',
    label: 'Maize Leaf (Sample)',
    crop: 'Maize',
    image: '/samples/maize_leaf_blight.jpg',
    symptoms: 'Elongated gray-green cigar-shaped lesions',
  },
];

function DiseaseGuidanceCard({
  diagnosis,
  titlePrefix,
  farmName,
  distanceMeters,
  sensorSource,
  confidence,
  aiEngine,
  isHealthy,
  onSpeak,
  isSpeaking,
  onAcknowledge,
}) {
  if (!diagnosis) return null;

  return (
    <section
      className={`alert-spotlight ${isHealthy ? 'healthy' : ''}`}
      aria-live="polite"
      id="active-guidance-card"
    >
      <div className="alert-top">
        <div>
          <div className="alert-meta">
            <span className={`pill ${isHealthy ? 'pill-green' : 'pill-amber'}`}>
              {isHealthy ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
              {titlePrefix}
            </span>
            <span className="pill pill-neutral">{diagnosis.language?.nativeName || 'English'}</span>
            {diagnosis.severity && <span className="pill pill-neutral">{diagnosis.severity}</span>}
            {typeof confidence === 'number' && (
              <span className="pill pill-green">{Math.round(confidence * 100)}% AI Confidence</span>
            )}
            {aiEngine && (
              <span className="pill pill-neutral">
                {aiEngine === 'gemini-vision' ? 'Gemini Vision AI' : 'Offline Pathology Engine'}
              </span>
            )}
          </div>
          <h2 className="alert-headline">{diagnosis.diseaseName}</h2>
          <p className="alert-urgency">{diagnosis.urgencyBanner}</p>
          <div className="farm-row-meta">
            {farmName && (
              <span>
                <strong>Farm:</strong> {farmName}
              </span>
            )}
            {typeof distanceMeters === 'number' && (
              <span>
                <strong>Distance:</strong> {distanceMeters}m inside boundary
              </span>
            )}
            {sensorSource && (
              <span>
                <strong>Source:</strong> {sensorSource}
              </span>
            )}
            <span>
              <strong>Crop:</strong> {diagnosis.crop} ({diagnosis.scientificName})
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onSpeak(diagnosis)}
            id="speak-guidance-btn"
          >
            {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
            {isSpeaking ? 'Stop Audio' : `Listen (${diagnosis.language?.name || 'Local'})`}
          </button>
          {onAcknowledge && (
            <button type="button" className="btn btn-outline btn-sm" onClick={onAcknowledge}>
              <CheckCircle2 size={16} />
              Mark Acknowledged
            </button>
          )}
        </div>
      </div>

      <p style={{ margin: '0 0 8px', fontSize: '0.94rem', color: 'var(--text-primary)' }}>
        {diagnosis.explanation}
      </p>

      <div className="guidance-grid">
        <div className="guidance-box">
          <h3>
            <Stethoscope size={17} />
            What To Do Immediately (Cure)
          </h3>
          <ol>
            {diagnosis.cureSteps?.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="guidance-box">
          <h3>
            <ShieldCheck size={17} />
            How To Prevent Spread
          </h3>
          <ol>
            {diagnosis.preventionSteps?.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('alerts');
  const [languages, setLanguages] = useState([]);
  const [regionPresets, setRegionPresets] = useState([]);
  const [farms, setFarms] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [diagnoses, setDiagnoses] = useState([]);

  // Farmer GPS & Language state
  const [coords, setCoords] = useState({ lat: 7.3775, lng: 3.947 });
  const [locationInfo, setLocationInfo] = useState({
    region: 'Southwest Nigeria',
    state: 'Ibadan, Oyo State',
    lang: 'yo',
  });
  const [langOverride, setLangOverride] = useState('');
  const [gpsStatus, setGpsStatus] = useState('Using regional location');
  const [notifPermission, setNotifPermission] = useState(
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'
  );

  // Active Farm-Entry Alert
  const [activeEntryAlert, setActiveEntryAlert] = useState(null);
  const [geofenceStatus, setGeofenceStatus] = useState('Ready to monitor farm entry');
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Scanner state
  const [selectedSample, setSelectedSample] = useState(SAMPLES[0]);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(SAMPLES[0].image);
  const [scanCrop, setScanCrop] = useState(SAMPLES[0].crop);
  const [scanFarmId, setScanFarmId] = useState('');
  const [scanSymptoms, setScanSymptoms] = useState(SAMPLES[0].symptoms);
  const [scanLoading, setScanLoading] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const fileInputRef = useRef(null);

  // New Farm form state
  const [newFarmName, setNewFarmName] = useState('');
  const [newFarmCrop, setNewFarmCrop] = useState('Cassava');
  const [newFarmRadius, setNewFarmRadius] = useState(500);
  const [newFarmDisease, setNewFarmDisease] = useState('cassava_mosaic');
  const [creatingFarm, setCreatingFarm] = useState(false);

  const effectiveLang = langOverride || locationInfo.lang || 'en';

  async function loadInitialData(langCode = '') {
    const query = langCode ? `?lang=${encodeURIComponent(langCode)}` : '';
    const [langRes, farmsRes, alertsRes, diagRes] = await Promise.all([
      fetch('/api/languages'),
      fetch(`/api/farms${query}`),
      fetch(`/api/alerts${query}`),
      fetch(`/api/diagnoses${query}`),
    ]);
    const langData = await langRes.json();
    const farmsData = await farmsRes.json();
    const alertsData = await alertsRes.json();
    const diagData = await diagRes.json();

    setLanguages(langData.languages || []);
    setRegionPresets(langData.regionPresets || []);
    setFarms(farmsData.farms || []);
    setAlerts(alertsData.alerts || []);
    setDiagnoses(diagData.diagnoses || []);
  }

  useEffect(() => {
    loadInitialData(effectiveLang);
  }, [effectiveLang]);

  async function detectLocationLanguage(lat, lng) {
    setCoords({ lat, lng });
    const res = await fetch(`/api/location/detect?lat=${lat}&lng=${lng}`);
    const data = await res.json();
    setLocationInfo({
      region: data.region,
      state: data.state,
      lang: data.lang,
    });
    return data;
  }

  async function checkGeofence(lat, lng, triggerSource = 'gps') {
    const res = await fetch('/api/geofence/check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        lat,
        lng,
        langOverride: langOverride || undefined,
        triggerSource,
      }),
    });
    const data = await res.json();

    if (data.detectedLocation) {
      setLocationInfo({
        region: data.detectedLocation.region,
        state: data.detectedLocation.state,
        lang: data.detectedLocation.language?.code || data.detectedLocation.lang,
      });
    }

    if (data.insideFarm && data.alerts?.length > 0) {
      const topAlert = data.alerts[0];
      setActiveEntryAlert(topAlert);
      setGeofenceStatus(
        `Entered ${topAlert.farmName} (${topAlert.distanceMeters}m from center) — Immediate alert sent!`
      );

      // Browser Notification API
      if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        new Notification(`AgriGuard AI: ${topAlert.farmName}`, {
          body: topAlert.diagnosis.urgencyBanner,
        });
      }

      loadInitialData(effectiveLang);
    } else {
      setGeofenceStatus(
        data.nearestFarm
          ? `Outside farm boundary (${data.nearestFarm.distance_meters}m from ${data.nearestFarm.name})`
          : 'No farms within range'
      );
    }
  }

  function handleUseLiveGPS() {
    if (!navigator.geolocation) {
      setGpsStatus('Geolocation not supported in this browser');
      return;
    }
    setGpsStatus('Locating your farm GPS...');
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setGpsStatus(`GPS locked (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`);
        await detectLocationLanguage(latitude, longitude);
        await checkGeofence(latitude, longitude, 'gps');
      },
      () => {
        setGpsStatus('GPS permission denied — use a regional preset');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  async function handleRegionPresetChange(presetId) {
    const preset = regionPresets.find((p) => p.id === presetId);
    if (!preset) return;
    setLangOverride('');
    setGpsStatus(`Location set to ${preset.label}`);
    await detectLocationLanguage(preset.lat, preset.lng);
    await checkGeofence(preset.lat, preset.lng, 'gps');
  }

  async function handleSimulateEnterFarm(farm) {
    setLangOverride('');
    setGpsStatus(`Simulating entry into ${farm.name}`);
    await checkGeofence(farm.lat, farm.lng, 'simulation');
  }

  async function handleEnableNotifications() {
    if (typeof Notification === 'undefined') return;
    const perm = await Notification.requestPermission();
    setNotifPermission(perm);
  }

  function handleSpeak(diagnosis) {
    if (!('speechSynthesis' in window) || !diagnosis) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const text = [
      diagnosis.urgencyBanner,
      diagnosis.explanation,
      ...(diagnosis.cureSteps || []),
      ...(diagnosis.preventionSteps || []),
    ].join('. ');

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = diagnosis.language?.speechLang || 'en-NG';
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.cancel();
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  function handleSelectSample(sample) {
    setSelectedSample(sample);
    setUploadedFile(null);
    setPreviewUrl(sample.image);
    setScanCrop(sample.crop);
    setScanSymptoms(sample.symptoms);
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFile(file);
    setSelectedSample(null);
    setPreviewUrl(URL.createObjectURL(file));
  }

  async function handleRunDiagnosis(e) {
    e.preventDefault();
    setScanLoading(true);
    try {
      const formData = new FormData();
      if (uploadedFile) {
        formData.append('image', uploadedFile);
      } else if (selectedSample) {
        formData.append('sampleId', selectedSample.id);
      }
      formData.append('crop', scanCrop);
      formData.append('symptoms', scanSymptoms);
      if (scanFarmId) formData.append('farmId', scanFarmId);
      formData.append('lat', String(coords.lat));
      formData.append('lng', String(coords.lng));
      if (langOverride) formData.append('langOverride', langOverride);

      const res = await fetch('/api/diagnose', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      setScanResult(data);
      loadInitialData(effectiveLang);
    } finally {
      setScanLoading(false);
    }
  }

  async function handleCreateFarm(e) {
    e.preventDefault();
    if (!newFarmName.trim()) return;
    setCreatingFarm(true);
    try {
      await fetch('/api/farms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newFarmName,
          crop: newFarmCrop,
          lat: coords.lat,
          lng: coords.lng,
          radius_meters: Number(newFarmRadius) || 500,
          active_disease_id: newFarmDisease,
        }),
      });
      setNewFarmName('');
      await loadInitialData(effectiveLang);
    } finally {
      setCreatingFarm(false);
    }
  }

  async function handleAcknowledgeAlert(alertId) {
    await fetch(`/api/alerts/${alertId}/ack`, { method: 'PATCH' });
    setActiveEntryAlert(null);
    loadInitialData(effectiveLang);
  }

  const currentLangMeta = languages.find((l) => l.code === effectiveLang);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <Sprout size={22} />
            </div>
            <div>
              <p className="brand-title">AgriGuard AI</p>
              <p className="brand-sub">Early Plant Disease Diagnosis & Farm-Entry Alerts</p>
            </div>
          </div>

          <nav className="nav-tabs" aria-label="Main navigation">
            <button
              type="button"
              id="tab-alerts"
              className={`nav-tab ${activeTab === 'alerts' ? 'active' : ''}`}
              onClick={() => setActiveTab('alerts')}
            >
              <BellRing size={16} />
              Farm Entry Alerts
              {alerts.filter((a) => !a.acknowledged).length > 0 && (
                <span className="tab-badge">{alerts.filter((a) => !a.acknowledged).length}</span>
              )}
            </button>

            <button
              type="button"
              id="tab-scanner"
              className={`nav-tab ${activeTab === 'scanner' ? 'active' : ''}`}
              onClick={() => setActiveTab('scanner')}
            >
              <Camera size={16} />
              AI Leaf Scanner
            </button>

            <button
              type="button"
              id="tab-farms"
              className={`nav-tab ${activeTab === 'farms' ? 'active' : ''}`}
              onClick={() => setActiveTab('farms')}
            >
              <History size={16} />
              Farms & History
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {/* Location & Auto-Detected Local Language Strip */}
        <section className="context-strip" aria-label="Location and language settings">
          <div className="context-info">
            <div className="context-icon">
              <MapPin size={20} />
            </div>
            <div>
              <div className="context-label">Farmer Location & Auto-Detected Language</div>
              <div className="context-value" id="detected-location-display">
                {locationInfo.state} ({locationInfo.region}) →{' '}
                <strong>{currentLangMeta?.nativeName || 'English'}</strong>
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{gpsStatus}</div>
            </div>
          </div>

          <div className="context-controls">
            <button type="button" className="btn btn-outline btn-sm" onClick={handleUseLiveGPS} id="gps-btn">
              <Navigation size={15} />
              Use Live GPS
            </button>

            <select
              aria-label="Simulate regional location"
              className="select-input"
              id="region-preset-select"
              onChange={(e) => handleRegionPresetChange(e.target.value)}
              defaultValue=""
            >
              <option value="" disabled>
                Jump to Region...
              </option>
              {regionPresets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label} ({p.lang.toUpperCase()})
                </option>
              ))}
            </select>

            <select
              aria-label="Select language"
              className="select-input"
              id="language-select"
              value={effectiveLang}
              onChange={(e) => setLangOverride(e.target.value)}
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name} ({lang.nativeName})
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* TAB 1: FARM ENTRY & GEOFENCE ALERTS */}
        {activeTab === 'alerts' && (
          <>
            <div className="hero-header">
              <h1>Instant Farm-Entry Disease Alerts</h1>
              <p>
                As soon as a farmer steps onto their farm, AgriGuard AI detects their GPS location, switches to their
                local language, and alerts them to early-stage plant diseases with cure and prevention steps.
              </p>
            </div>

            {activeEntryAlert && (
              <DiseaseGuidanceCard
                diagnosis={activeEntryAlert.diagnosis}
                titlePrefix="FARM ENTRY ALERT"
                farmName={activeEntryAlert.farmName}
                distanceMeters={activeEntryAlert.distanceMeters}
                sensorSource={activeEntryAlert.sensorSource}
                isHealthy={activeEntryAlert.diagnosis?.diseaseId === 'healthy'}
                onSpeak={handleSpeak}
                isSpeaking={isSpeaking}
                onAcknowledge={() => handleAcknowledgeAlert(activeEntryAlert.alertId)}
              />
            )}

            <div className="grid-2">
              <div className="card">
                <h2 className="card-title">
                  <Navigation size={19} />
                  Geofence Entry Simulator
                </h2>
                <p className="card-subtitle">
                  Status: <strong>{geofenceStatus}</strong>. Click any farm below to simulate walking onto the farm
                  and trigger an immediate local-language alert.
                </p>

                {notifPermission !== 'granted' && notifPermission !== 'unsupported' && (
                  <div style={{ marginBottom: '14px' }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={handleEnableNotifications}
                      id="enable-notif-btn"
                    >
                      <BellRing size={15} />
                      Enable Browser Push Notifications
                    </button>
                  </div>
                )}

                <div className="farm-list">
                  {farms.map((farm) => (
                    <div className="farm-row" key={farm.id}>
                      <div className="farm-row-info">
                        <h3>{farm.name}</h3>
                        <div className="farm-row-meta">
                          <span>{farm.crop}</span>
                          <span>• {farm.region}</span>
                          <span>• Radius {farm.radius_meters}m</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-amber btn-sm"
                        id={`simulate-farm-${farm.id}`}
                        onClick={() => handleSimulateEnterFarm(farm)}
                      >
                        <BellRing size={15} />
                        Simulate Entering Farm
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h2 className="card-title">
                  <AlertTriangle size={19} />
                  Recent Farm-Entry Alerts
                </h2>
                <p className="card-subtitle">
                  Real-time log of alerts triggered when farmers entered monitored plots.
                </p>

                <div className="farm-list">
                  {alerts.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      No farm-entry alerts triggered yet. Simulate entering a farm on the left to test!
                    </p>
                  ) : (
                    alerts.slice(0, 5).map((a) => (
                      <div className="farm-row" key={a.id}>
                        <div className="farm-row-info">
                          <h3>{a.farm_name}</h3>
                          <div className="farm-row-meta">
                            <span>{a.diagnosis?.diseaseName}</span>
                            <span>• {a.diagnosis?.language?.nativeName}</span>
                            <span>• {a.acknowledged ? 'Acknowledged' : 'Active'}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() =>
                            setActiveEntryAlert({
                              alertId: a.id,
                              farmName: a.farm_name,
                              distanceMeters: a.distance_meters,
                              sensorSource: a.sensor_source,
                              diagnosis: a.diagnosis,
                            })
                          }
                        >
                          View Advice
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* TAB 2: EARLY AI LEAF SCANNER */}
        {activeTab === 'scanner' && (
          <>
            <div className="hero-header">
              <h1>Early AI Plant Disease Scanner</h1>
              <p>
                Snap or upload a leaf photo—or test with a real crop sample below—to diagnose diseases early and get
                step-by-step cure and prevention advice in your local language.
              </p>
            </div>

            <div className="grid-2">
              <div className="card">
                <h2 className="card-title">
                  <Camera size={19} />
                  Upload Crop Photo or Pick Sample
                </h2>

                <div
                  className="upload-zone"
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
                >
                  {previewUrl && <img src={previewUrl} alt="Selected crop leaf" className="preview-img" />}
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                    <Upload size={17} />
                    {uploadedFile ? uploadedFile.name : 'Click to upload a leaf photo from your phone'}
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                    id="leaf-file-input"
                  />
                </div>

                <div style={{ marginTop: '14px' }}>
                  <div className="context-label">Or test with real crop samples</div>
                  <div className="sample-grid">
                    {SAMPLES.map((s) => (
                      <button
                        type="button"
                        key={s.id}
                        className={`sample-card ${selectedSample?.id === s.id ? 'selected' : ''}`}
                        onClick={() => handleSelectSample(s)}
                      >
                        <img src={s.image} alt={s.label} />
                        <span>{s.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <form className="card form-grid" onSubmit={handleRunDiagnosis}>
                <h2 className="card-title">
                  <Stethoscope size={19} />
                  Crop & Symptom Details
                </h2>

                <div className="field">
                  <label htmlFor="scan-crop">Crop Type</label>
                  <select
                    id="scan-crop"
                    className="select-input"
                    value={scanCrop}
                    onChange={(e) => setScanCrop(e.target.value)}
                  >
                    <option value="Cassava">Cassava</option>
                    <option value="Tomato">Tomato</option>
                    <option value="Maize">Maize</option>
                    <option value="Cocoa">Cocoa</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="scan-farm">Link to Registered Farm (Optional)</label>
                  <select
                    id="scan-farm"
                    className="select-input"
                    value={scanFarmId}
                    onChange={(e) => setScanFarmId(e.target.value)}
                  >
                    <option value="">Standalone Scan</option>
                    {farms.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name} ({f.region})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="scan-symptoms">Visible Symptoms</label>
                  <textarea
                    id="scan-symptoms"
                    className="text-input"
                    rows={3}
                    value={scanSymptoms}
                    onChange={(e) => setScanSymptoms(e.target.value)}
                    placeholder="e.g., yellow patches, brown rings, curled leaves..."
                  />
                </div>

                <button type="submit" className="btn btn-primary" disabled={scanLoading} id="run-diagnosis-btn">
                  <Stethoscope size={17} />
                  {scanLoading ? 'Analyzing Leaf...' : 'Run Early AI Diagnosis'}
                </button>
              </form>
            </div>

            {scanResult && (
              <DiseaseGuidanceCard
                diagnosis={scanResult.diagnosis}
                titlePrefix="AI DIAGNOSIS RESULT"
                confidence={scanResult.confidence}
                aiEngine={scanResult.aiEngine}
                isHealthy={scanResult.diagnosis?.diseaseId === 'healthy'}
                onSpeak={handleSpeak}
                isSpeaking={isSpeaking}
              />
            )}
          </>
        )}

        {/* TAB 3: FARMS & HISTORY */}
        {activeTab === 'farms' && (
          <>
            <div className="hero-header">
              <h1>Registered Farms & Scan History</h1>
              <p>
                Register farm GPS boundaries for automatic entry alerts and review past early-diagnosis scans.
              </p>
            </div>

            <div className="grid-2">
              <form className="card form-grid" onSubmit={handleCreateFarm}>
                <h2 className="card-title">
                  <Plus size={19} />
                  Register New Farm Geofence
                </h2>
                <p className="card-subtitle">
                  Uses your current coordinates ({coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}) and auto-assigns{' '}
                  <strong>{currentLangMeta?.nativeName}</strong>.
                </p>

                <div className="field">
                  <label htmlFor="farm-name">Farm Name</label>
                  <input
                    id="farm-name"
                    className="text-input"
                    value={newFarmName}
                    onChange={(e) => setNewFarmName(e.target.value)}
                    placeholder="e.g., Abeokuta Cassava Block B"
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="farm-crop">Primary Crop</label>
                  <select
                    id="farm-crop"
                    className="select-input"
                    value={newFarmCrop}
                    onChange={(e) => setNewFarmCrop(e.target.value)}
                  >
                    <option value="Cassava">Cassava</option>
                    <option value="Tomato">Tomato</option>
                    <option value="Maize">Maize</option>
                    <option value="Cocoa">Cocoa</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="farm-radius">Geofence Radius (meters)</label>
                  <input
                    id="farm-radius"
                    type="number"
                    min="100"
                    max="5000"
                    className="text-input"
                    value={newFarmRadius}
                    onChange={(e) => setNewFarmRadius(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="farm-disease">Initial Field Sensor Status</label>
                  <select
                    id="farm-disease"
                    className="select-input"
                    value={newFarmDisease}
                    onChange={(e) => setNewFarmDisease(e.target.value)}
                  >
                    <option value="cassava_mosaic">Cassava Mosaic (Early Stage)</option>
                    <option value="tomato_early_blight">Tomato Early Blight</option>
                    <option value="maize_leaf_blight">Northern Corn Leaf Blight</option>
                    <option value="cocoa_black_pod">Cocoa Black Pod</option>
                    <option value="healthy">Healthy</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary" disabled={creatingFarm} id="create-farm-btn">
                  <Plus size={16} />
                  {creatingFarm ? 'Saving Farm...' : 'Register Farm'}
                </button>
              </form>

              <div className="card">
                <h2 className="card-title">
                  <History size={19} />
                  Recent AI Diagnoses
                </h2>
                <div className="farm-list" style={{ marginTop: '12px' }}>
                  {diagnoses.map((d) => (
                    <div className="history-item" key={d.id}>
                      {d.image_url && <img src={d.image_url} alt={d.crop} className="history-thumb" />}
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{d.diagnosis?.diseaseName}</div>
                        <div className="farm-row-meta" style={{ marginTop: '4px' }}>
                          <span>{d.crop}</span>
                          <span>• {Math.round(d.confidence * 100)}% confidence</span>
                          <span>• {d.diagnosis?.language?.nativeName}</span>
                        </div>
                        {d.farm_name && (
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                            Farm: {d.farm_name}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
