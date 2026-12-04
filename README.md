# BHAGYA — NPM / React Farm Companion

A React + Vite JavaScript project. This is **not Flutter** and does not require Flutter or Android Studio.

## Run
1. Install Node.js LTS: https://nodejs.org/
2. Extract this ZIP.
3. Open the `BHAGYA_NPM_App` folder in VS Code.
4. Open Terminal in that folder and run:

```bash
npm install
npm run dev
```

5. Open the localhost URL printed in the terminal (usually http://localhost:5173).

6. Link to open in mobile browser http://172.21.6.227:5173/ (connect the laptop and mobile device to same wifi)

7. A 3D Circuit Simulator for the representation of our hardware working input (BHAGYA - 3D Circuit Simulator.html file)
Production build:
```bash
npm run build
```

## What's included
- First-screen selection from 12 Indian languages: English, Kannada, Hindi, Telugu, Tamil, Malayalam, Marathi, Bengali, Gujarati, Punjabi, Odia and Assamese.
- Farmer-friendly redesigned dashboard and responsive mobile layout.
- Pre-filled, clearly labelled sample readings, sample field zones, diary notes and crop examples so the app does not open with empty screens.
- Soil pH, EC, moisture and temperature sliders, basic screening guidance, saveable readings and local browser storage.
- Fertilizer comparison and reference library (Urea, DAP, MOP, SSP, compost, vermicompost and neem cake).
- Crop examples, irrigation checklist, field manager, field diary and learning centre.
- Persistent contextual BHAGYA chat assistant on every screen, with suggested questions, voice input and read-aloud where supported.
- Bluetooth scan/connect flow for supported Chromium browsers.

## Important limitations
The assistant included here is a **local demo assistant** with rule-based responses, not a connected generative AI service. To use a real AI model, connect a secure backend API; do not put secret API keys in browser code.

The language menu includes 12 Indian languages. The main navigation has translations for English, Kannada and Hindi; other languages are selectable but currently use English fallback for some interface text. A complete professional translation pass is recommended before public release. Browser voice recognition and speech playback depend on device/browser language support.

Bluetooth connection status is demonstrated, but live sensor reading decoding is not implemented. For that, the hardware BLE service UUID, characteristic UUID, data payload format and calibration are required.

Soil readings, crop cards, fields and diary entries are demo examples until replaced by the farmer's own information. The app does not measure NPK, diagnose nutrient deficiencies or calculate fertilizer doses. Confirm fertilizer choice and application rate with a soil test and local agricultural guidance.
