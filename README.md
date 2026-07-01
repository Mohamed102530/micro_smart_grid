<<<<<<< HEAD
# Micro Smart Grid

Full-stack energy monitoring system with ML load forecasting.

## Project Structure

```
micro_smart_grid/
├── backend/          # Django REST API
├── frontend/         # React dashboard (built in Lovable)
├── ml/               # ML training & forecasting
├── data/             # Sample energy data
└── README.md
```

## Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py populate_data   # Load sample data
python manage.py runserver 8000
```

API Endpoints:
- `GET  /api/readings/`         — Historical energy data (supports `?unit_id=UNIT-001`)
- `POST /api/readings/`         — Submit new energy reading
- `GET  /api/predictions/`      — ML load forecast (next 12 hours)
- `POST /api/train/`            — Retrain ML model

## ML Module

```bash
cd ml
pip install -r requirements.txt
python load_forecasting.py       # Train model standalone
```

## Frontend

The React dashboard is deployed via Lovable. To connect it to your local backend, update the API base URL in the frontend code.

## Sample Data

`data/energy_data.csv` contains 7 days of simulated energy readings across 4 units.
=======
# micro_smart_grid
AI-powered Micro Smart Grid platform forecasting energy consumption across 50 metering units. Built with Django REST API, React dashboard, and ML models (Random Forest, 96.4% accuracy). Features adaptive prediction scaling, scenario simulation, smart alerts, and an AI chatbot for real-time grid insights.
>>>>>>> 9cf3c3268b269ee341371b3056cf3446c4479b27
