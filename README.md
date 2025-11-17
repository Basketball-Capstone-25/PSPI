# Basketball Game Strategy — PSPI v0.1 (Architectural Release)

This repository contains the **UI-focused, evolutionary prototype** for the Architectural Release PSPI of the Basketball Game Strategy Analysis capstone. It implements the architecturally significant use-case **“Generate Baseline Matchup Plan”** plus supporting views using hard-coded data and a transparent baseline scoring rule in the front-end.

## What’s included

- **Home** (`/`): overview and navigation between functional areas.
- **Data Explorer** (`/data-explorer`): browse mock team/season offense PPP by play-type.
- **Matchup Console (Baseline)** (`/matchup`): compute a Top-K ranked list of play-types for a chosen matchup using the baseline ranking function.
- **Context Simulator** (`/context`): UI-only preview of how game context (score, period, time) will drive ML recommendations in later releases.
- **Glossary** (`/glossary`): short definitions for key metrics (PPP, baseline score, Top-K, rationale line).

## Architecture / domain hook

- The core domain logic for this increment lives in `app/utils.js` as `baselineRank(...)`, which:
  - reads mock season splits from `TEAM_SEASON`,
  - computes a baseline predicted PPP using `0.7 * Our_PPP + 0.3 * (1 - Opp_PPP_allowed)`, and
  - returns a ranked Top-K list with fields `playType`, `PPP_off`, `PPP_def`, `PPP_pred`, and `PPP_gap`.
- The **Matchup Console** UI calls `baselineRank` directly. In later releases this will be replaced by a dedicated service/API, but the call site and data shape will remain the same. This keeps the PSPI consistent with the layered architecture and interaction model from Visual Paradigm.

## Tech

- Next.js (App Router), React 18  
- No styling frameworks; basic CSS in `app/globals.css`.

## Run locally

```bash
npm install
npm run dev
# then open http://localhost:3000
