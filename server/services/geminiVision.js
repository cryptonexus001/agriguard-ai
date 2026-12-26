import fs from 'node:fs';
import { LANGUAGES } from '../data/diseases.js';

const GEMINI_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';

export async function diagnoseWithGeminiVision({
  imagePath,
  mimeType = 'image/jpeg',
  crop = 'Unknown crop',
  symptoms = '',
  langCode = 'en',
}) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !imagePath || !fs.existsSync(imagePath)) {
    return null;
  }

  const langMeta = LANGUAGES.find((l) => l.code === langCode) || LANGUAGES[0];
  const imageBase64 = fs.readFileSync(imagePath).toString('base64');

  const prompt = `You are an expert agricultural plant pathologist helping smallholder farmers detect plant diseases early.
Analyze the attached plant leaf/crop image carefully.
Farmer-provided context:
- Crop hint: ${crop}
- Observed symptoms: ${symptoms || 'None provided'}
- Target response language: ${langMeta.name} (${langMeta.nativeName})

Respond ONLY with valid JSON (no markdown fences) matching this exact schema:
{
  "diseaseId": "short_snake_case_id_or_healthy",
  "crop": "Identified crop name",
  "scientificName": "Pathogen or plant scientific name",
  "pathogenType": "Fungal | Viral | Bacterial | Pest | Nutrient Deficiency | Healthy",
  "severity": "Early Stage | Moderate | Severe | Healthy",
  "confidence": 0.92,
  "diseaseName": "Clear disease name in ${langMeta.name}",
  "urgencyBanner": "1-sentence urgent alert for the farmer in ${langMeta.name}",
  "explanation": "2-3 sentence plain-language explanation of what this disease is and how it spreads, written in ${langMeta.name}",
  "cureSteps": [
    "Actionable immediate cure step 1 in ${langMeta.name}",
    "Actionable immediate cure step 2 in ${langMeta.name}",
    "Actionable immediate cure step 3 in ${langMeta.name}"
  ],
  "preventionSteps": [
    "Actionable prevention step 1 in ${langMeta.name}",
    "Actionable prevention step 2 in ${langMeta.name}",
    "Actionable prevention step 3 in ${langMeta.name}"
  ]
}`;

  const response = await fetch(GEMINI_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inline_data: {
                mime_type: mimeType,
                data: imageBase64,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini Vision API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error('Gemini Vision returned empty content');
  }

  const parsed = JSON.parse(rawText);
  return {
    diseaseId: parsed.diseaseId || 'custom_ai_diagnosis',
    crop: parsed.crop || crop,
    scientificName: parsed.scientificName || 'AI Visual Analysis',
    pathogenType: parsed.pathogenType || 'AI Diagnosed',
    severity: parsed.severity || 'Early Stage',
    confidence: typeof parsed.confidence === 'number' ? parsed.confidence : 0.9,
    language: langMeta,
    diseaseName: parsed.diseaseName,
    urgencyBanner: parsed.urgencyBanner,
    explanation: parsed.explanation,
    cureSteps: Array.isArray(parsed.cureSteps) ? parsed.cureSteps : [],
    preventionSteps: Array.isArray(parsed.preventionSteps) ? parsed.preventionSteps : [],
  };
}
