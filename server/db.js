import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'agriguard.db');

export const db = new DatabaseSync(DB_PATH);

export function initDb() {
  db.exec(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS farms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      crop TEXT NOT NULL,
      lat REAL NOT NULL,
      lng REAL NOT NULL,
      radius_meters INTEGER NOT NULL DEFAULT 500,
      region TEXT NOT NULL,
      default_lang TEXT NOT NULL DEFAULT 'en',
      active_disease_id TEXT,
      active_severity TEXT,
      sensor_source TEXT DEFAULT 'Field Edge AI Cam',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS diagnoses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      farm_id INTEGER,
      crop TEXT NOT NULL,
      disease_id TEXT NOT NULL,
      confidence REAL NOT NULL,
      severity TEXT NOT NULL,
      image_url TEXT,
      lat REAL,
      lng REAL,
      detected_lang TEXT NOT NULL,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (farm_id) REFERENCES farms(id)
    );

    CREATE TABLE IF NOT EXISTS alerts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      farm_id INTEGER NOT NULL,
      disease_id TEXT NOT NULL,
      severity TEXT NOT NULL,
      detected_lang TEXT NOT NULL,
      trigger_type TEXT NOT NULL DEFAULT 'geofence_entry',
      distance_meters INTEGER NOT NULL DEFAULT 0,
      acknowledged INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (farm_id) REFERENCES farms(id)
    );
  `);

  const count = db.prepare('SELECT COUNT(*) AS count FROM farms').get();
  if (count.count === 0) {
    const insertFarm = db.prepare(`
      INSERT INTO farms (name, crop, lat, lng, radius_meters, region, default_lang, active_disease_id, active_severity, sensor_source)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertFarm.run(
      'Ibadan Cassava Plot A',
      'Cassava',
      7.3775,
      3.947,
      600,
      'Southwest Nigeria (Oyo)',
      'yo',
      'cassava_mosaic',
      'Early Stage',
      'Solar Leaf-Cam #04'
    );
    insertFarm.run(
      'Kano Maize Field North',
      'Maize',
      12.0022,
      8.592,
      800,
      'Northern Nigeria (Kano)',
      'ha',
      'maize_leaf_blight',
      'Early Stage',
      'Drone Scout #12'
    );
    insertFarm.run(
      'Enugu Tomato Ridge',
      'Tomato',
      6.4584,
      7.5464,
      450,
      'Southeast Nigeria (Enugu)',
      'ig',
      'tomato_early_blight',
      'Early Stage',
      'Greenhouse Sensor #02'
    );
    insertFarm.run(
      'Port Harcourt Cocoa & Plantain Block',
      'Cocoa',
      4.8156,
      7.0498,
      550,
      'South-South (Rivers)',
      'pcm',
      'cocoa_black_pod',
      'Moderate',
      'Canopy Moisture Node #07'
    );

    const insertDiagnosis = db.prepare(`
      INSERT INTO diagnoses (farm_id, crop, disease_id, confidence, severity, image_url, lat, lng, detected_lang, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertDiagnosis.run(
      1,
      'Cassava',
      'cassava_mosaic',
      0.94,
      'Early Stage',
      '/samples/cassava_mosaic.jpg',
      7.3775,
      3.947,
      'yo',
      'Detected via early-morning solar leaf camera scan near plot boundary.'
    );
    insertDiagnosis.run(
      2,
      'Maize',
      'maize_leaf_blight',
      0.91,
      'Early Stage',
      '/samples/maize_leaf_blight.jpg',
      12.0022,
      8.592,
      'ha',
      'Elongated gray-green lesions spotted on lower leaves.'
    );
  }
}
