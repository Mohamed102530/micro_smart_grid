# Micro Smart Grid — Frontend

## Setup
```bash
cd frontend
npm install
npm start
```

The app runs on http://localhost:3000 and connects to the Django backend at the URL in `.env`.

## Structure
- `src/components/` — Reusable UI components (StatCard, Charts, Alerts, Table)
- `src/pages/` — Full pages (Dashboard)
- `src/services/` — API integration with Django backend
- `src/hooks/` — Custom React hooks (useAlerts)
- `src/assets/` — Global styles and images

If the backend is unavailable, the dashboard falls back to mock data automatically.
