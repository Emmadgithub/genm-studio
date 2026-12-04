# GENM Studio

An independent, mobile-first learning companion for the **NVIDIA Certified Associate – Generative AI Multimodal (NCA-GENM)** certification.

## Current features
- 14 short, original interactive lessons across seven topic domains
- 63 original multiple-choice practice questions with teaching explanations
- 10-question practice, full question-bank practice, and weighted 50-question / 60-minute mock exam
- Visual diagrams, a 28-day study plan, completion tracking and per-domain performance charts
- Progress saved to this browser with JSON backup/restore
- Responsive layout and installable PWA on compatible browsers, including iPhone Add to Home Screen
- Offline cache after the site is opened while connected

## GitHub Pages deployment
1. In repository Settings → Pages, select **Deploy from a branch**.
2. Choose **main** and **/(root)**, then Save.
3. Open https://emmadgithub.github.io/genm-studio/ after GitHub shows the published site.

No build step or dependencies are required: files are static HTML, CSS and vanilla JavaScript. The app does not transmit learning progress to a server.

## Development
Open index.html in a local static server (for example `python3 -m http.server 8000`). The PWA service worker only registers on HTTPS. Study data lives in `data.js`, and UI logic in `app.js`.

## Disclaimer
**Unofficial and not affiliated with or endorsed by NVIDIA.** Lessons and questions are original study materials, not actual examination items, and coverage or weighting may change. Verify details at https://www.nvidia.com/en-us/learn/certification/generative-ai-multimodal-associate/ . NVIDIA and its product names are trademarks of NVIDIA Corporation.
