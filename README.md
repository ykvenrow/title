# THE MISSING YEAR — Claim Stress Lab

A static-first scientific investigation prototype for ATLAS Hackathon 2026 (SC5).

## What it does
- Interactive NASA GISTEMP 2007–2012 omission experiment
- Deterministic OLS slope calculations using original calendar-year coordinates
- Single-year omission audit, break-point analysis, omission cloud and adversary search
- Rule-based claim interpretation and a deterministic case-file/report workflow
- Bundled NASA GISTEMP and NOAA global CO2 extracts for offline use

## Run locally
Requires Node.js 20+.

```bash
npm install
npm run dev
```

Static fallback (no Vite install required):

```bash
npm run build:static
python -m http.server 4173 --directory dist
```

## Verify
```bash
npm run check
npm run test:offline
npm test
```

## Deploy
Vercel can deploy the Vite project from the repository root. Build command: `npm run build`; output directory: `dist`.

## Scientific integrity
The opening six-year example uses the 1951–1980 NASA anomaly values documented in the ATLAS preparation brief. The longer bundled NASA series is a dated November 2026 GISTEMP v4 extract and is separately labelled in the app metadata. NOAA values and preliminary status are identified in their metadata. Omission sensitivity is not measurement uncertainty, attribution, or proof of climate change direction.

See [SCIENTIFIC_METHOD.md](SCIENTIFIC_METHOD.md), [VERIFICATION.md](VERIFICATION.md), and [AI_DEVELOPMENT_LOG.md](AI_DEVELOPMENT_LOG.md).

## Original-work note
This repository contains AI-assisted preparation and implementation scaffolding. Team members must review, understand, adapt, and truthfully document their own contributions and confirm the event's rules for pre-event work before submitting.
