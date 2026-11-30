# Sanjeevani

Sanjeevani is a voice-first healthcare intake prototype built with React 18, Vite 6, Express 5, and Gemini. It helps a person organize patient-reported symptoms, medical history, current medicines, and allergies for a clearer conversation with a qualified healthcare professional.

> Sanjeevani does not diagnose conditions, prescribe medicine, or provide verified clinical triage. Emergency symptoms require immediate help from local emergency services.

## Features

- **Powered by Wispr Flow workflow**: Prominent cursor-based workflow card, focus-aware symptom textarea (`Ready for Wispr Flow dictation` on focus), 2,000-character counter, and an expandable multilingual "How to use Wispr Flow" guide with official links (`https://wisprflow.ai` and setup documentation).
- **Six supported languages**: English (`en-IN`), Telugu (`te-IN`), Hindi (`hi-IN`), Tamil (`ta-IN`), Kannada (`kn-IN`), and Malayalam (`ml-IN`) across UI, emergency detection, Gemini responses, Demo Mode, and browser voice recognition/TTS where supported.
- **Built-in browser microphone option**: Web Speech API voice input available alongside external desktop dictation without interfering with Wispr Flow.
- **Complete patient intake**: Symptoms, duration, severity, medical history, current medicines, allergies, and additional details passed cleanly to backend context and the doctor handoff summary.
- **Safer emergency detection**: Clause-aware multilingual keyword detection with negation filtering in both browser and API, keeping India `112` / local emergency guidance immediate and visible.
- **Doctor consultation summary**: Separately labelled patient-reported details and AI-generated general health information with Copy Summary, Print / Save PDF, and Start New Consultation controls.
- **Graceful Demo Mode & API protection**: Localized Demo Mode when Gemini is not configured or temporarily unavailable, request schema/size validation, IP-based rate limiting (`SANJEEVANI_RATE_LIMIT_MAX`, default 60 req/min), and zero symptom logging.

## Run locally

Requires **Node.js 22 or later** (`@google/genai` declares `node >= 22.0.0`).

```powershell
npm install
npm run server
```

In a second terminal:

```powershell
npm run dev
```

Open `http://localhost:5173`. The Vite server proxies `/api` requests to `http://localhost:5000`.

## Gemini configuration

Copy `.env.example` to `.env`, then set a real key locally:

```text
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

Never commit `.env`. It is ignored by Git and excluded from Docker build context. If the key is missing or is a placeholder, the app runs in Demo Mode.
Gemini uses the stable `gemini-3.5-flash-lite` model with one fallback to the stable `gemini-3.1-flash-lite` model. A rate limit, invalid key, timeout, empty response, or temporary provider failure returns a clearly labeled Demo Mode response; the server does not expose provider details or secrets to the browser. The backend accepts browser origins on localhost for development. Configure `SANJEEVANI_ALLOWED_ORIGINS` as a comma-separated allowlist when hosting the frontend separately.

## Docker Compose

Docker Compose works without a `.env` file or Gemini API key (using Node.js 22 in `Dockerfile`). In that case, symptom analysis uses the existing Demo Mode. To enable Gemini, optionally set `GEMINI_API_KEY` in your local environment or `.env`; keep real keys local and do not commit them.

```powershell
docker compose up --build
```

Open `http://localhost:5173`. The frontend and Express API run as separate services, and the frontend waits until the backend health check succeeds. Source changes are included by rebuilding the image. Stop with:

```powershell
docker compose down
```

## Testing

```powershell
npm run build
npm run test:backend
```

The backend tests start an isolated in-process server, verify JSON error responses, request/context validation, rate-limit compatibility, safe Gemini fallback behavior, and test positive and negative emergency phrase detection in all six languages. With a configured key, language tests attempt live Gemini and accept the explicit localized Demo Mode fallback if the provider is unavailable. Use `npm run test:backend:demo` to test without an API key, or `npm run test:backend:invalid-key` to verify invalid-key fallback.

## Voice and dictation

- **Wispr Flow (external desktop dictation)**: Wispr Flow inserts transcribed text directly into whichever input field currently holds cursor focus. Sanjeevani highlights focus readiness when you click inside the symptoms textarea, without claiming to detect whether the desktop application is running. Wispr Flow manages its own transcription-language settings, while Sanjeevani's language selector controls the app UI and response language.
- **Browser microphone**: Browser speech recognition (`SpeechRecognition`) and speech synthesis (`speechSynthesis`) depend on browser, OS, and installed voice support.

## Submission checklist

- Keep real API keys only in the local `.env`
- Confirm the UI, Wispr Flow cursor workflow, copy, print/PDF, all six language options, new intake fields, and emergency warning flows
- Demonstrate Gemini and Demo Mode honestly
- Do not describe Sanjeevani as diagnosis or medical triage
- Run `npm run build` and `npm run test:backend` before submission
