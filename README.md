# AgriGuard AI

Early Plant Disease Diagnosis, Instant Farm-Entry Geofence Alerts, and Location-Based Local Language Guidance.

## Features
- **Instant Farm-Entry Alerts**: Monitors farmer GPS entry into registered farm boundaries and immediately notifies them of active early-stage plant diseases.
- **Location-Based Local Languages**: Auto-detects the farmer's regional language from GPS coordinates (**Yoruba**, **Hausa**, **Igbo**, **Nigerian Pidgin**, **English**) and delivers disease explanations, cure steps, and prevention plans with **Voice Read-Aloud**.
- **AI Leaf Scanner**: Supports arbitrary leaf photo classification via **Gemini Vision (`gemini-2.5-flash`)** when `GEMINI_API_KEY` is configured, with a built-in offline plant pathology fallback.

## Running Locally
```bash
npm install
cp .env.example .env   # Add your GEMINI_API_KEY for live Vision classification
npm run dev
```
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:4000`
