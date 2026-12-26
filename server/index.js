import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { db, initDb } from './db.js';
import { DISEASES, LANGUAGES } from './data/diseases.js';
import { detectLanguageFromCoords, haversineMeters, REGION_PRESETS } from './data/geoLanguage.js';
import { diagnoseWithGeminiVision } from './services/geminiVision.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UPLOADS_DIR = path.join(__dirname, 'uploads');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

initDb();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '.jpg') || '.jpg';
    cb(null, `scan_${Date.now()}_${Math.round(Math.random() * 1e6)}${ext}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

function formatDiseaseForLang(diseaseId, langCode = 'en') {
  const disease = DISEASES[diseaseId] || DISEASES.healthy;
  const lang = disease.translations[langCode] ? langCode : 'en';
  const t = disease.translations[lang];
  const langMeta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return {
    diseaseId: disease.id,
    crop: disease.crop,
    scientificName: disease.scientificName,
    pathogenType: disease.pathogenType,
    severity: disease.defaultSeverity,
    language: langMeta,
    diseaseName: t.diseaseName,
    urgencyBanner: t.urgencyBanner,
    explanation: t.explanation,
    cureSteps: t.cureSteps,
    preventionSteps: t.preventionSteps,
  };
}

function classifyPlantDisease({ sampleId, crop, symptoms, filename }) {
  const text = `${sampleId || ''} ${crop || ''} ${symptoms || ''} ${filename || ''}`.toLowerCase();

  if (sampleId && DISEASES[sampleId]) {
    return { diseaseId: sampleId, confidence: 0.96, severity: DISEASES[sampleId].defaultSeverity };
  }
  if (text.includes('healthy') || text.includes('no spot') || text.includes('normal')) {
    return { diseaseId: 'healthy', confidence: 0.95, severity: 'Healthy' };
  }
  if (text.includes('cassava') || text.includes('mosaic') || text.includes('mottle') || text.includes('curl')) {
    return { diseaseId: 'cassava_mosaic', confidence: 0.94, severity: 'Early Stage' };
  }
  if (text.includes('tomato') || text.includes('target') || text.includes('ring') || text.includes('early_blight')) {
    return { diseaseId: 'tomato_early_blight', confidence: 0.92, severity: 'Early Stage' };
  }
  if (text.includes('maize') || text.includes('corn') || text.includes('cigar') || text.includes('streak') || text.includes('leaf_blight')) {
    return { diseaseId: 'maize_leaf_blight', confidence: 0.91, severity: 'Early Stage' };
  }
  if (text.includes('cocoa') || text.includes('pod') || text.includes('black')) {
    return { diseaseId: 'cocoa_black_pod', confidence: 0.9, severity: 'Moderate' };
  }

  // Default fallback based on crop
  if ((crop || '').toLowerCase() === 'tomato') {
    return { diseaseId: 'tomato_early_blight', confidence: 0.88, severity: 'Early Stage' };
  }
  if ((crop || '').toLowerCase() === 'maize') {
    return { diseaseId: 'maize_leaf_blight', confidence: 0.89, severity: 'Early Stage' };
  }
  if ((crop || '').toLowerCase() === 'cocoa') {
    return { diseaseId: 'cocoa_black_pod', confidence: 0.87, severity: 'Moderate' };
  }
  return { diseaseId: 'cassava_mosaic', confidence: 0.89, severity: 'Early Stage' };
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'AgriGuard AI API',
    geminiVisionEnabled: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/languages', (_req, res) => {
  res.json({ languages: LANGUAGES, regionPresets: REGION_PRESETS });
});

app.get('/api/location/detect', (req, res) => {
  const lat = Number.parseFloat(req.query.lat);
  const lng = Number.parseFloat(req.query.lng);
  const detected = detectLanguageFromCoords(lat, lng);
  const langMeta = LANGUAGES.find((l) => l.code === detected.lang) || LANGUAGES[0];
  res.json({ ...detected, language: langMeta });
});

app.get('/api/farms', (req, res) => {
  const langOverride = req.query.lang;
  const rows = db.prepare('SELECT * FROM farms ORDER BY id ASC').all();
  const farms = rows.map((farm) => {
    const lang = langOverride && LANGUAGES.some((l) => l.code === langOverride) ? langOverride : farm.default_lang;
    return {
      ...farm,
      diseaseDetails: farm.active_disease_id ? formatDiseaseForLang(farm.active_disease_id, lang) : null,
    };
  });
  res.json({ farms });
});

app.post('/api/farms', (req, res) => {
  const { name, crop, lat, lng, radius_meters = 500, active_disease_id = 'cassava_mosaic' } = req.body || {};
  if (!name || !crop || typeof lat !== 'number' || typeof lng !== 'number') {
    return res.status(400).json({ error: 'name, crop, lat, and lng are required.' });
  }
  const geo = detectLanguageFromCoords(lat, lng);
  const severity = DISEASES[active_disease_id]?.defaultSeverity || 'Early Stage';
  const stmt = db.prepare(`
    INSERT INTO farms (name, crop, lat, lng, radius_meters, region, default_lang, active_disease_id, active_severity, sensor_source)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    name.trim(),
    crop.trim(),
    lat,
    lng,
    Number(radius_meters) || 500,
    geo.region,
    geo.lang,
    active_disease_id,
    severity,
    'Farmer Mobile + Edge Monitor'
  );
  const farm = db.prepare('SELECT * FROM farms WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({
    farm: {
      ...farm,
      diseaseDetails: formatDiseaseForLang(farm.active_disease_id, farm.default_lang),
    },
  });
});

