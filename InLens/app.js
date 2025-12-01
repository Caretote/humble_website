const profiles = [
  {
    name: 'Avery Patel',
    role: 'XR Engineer · Venture-backed startup',
    consent: true,
    skills: [
      { name: 'AR pipeline optimization', confidence: 0.92 },
      { name: 'Computer vision (OpenCV)', confidence: 0.89 },
      { name: 'GPU profiling', confidence: 0.86 },
      { name: 'LLM prompt engineering', confidence: 0.81 },
      { name: 'Foundry skills ontology mapping', confidence: 0.78 },
    ],
    note: 'Matched via NFC badge · Signed credential expiring in 6h',
    sources: 'LinkedIn export · Employer attestation',
    anchor: 'NFC badge + signed token'
  },
  {
    name: 'Skyler Chen',
    role: 'ML Infra · Global SI',
    consent: false,
    skills: [
      { name: 'Knowledge graphs', confidence: 0.87 },
      { name: 'Embeddings ops', confidence: 0.84 },
      { name: 'Streaming feature stores', confidence: 0.8 },
      { name: 'Edge privacy constraints', confidence: 0.76 },
      { name: 'Observability (OpenTelemetry)', confidence: 0.73 },
    ],
    note: 'Consent revoked · Showing obfuscated badge only',
    sources: 'LinkedIn export only',
    anchor: 'QR badge (consent revoked)'
  },
  {
    name: 'Riley Morgan',
    role: 'Event Ops · Live Nation partner',
    consent: true,
    skills: [
      { name: 'Large venue logistics', confidence: 0.9 },
      { name: 'Safety coordination', confidence: 0.85 },
      { name: 'Vendor orchestration', confidence: 0.82 },
      { name: 'Low-latency mesh comms', confidence: 0.78 },
      { name: 'Crew credentialing', confidence: 0.74 },
    ],
    note: 'Festival pilot candidate · Verified by organizer',
    sources: 'Organizer verified roster · Safety credential',
    anchor: 'NFC badge + BLE proximity'
  }
];

const skillsList = document.getElementById('skills-list');
const focusName = document.getElementById('focus-name');
const focusRole = document.getElementById('focus-role');
const consentStatus = document.getElementById('consent-status');
const overlayFootnote = document.getElementById('overlay-footnote');
const overlayConfidence = document.getElementById('overlay-confidence');
const overlaySource = document.getElementById('overlay-source');
const overlayAnchor = document.getElementById('overlay-anchor');
const consentToggle = document.getElementById('consent-toggle');
const demoStart = document.getElementById('demo-start');
const demoNext = document.getElementById('demo-next');
const pilotRequest = document.getElementById('pilot-request');
const pilotModal = document.getElementById('pilot-modal');
const modalClose = document.getElementById('modal-close');
const pilotConfirm = document.getElementById('pilot-confirm');
const demoStatus = document.getElementById('demo-status');
const scanPulse = document.getElementById('scan-pulse');

let index = 0;
let demoInterval = null;

function renderProfile(profile) {
  focusName.textContent = profile.name;
  focusRole.textContent = profile.role;

  const requiresConsent = consentToggle.checked;
  const allowed = !requiresConsent || profile.consent;

  consentStatus.textContent = `Consent: ${profile.consent ? 'Yes' : 'No'}`;
  consentStatus.classList.toggle('tag', true);
  consentStatus.classList.toggle('tag--warning', !profile.consent);

  const avgConfidence = Math.round(
    (profile.skills.reduce((sum, skill) => sum + skill.confidence, 0) / profile.skills.length) * 100
  );
  overlayConfidence.textContent = `Overlay confidence: ${avgConfidence}%`;
  overlaySource.textContent = `Sources: ${profile.sources}`;
  overlayAnchor.textContent = `Trust anchor: ${profile.anchor}`;

  skillsList.innerHTML = '';
  if (allowed) {
    profile.skills.forEach(skill => {
      const item = document.createElement('li');
      const title = document.createElement('h5');
      const confidence = document.createElement('p');
      title.textContent = skill.name;
      confidence.textContent = `Confidence ${Math.round(skill.confidence * 100)}%`;
      item.appendChild(title);
      item.appendChild(confidence);
      skillsList.appendChild(item);
    });
    overlayFootnote.textContent = profile.note;
  } else {
    const msg = document.createElement('li');
    msg.innerHTML = '<h5>Obfuscated</h5><p>Consent required before rendering skills.</p>';
    skillsList.appendChild(msg);
    overlayFootnote.textContent = 'No overlay rendered because consent toggle is enforced.';
  }
}

function advanceProfile() {
  index = (index + 1) % profiles.length;
  renderProfile(profiles[index]);
}

function setDemoState(active) {
  if (active) {
    demoStatus.textContent = 'Auto-scan cycling through attendees…';
    scanPulse.classList.add('pulse--active');
    demoStart.textContent = 'Pause auto-scan';
  } else {
    demoStatus.textContent = 'Auto-scan paused. Use Next scan or restart.';
    scanPulse.classList.remove('pulse--active');
    demoStart.textContent = 'Start auto-scan';
  }
}

function toggleDemo() {
  if (demoInterval) {
    clearInterval(demoInterval);
    demoInterval = null;
    setDemoState(false);
  } else {
    setDemoState(true);
    advanceProfile();
    demoInterval = setInterval(advanceProfile, 3500);
  }
}

consentToggle.addEventListener('change', () => renderProfile(profiles[index]));
demoStart.addEventListener('click', toggleDemo);
demoNext.addEventListener('click', () => {
  if (!demoInterval) {
    setDemoState(false);
  }
  advanceProfile();
});

pilotRequest.addEventListener('click', () => pilotModal.setAttribute('aria-hidden', 'false'));
modalClose.addEventListener('click', () => pilotModal.setAttribute('aria-hidden', 'true'));
pilotConfirm.addEventListener('click', () => {
  pilotConfirm.textContent = 'We will reach out with pilot details.';
  pilotConfirm.disabled = true;
});

renderProfile(profiles[index]);
setDemoState(false);
