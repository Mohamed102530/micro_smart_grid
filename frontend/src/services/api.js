// frontend/src/services/api.js

const API_BASE = 'http://localhost:8000/api';

// 1. جيب القراءات ✅
export async function getReadings(unitId) {
  const res = await fetch(`${API_BASE}/readings/?unit_id=${unitId}`);
  if (!res.ok) throw new Error('Failed to fetch readings');
  return res.json();
}

// 2. جيب التوقعات — ده فيه البق ❌ → ✅
export async function getPrediction(unitId, modelType) {
  // ❌ كان: `/predict-${modelType}/`
  // ✅ الصح:
  const res = await fetch(`${API_BASE}/predict/${modelType}/?unit_id=${unitId}`);
  if (!res.ok) throw new Error('Failed to fetch prediction');
  return res.json();
}

// 3. ابعت قراءة جديدة ✅
export async function postReading(reading) {
  const res = await fetch(`${API_BASE}/readings/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(reading),
  });
  if (!res.ok) throw new Error('Failed to post reading');
  return res.json();
}

// 4. تدريب الموديل ✅
export async function trainModel() {
  const res = await fetch(`${API_BASE}/train/`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to train model');
  return res.json();
}