# BhAgya frontend prototype

A React + Vite frontend mockup for a farmer registration and soil/crop guidance dashboard.

## Run locally (Windows CMD)

1. Install **Node.js LTS** from https://nodejs.org/ (npm is included).
2. Extract this ZIP to a folder, for example `C:\BhAgya`.
3. Open **Command Prompt** and move into the extracted folder:
   ```cmd
   cd C:\BhAgya
   ```
4. Install dependencies (first run only):
   ```cmd
   npm install
   ```
5. Start local development server:
   ```cmd
   npm run dev
   ```
6. Open the URL Vite prints, usually `http://localhost:5173`.

To make a production build:
```cmd
npm run build
npm run preview
```

## Prototype features
- Overview dashboard and sample farmer profile
- Farmer / agricultural worker registration form
- Demo unique farmer key generation
- Registry table and search
- Land area, soil, crop history, irrigation, gender, age, location fields
- Local file picker UI for soil report and land photos (no upload/server)
- Mock soil test output and crop planning examples
- Weather/satellite integration preview and source architecture suggestions
- Responsive layout

## Demo account shown
- Name: Ramesh Gowda
- Key: BHG-KA-24018
- Area: Heggadadevankote, Mysuru
- Land: 2.4 acres
- Soil: Red loamy

Use this sample only for presentation. All soil values, crop suggestions, field map, humidity and satellite visuals are **illustrative mock data**, not live measurements or agronomic guarantees.

## Important prototype limitations
- Frontend-only; no database, real login, secure identity verification, or permanent storage.
- Records reset on page refresh.
- Generated keys are demonstration identifiers, not authentication credentials. Production should add a backend, OTP/password authentication, authorization, encryption, consent and data retention controls.
- No live IMD/ISRO satellite/weather API calls are included. API access, licensing, authentication, coverage and terms must be checked before integration. Do not claim imagery or forecasts are live.
- Crop recommendations must be validated against district-specific agronomy, actual lab results, forecast data and local extension advice.
