# THE MISSING YEAR — Claim Stress Lab

A static-first scientific investigation prototype for ATLAS Hackathon 2026 (SC5).

## Restore the full editable source
The source tree is stored as a compressed, split archive under `project-archive/` so it could be transferred with the connected GitHub file API. After cloning, reconstruct it before installing dependencies:

```bash
git clone https://github.com/ykvenrow/title.git
cd title
bash unpack-source.sh
npm install
npm run dev
```

The script restores the Vite/TypeScript project, tests, methodology, data files and worker at the repository root. It is safe to run again; it restores the committed source snapshot.

## What it does
- Interactive NASA GISTEMP 2007–2012 omission experiment
- Deterministic OLS slope calculations using original calendar-year coordinates
- Single-year omission audit, break-point analysis, omission cloud and adversary search
- Rule-based claim interpretation and deterministic case-file/report workflow
- Bundled NASA GISTEMP and NOAA global CO₂ extracts for offline use

## Verify and build
Requires Node.js 20+.

```bash
npm run check
npm run test:offline
npm test
npm run build
```

If you only need to serve a previously generated static build, use `python -m http.server 4173 --directory dist`.

## Vercel
A Vercel preview deployment was created from this repository's committed archive parts. Its build reconstructs the source, installs dependencies, runs TypeScript checks and builds the Vite output. The project is currently deployed manually; Vercel's GitHub App does not yet have access to this repository, so Git push auto-deploys are not connected.

## Scientific integrity
The opening six-year example uses the 1951–1980 NASA anomaly values documented in the ATLAS preparation brief. The longer bundled NASA series is a dated November 2026 GISTEMP v4 extract and is separately labelled in the app metadata. NOAA values and preliminary status are identified in their metadata. Omission sensitivity is not measurement uncertainty, attribution, or proof of climate change direction.

See [SCIENTIFIC_METHOD.md](SCIENTIFIC_METHOD.md), [VERIFICATION.md](VERIFICATION.md), and [AI_DEVELOPMENT_LOG.md](AI_DEVELOPMENT_LOG.md).

## Original-work note
This repository contains AI-assisted preparation and implementation scaffolding. Team members must review, understand, adapt, and truthfully document their own contributions and confirm the event's rules for pre-event work before submitting.
