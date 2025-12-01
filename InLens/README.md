# InLens AR Skills Lens

## Recommendation & Open Source Starting Point
- **Hardware platform (open)**: Use the open-source **Project North Star** (Leap Motion) AR headset design as the reference. Its 3D-printable chassis, schematics, and permissive license make it the most complete, hackable starting point compared with closed devices like Meta Ray-Ban or Meta Quest headsets. Pair it with a compact compute module (e.g., Snapdragon XR2 dev board) and camera pair that supports real-time pose tracking.
- **Rationale**: North Star is community-supported and mod-friendly. Commercial lenses such as Meta Ray-Ban, Rokid, and Xreal are not open source and restrict firmware or driver modification.
- **Mass-consumer alternative (non-open)**: For immediate, shippable pilots, use a **consumer-friendly AR glasses stack** like **Xreal Air 2 Pro + Beam Pro** (USB-C/HDMI display-in, head-tracking via Beam) or **Rokid Max 2 + Rokid Station**. These are closed but widely available, comfortable, and work with phone or compute-pack rendering of the InLens overlays.
- **Next-best alternatives**: If North Star build volume or BOM is an issue, consider **Tilt Five** (open-ish SDK, not open hardware) or **OpenAR** DIY headset projects; both are less complete than North Star but allow custom software stacks.

## Solution Overview
InLens delivers a privacy-forward skills visualization lens for conferences, job fairs, and concerts.

### Capabilities
1. **Real-time AR-based skills discovery**: On-device skill overlays, low-latency face or badge detection, and semantic matching against cached skills graph.
2. **Consent-based identity linking**: Verifiable QR/NFC badges and opt-in proximity beacons ensure overlays appear only for consenting participants.
3. **User-controlled skills profile**: Users curate and hide skills, set visibility windows, and revoke consent at any time.
4. **AI/LLM inference + Foundry ontology**: Skills normalized to a shared ontology; embeddings cached for low-latency matching; foundry-compatible schema exported.

### Data Flow
- **Ingestion**: LinkedIn/job-platform exports and verified employer feeds land in the secure profile vault.
- **Normalization**: Skills mapped to ontology, deduped, and ranked by recency/seniority.
- **Edge bundle**: A minimized skill-card manifest (name, headline, 6–10 skills, consent token) is delivered to the lens for on-device rendering.
- **Rendering**: On gaze/scan, the lens matches the detected attendee token to the manifest and displays the skills overlay with confidence scores.

### Pilot Checklist
- 1k–3k person event, NFC/QR badges, and short-range BLE beacons for proximity checks.
- Latency target: <50ms overlay from detection to render; jitter budget 10ms.
- Telemetry: opt-in rate, overlay accuracy, false-positive suppression, user trust score, and revocation latency.

### Governance & Safety
- Explicit consent and opt-out defaults.
- Signed, time-bounded credentials for each event.
- Audit logs for profile access and overlay displays.
- Hard separation between identity vault and rendering edge cache.

### Pilot Request Outline
- Pilot at a 1,000–3,000-person conference with NFC/QR badges.
- Success metrics: opt-in rate, overlay accuracy, latency, and user trust scores.
- Required partners: event organizer for identity proofing, legal for consent flows, AV for venue network.

## Running the static demo
- **Live demo link**: https://humbleapp.io/InLens/ (preferred; busts caches with `?v=1`).
- **Safari-friendly fallback**: https://mindmatch.github.io/humble_website/InLens/ (GitHub Pages mirror; avoids custom-domain caching issues).
- If a stale copy ever appears, reload with `https://humbleapp.io/InLens/?v=1` to force-refresh CSS/JS.
- **Raw HTML (direct)**: https://raw.githubusercontent.com/mindmatch/humble_website/main/InLens/index.html
- Open `index.html` in a modern browser (or host the `InLens` folder with any static server).
- Click **Start auto-scan** to cycle attendees every few seconds, toggle **Require consent** to see obfuscation behavior, and use **Next scan** for manual advance.
- The demo simulates overlay confidence, consent status, and provenance signals (badge + data source attestation).

## Repository
- Source repository: https://github.com/mindmatch/humble_website

### Repository Layout
- `index.html` – Static demo page for the skills lens UI.
- `style.css` – Styling for the demo.
- `app.js` – Mock data + client logic to simulate discovery, consent, and overlay rendering.