app.post('/api/geofence/check', (req, res) => {
  const { lat, lng, langOverride, triggerSource = 'gps' } = req.body || {};
  const numLat = Number(lat);
  const numLng = Number(lng);
  if (Number.isNaN(numLat) || Number.isNaN(numLng)) {
    return res.status(400).json({ error: 'Valid lat and lng coordinates are required.' });
  }

  const geo = detectLanguageFromCoords(numLat, numLng);
  const activeLang = langOverride && LANGUAGES.some((l) => l.code === langOverride) ? langOverride : geo.lang;
  const farms = db.prepare('SELECT * FROM farms').all();

  const insideFarms = [];
  let nearestFarm = null;
  let nearestDistance = Infinity;

  for (const farm of farms) {
    const distance = haversineMeters(numLat, numLng, farm.lat, farm.lng);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestFarm = { ...farm, distance_meters: distance };
    }
    if (distance <= farm.radius_meters) {
      insideFarms.push({ ...farm, distance_meters: distance });
    }
  }

  const triggeredAlerts = [];
  const insertAlert = db.prepare(`
    INSERT INTO alerts (farm_id, disease_id, severity, detected_lang, trigger_type, distance_meters)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  for (const farm of insideFarms) {
    if (farm.active_disease_id && farm.active_disease_id !== 'healthy') {
      const alertInfo = insertAlert.run(
        farm.id,
        farm.active_disease_id,
        farm.active_severity || 'Early Stage',
        activeLang,
        triggerSource === 'simulation' ? 'simulated_farm_entry' : 'geofence_entry',
        farm.distance_meters
      );

      triggeredAlerts.push({
        alertId: Number(alertInfo.lastInsertRowid),
        farmId: farm.id,
        farmName: farm.name,
        crop: farm.crop,
        region: farm.region,
        sensorSource: farm.sensor_source,
        distanceMeters: farm.distance_meters,
        radiusMeters: farm.radius_meters,
        detectedLocation: geo,
        diagnosis: formatDiseaseForLang(farm.active_disease_id, activeLang),
        createdAt: new Date().toISOString(),
      });
    }
  }

  res.json({
    insideFarm: insideFarms.length > 0,
    detectedLocation: {
      ...geo,
      language: LANGUAGES.find((l) => l.code === activeLang) || LANGUAGES[0],
    },
    nearestFarm,
    alerts: triggeredAlerts,
  });
});

app.post('/api/diagnose', upload.single('image'), async (req, res) => {
  const { sampleId, crop = 'Cassava', symptoms = '', farmId, lat, lng, langOverride } = req.body || {};

  const numLat = lat ? Number.parseFloat(lat) : 7.3775;
  const numLng = lng ? Number.parseFloat(lng) : 3.947;
  const geo = detectLanguageFromCoords(numLat, numLng);
  const activeLang = langOverride && LANGUAGES.some((l) => l.code === langOverride) ? langOverride : geo.lang;

  const fallbackSamplePath =
    sampleId && DISEASES[sampleId]?.sampleImage
      ? path.join(__dirname, '..', 'public', DISEASES[sampleId].sampleImage.replace(/^\//, ''))
      : null;

  const imageDiskPath = req.file?.path || fallbackSamplePath;
  const imageMime = req.file?.mimetype || 'image/jpeg';

  let aiEngine = 'local-pathology-fallback';
  let localized = null;
  let confidence = 0.9;
  let severity = 'Early Stage';
  let diseaseId = 'cassava_mosaic';
  let detectedCrop = crop;

  if (process.env.GEMINI_API_KEY && imageDiskPath) {
    try {
      const visionResult = await diagnoseWithGeminiVision({
        imagePath: imageDiskPath,
        mimeType: imageMime,
        crop,
        symptoms,
        langCode: activeLang,
      });
      if (visionResult) {
        aiEngine = 'gemini-vision';
        localized = visionResult;
        confidence = visionResult.confidence;
        severity = visionResult.severity;
        diseaseId = visionResult.diseaseId;
        detectedCrop = visionResult.crop;
      }
    } catch (err) {
      console.error('Gemini Vision fallback triggered:', err.message);
    }
  }

  if (!localized) {
    const classification = classifyPlantDisease({
      sampleId,
      crop,
      symptoms,
      filename: req.file?.originalname,
    });
    diseaseId = classification.diseaseId;
    confidence = classification.confidence;
    severity = classification.severity;
    detectedCrop = DISEASES[diseaseId]?.crop || crop;
    localized = formatDiseaseForLang(diseaseId, activeLang);
  }

  const imageUrl = req.file
    ? `/uploads/${req.file.filename}`
    : DISEASES[diseaseId]?.sampleImage || '/samples/cassava_mosaic.jpg';

  const parsedFarmId = farmId ? Number(farmId) : null;

  const insertStmt = db.prepare(`
    INSERT INTO diagnoses (farm_id, crop, disease_id, confidence, severity, image_url, lat, lng, detected_lang, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const info = insertStmt.run(
    parsedFarmId,
    detectedCrop,
    diseaseId,
    confidence,
    severity,
    imageUrl,
    numLat,
    numLng,
    activeLang,
    symptoms || 'Early leaf inspection scan'
  );

  if (parsedFarmId && DISEASES[diseaseId]) {
    db.prepare('UPDATE farms SET active_disease_id = ?, active_severity = ? WHERE id = ?').run(
      diseaseId,
      severity,
      parsedFarmId
    );
  }

  res.status(201).json({
    id: Number(info.lastInsertRowid),
    aiEngine,
    confidence,
    severity,
    imageUrl,
    detectedLocation: geo,
    diagnosis: localized,
    createdAt: new Date().toISOString(),
  });
});

app.get('/api/diagnoses', (req, res) => {
  const langOverride = req.query.lang;
  const rows = db
    .prepare(
      `SELECT d.*, f.name AS farm_name
       FROM diagnoses d
       LEFT JOIN farms f ON d.farm_id = f.id
       ORDER BY d.id DESC
       LIMIT 30`
    )
    .all();

  const diagnoses = rows.map((row) => {
    const lang = langOverride && LANGUAGES.some((l) => l.code === langOverride) ? langOverride : row.detected_lang;
    return {
      ...row,
      diagnosis: formatDiseaseForLang(row.disease_id, lang),
    };
  });

  res.json({ diagnoses });
});

app.get('/api/alerts', (req, res) => {
  const langOverride = req.query.lang;
  const rows = db
    .prepare(
      `SELECT a.*, f.name AS farm_name, f.crop, f.region, f.sensor_source
       FROM alerts a
       JOIN farms f ON a.farm_id = f.id
       ORDER BY a.id DESC
       LIMIT 30`
    )
    .all();

  const alerts = rows.map((row) => {
    const lang = langOverride && LANGUAGES.some((l) => l.code === langOverride) ? langOverride : row.detected_lang;
    return {
      ...row,
      diagnosis: formatDiseaseForLang(row.disease_id, lang),
    };
  });

  res.json({ alerts });
});

app.patch('/api/alerts/:id/ack', (req, res) => {
  const id = Number(req.params.id);
  db.prepare('UPDATE alerts SET acknowledged = 1 WHERE id = ?').run(id);
  res.json({ ok: true, id });
});

app.listen(PORT, () => {
  console.log(`AgriGuard AI backend listening on http://localhost:${PORT}`);
});
