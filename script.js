/* ════════════════════════════════════════════
   AgroVision AI — script.js  (Refined v2)
   Clean, modular, data-driven
════════════════════════════════════════════ */

'use strict';

/* ════════════════════════════════════════
   CURSOR
════════════════════════════════════════ */
const canvas = document.getElementById("fireflyCanvas");
const ctx = canvas.getContext("2d");

const cursor = document.querySelector(".firefly-cursor");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let mouse = {
  x: window.innerWidth / 2,
  y: window.innerHeight / 2
};

let fireflies = [];

/* Mouse Movement */
document.addEventListener("mousemove", (e) => {

  mouse.x = e.clientX;
  mouse.y = e.clientY;

  cursor.style.left = `${mouse.x}px`;
  cursor.style.top = `${mouse.y}px`;

  createFirefly();
});

/* Create Fireflies */
function createFirefly() {

  fireflies.push({

    x: mouse.x,
    y: mouse.y,

    size: Math.random() * 3 + 1,

    speedX: (Math.random() - 0.5) * 0.8,
    speedY: (Math.random() - 0.5) * 0.8,

    opacity: 1,

    glow: Math.random() * 15 + 10
  });

  /* Limit particles */
  if (fireflies.length > 70) {
    fireflies.shift();
  }
}

/* Animate */
function animateFireflies() {

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < fireflies.length; i++) {

    const f = fireflies[i];

    f.x += f.speedX;
    f.y += f.speedY;

    f.opacity -= 0.012;

    ctx.beginPath();

    ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);

    ctx.fillStyle = `rgba(248,255,154,${f.opacity})`;

    ctx.shadowBlur = f.glow;
    ctx.shadowColor = "rgba(248,255,154,0.8)";

    ctx.fill();

    /* Tiny flicker effect */
    f.glow += Math.sin(Date.now() * 0.01) * 0.2;

    /* Remove faded fireflies */
    if (f.opacity <= 0) {
      fireflies.splice(i, 1);
      i--;
    }
  }

  requestAnimationFrame(animateFireflies);
}

animateFireflies();

/* Resize */
window.addEventListener("resize", () => {

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

/* Hover Grow Effect */
const hoverItems = document.querySelectorAll(
  "button, a, .card"
);

hoverItems.forEach((item) => {

  item.addEventListener("mouseenter", () => {

    cursor.style.transform =
      "translate(-50%, -50%) scale(2)";
  });

  item.addEventListener("mouseleave", () => {

    cursor.style.transform =
      "translate(-50%, -50%) scale(1)";
  });
});

/* ────────────────────────────────────────
   DATA STORE — single source of truth
   All displayed content comes from here
──────────────────────────────────────── */
const DATA = {

  heroTyping: [
    'Early detection. Healthier harvests. A greener world.',
    'AI diagnostics that work in the field, not just the lab.',
    'Detect crop disease before it becomes crop loss.',
    'Sustainable agriculture powered by machine intelligence.'
  ],

  heroStats: [
    { num: '98.4%', label: 'Detection Accuracy' },
    { num: '120+',  label: 'Crop Varieties' },
    { num: '50K+',  label: 'Farmers Served' },
    { num: '< 2s',  label: 'Analysis Time' }
  ],

  about: [
    {
      icon: '🔬',
      title: 'Early Detection',
      text: 'Our vision models identify disease markers up to 14 days before visible symptoms appear, enabling proactive intervention before losses occur.'
    },
    {
      icon: '🌱',
      title: 'Sustainable Farming',
      text: 'Precision diagnosis reduces unnecessary pesticide use by an average of 60%, protecting soil health, waterways, and local ecosystems.'
    },
    {
      icon: '🧠',
      title: 'AI Analysis',
      text: 'Deep convolutional models trained on 2.3 million annotated crop images deliver reliable, species-specific disease identification at scale.'
    },
    {
      icon: '📡',
      title: 'Smart Monitoring',
      text: 'Continuous field monitoring via IoT integration provides real-time trend alerts — keeping you one step ahead of every growing season.'
    }
  ],

  diseases: [
    {
      name: 'Powdery Mildew',
      crop: 'Wheat · Fungal',
      confidence: 94,
      risk: 'high',
      desc: 'White powdery coating on leaf surfaces caused by fungal infection. Spreads rapidly in humid, moderate-temperature conditions.',
      solutions: [
        'Apply sulfur-based fungicide every 7–10 days until resolved',
        'Improve canopy airflow through selective pruning',
        'Remove and destroy infected plant matter immediately',
        'Switch to mildew-resistant cultivars next season'
      ]
    },
    {
      name: 'Leaf Blight',
      crop: 'Rice · Bacterial',
      confidence: 88,
      risk: 'high',
      desc: 'Bacterial blight (Xanthomonas oryzae) beginning at leaf margins, progressing inward with water-soaked lesions.',
      solutions: [
        'Apply copper-based bactericide in early morning hours',
        'Switch from overhead irrigation to drip systems',
        'Balance nitrogen application — avoid excess',
        'Quarantine affected sections of the field promptly'
      ]
    },
    {
      name: 'Early Blight',
      crop: 'Tomato · Fungal',
      confidence: 91,
      risk: 'medium',
      desc: 'Alternaria solani infection showing characteristic concentric ring lesions, typically appearing on older lower leaves first.',
      solutions: [
        'Apply chlorothalonil at first symptom appearance',
        'Mulch around plant bases to reduce soil splash',
        'Maintain 3-year crop rotation schedule',
        'Stake plants to maximize airflow'
      ]
    },
    {
      name: 'Root Rot',
      crop: 'Soybean · Oomycete',
      confidence: 79,
      risk: 'medium',
      desc: 'Phytophthora root and stem rot. Presents as yellowing, wilting, and dark brown stem discoloration at soil level.',
      solutions: [
        'Improve field drainage to prevent waterlogging',
        'Use metalaxyl seed treatment before planting',
        'Select varieties with Rps gene resistance',
        'Reduce soil compaction through careful tillage'
      ]
    },
    {
      name: 'Anthracnose',
      crop: 'Mango · Fungal',
      confidence: 86,
      risk: 'medium',
      desc: 'Colletotrichum gloeosporioides causing dark, sunken lesions on flowers, fruit and foliage. Common in humid tropics.',
      solutions: [
        'Apply copper fungicide sprays every 14 days pre-harvest',
        'Post-harvest hot water treatment at 52°C for 5 minutes',
        'Store fruit in cool, dry conditions after harvest',
        'Collect and remove fallen mummified fruit regularly'
      ]
    },
    {
      name: 'Healthy Crop',
      crop: 'Corn · No Disease',
      confidence: 97,
      risk: 'low',
      desc: 'No pathological markers detected. Uniform chlorophyll distribution and leaf morphology indicate excellent plant health.',
      solutions: [
        'Continue current integrated pest management practices',
        'Monitor weekly during tasseling and silking stages',
        'Maintain soil pH between 6.0–6.8 for optimal nutrient uptake',
        'Document this season\'s practices as future baseline data'
      ]
    }
  ],

  kpis: [
    { label: 'Scans Today',       value: 1284, suffix: '',  delta: '+12.4%', trend: 'up' },
    { label: 'Diseases Detected', value: 347,  suffix: '',  delta: '-8.1%',  trend: 'down' },
    { label: 'Fields Monitored',  value: 5890, suffix: '',  delta: '+23.7%', trend: 'up' },
    { label: 'Avg. Confidence',   value: 93,   suffix: '%', delta: '+1.2%',  trend: 'up' },
    { label: 'Pesticide Saved',   value: 62,   suffix: '%', delta: '+5.3%',  trend: 'up' }
  ],

  trendData: [
    { day: 'Mon', value: 42 },
    { day: 'Tue', value: 67 },
    { day: 'Wed', value: 53 },
    { day: 'Thu', value: 81 },
    { day: 'Fri', value: 74 },
    { day: 'Sat', value: 38 },
    { day: 'Sun', value: 29 }
  ],

  donut: [
    { label: 'Healthy',  value: 68, color: '#22c55e' },
    { label: 'At Risk',  value: 21, color: '#f59e0b' },
    { label: 'Infected', value: 11, color: '#ef4444' }
  ],

  sustainScore: 84,

  crops: [
    { emoji: '🌾', name: 'Wheat',    status: 'healthy',  pct: 92 },
    { emoji: '🌽', name: 'Corn',     status: 'healthy',  pct: 88 },
    { emoji: '🍅', name: 'Tomato',   status: 'warning',  pct: 61 },
    { emoji: '🌱', name: 'Soybean',  status: 'warning',  pct: 54 },
    { emoji: '🍚', name: 'Rice',     status: 'critical', pct: 33 },
    { emoji: '🥭', name: 'Mango',    status: 'healthy',  pct: 79 },
    { emoji: '🥬', name: 'Cabbage',  status: 'healthy',  pct: 95 },
    { emoji: '🫘', name: 'Chickpea', status: 'warning',  pct: 67 }
  ],

  features: [
    {
      icon: '⚡',
      title: 'Real-Time Detection',
      desc: 'Sub-2-second inference using quantized models. Results arrive instantly, even on limited mobile connections in rural areas.',
      tag: '< 2s inference'
    },
    {
      icon: '🧠',
      title: 'AI-Based Analysis',
      desc: 'EfficientNetV2 backbone trained on 2.3M annotated images across 40 disease categories and over 120 crop species worldwide.',
      tag: '40 disease classes'
    },
    {
      icon: '🤝',
      title: 'Farmer-Friendly',
      desc: 'Multilingual support, offline mode, and optional voice guidance designed for low-literacy and low-bandwidth environments.',
      tag: '14 languages'
    },
    {
      icon: '🌿',
      title: 'Sustainability Tracking',
      desc: 'Quantify your environmental progress. Track reduced chemical usage, carbon savings, and biodiversity improvement over time.',
      tag: 'ESG reporting'
    },
    {
      icon: '🌍',
      title: 'Multi-Crop Support',
      desc: 'From staple grains to tropical fruits and market vegetables — AgroVision identifies disease across 120+ varieties globally.',
      tag: '120+ crops'
    },
    {
      icon: '💡',
      title: 'Smart Recommendations',
      desc: 'Context-aware treatment plans that factor in local climate, soil type, crop growth stage, and organic certification status.',
      tag: 'Precision advice'
    }
  ],

  workflow: [
    { emoji: '📸', title: 'Upload Image',             desc: 'Capture the affected leaf or plant part with any smartphone. Supports JPEG, PNG, and HEIC formats.' },
    { emoji: '⚙️', title: 'AI Processing',            desc: 'Our cloud pipeline preprocesses your image — normalizing lighting, removing noise, and isolating the plant region.' },
    { emoji: '🔍', title: 'Disease Detection',         desc: 'The deep learning model identifies disease categories with confidence scores and visual localization.' },
    { emoji: '📋', title: 'Recommendation Generation', desc: 'An expert system cross-references the diagnosis with agronomic databases to create actionable treatment plans.' },
    { emoji: '🚜', title: 'Farmer Action',             desc: 'Receive prioritized steps via app notification, SMS, or voice call. Log outcomes to improve future predictions.' }
  ],

  testimonials: [
    {
      text: 'AgroVision caught a fungal outbreak two weeks before I could see it. I saved nearly 40% of a crop that would have been a complete loss.',
      name: 'Ramesh Patel', role: 'Wheat Farmer, Gujarat', emoji: '👨‍🌾', stars: 5
    },
    {
      text: 'As an extension officer, I recommend AgroVision to every farmer in my district. The accuracy and the practical recommendations are outstanding.',
      name: 'Dr. Ayesha Okonjo', role: 'Extension Officer, Nigeria', emoji: '👩‍🔬', stars: 5
    },
    {
      text: 'We integrated AgroVision into our cooperative workflow. Pesticide costs dropped 58% in the first season. The ROI speaks for itself.',
      name: 'Carlos Mendoza', role: 'Farm Cooperative Lead, Mexico', emoji: '👨‍💼', stars: 5
    },
    {
      text: 'Running an organic certified operation, I need precise diagnosis before any intervention. AgroVision\'s organic-compatible guidance is invaluable.',
      name: 'Priya Nair', role: 'Organic Farmer, Kerala', emoji: '👩‍🌾', stars: 5
    }
  ],

  impact: [
    { num: '50,000+', label: 'Farmers Empowered' },
    { num: '2.1M',    label: 'Scans Performed' },
    { num: '₹480Cr',  label: 'Crop Loss Prevented' },
    { num: '62%',     label: 'Pesticide Reduction' },
    { num: '18',      label: 'Countries Active' }
  ],

  faqs: [
    {
      q: 'How accurate is AgroVision AI\'s disease detection?',
      a: 'AgroVision achieves 98.4% top-1 accuracy across our full test suite of 40 disease categories. In controlled field trials alongside extension officers, diagnosis precision matched specialist agronomists 94% of the time.'
    },
    {
      q: 'Does the system work offline in remote areas?',
      a: 'Yes. We provide a compressed on-device model (under 18 MB) that runs inference without internet access. Connectivity is only required for syncing scan history, updating recommendations, and accessing the real-time dashboard.'
    },
    {
      q: 'How many crops and diseases are supported?',
      a: 'We currently support 120+ crop species and 40 disease categories including bacterial, fungal, viral, and nutrient-deficiency conditions. The model is retrained quarterly as new annotated data arrives from partner research stations.'
    },
    {
      q: 'Is my farm data private and secure?',
      a: 'Absolutely. All images are encrypted in transit and at rest. Location data is anonymized before analysis. We comply with GDPR and India\'s DPDPA. You own your data — it is never sold or shared with third parties.'
    },
    {
      q: 'How does AgroVision support sustainability goals?',
      a: 'By enabling precision intervention, farmers apply fungicides and pesticides only where truly needed — reducing total chemical usage by 62% on average. Our sustainability reports are compatible with ESG frameworks and include estimated emissions avoided per season.'
    },
    {
      q: 'Can AgroVision integrate with existing farm management software?',
      a: 'Yes. We provide REST APIs and webhooks for popular FMS platforms. We also support data export in CSV, JSON, and AgroJSON formats. Enterprise tier includes dedicated integration support and custom connector development.'
    }
  ],

  contactInfo: [
    { icon: '📧', label: 'Email',     val: 'hello@agrovision.ai' },
    { icon: '🌐', label: 'Website',   val: 'www.agrovision.ai' },
    { icon: '📍', label: 'HQ',        val: 'Bengaluru, India · Nairobi, Kenya' },
    { icon: '💬', label: 'Helpline',  val: '+91-1800-AGRO-AI (Toll Free)' }
  ],

  footerLinks: [
    { title: 'Product',   links: ['Disease Detection', 'Analytics Dashboard', 'Smart Recommendations', 'API Access', 'Mobile App'] },
    { title: 'Resources', links: ['Documentation', 'Research Papers', 'Case Studies', 'Blog', 'Sustainability Report'] },
    { title: 'Company',   links: ['About Us', 'Careers', 'Press Kit', 'Privacy Policy', 'Terms of Service'] }
  ],

  socials: [
    { icon: '𝕏', title: 'Twitter/X' },
    { icon: 'in', title: 'LinkedIn' },
    { icon: '▶', title: 'YouTube' },
    { icon: '⭕', title: 'GitHub' }
  ]
};

/* ════════════════════════════════════════
   UTILITIES
════════════════════════════════════════ */

/** Query shorthand */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/** Animate a numeric counter from 0 to target */
function animateCounter(el, target, suffix = '', duration = 1600) {
  const steps = 60;
  let step = 0;
  const timer = setInterval(() => {
    step++;
    const val = Math.min(Math.round((target / steps) * step), target);
    el.textContent = val.toLocaleString() + suffix;
    if (step >= steps) clearInterval(timer);
  }, duration / steps);
}

/** DOM element creator */
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === 'class') node.className = v;
    else if (k === 'style') node.style.cssText = v;
    else if (k.startsWith('data-')) node.setAttribute(k, v);
    else node[k] = v;
  });
  children.flat().forEach(c => {
    if (typeof c === 'string') node.insertAdjacentHTML('beforeend', c);
    else if (c) node.appendChild(c);
  });
  return node;
}

/* ════════════════════════════════════════
   LOADER
════════════════════════════════════════ */
(function initLoader() {
  const fill     = $('#loaderFill');
  const status   = $('#loaderStatus');
  const messages = ['Initializing…', 'Loading vision models…', 'Calibrating…', 'Ready.'];
  let pct = 0;

  const tick = setInterval(() => {
    pct = Math.min(pct + Math.random() * 16 + 5, 100);
    fill.style.width = pct + '%';

    const msgIdx = Math.min(Math.floor((pct / 100) * messages.length), messages.length - 1);
    status.textContent = messages[msgIdx];

    if (pct >= 100) {
      clearInterval(tick);
      setTimeout(() => document.getElementById('loader').classList.add('out'), 350);
    }
  }, 70);
})();

/* ════════════════════════════════════════
   HERO CANVAS — minimal particle field
   Only 30 particles (reduced by ~60%)
════════════════════════════════════════ */
(function initCanvas() {
  const canvas = $('#heroCanvas');
  const ctx = canvas.getContext('2d');
  let W, H, pts;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    pts = Array.from({ length: 30 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.5 + 0.5,
      a: Math.random() * 0.3 + 0.08
    }));
  }
  resize();
  window.addEventListener('resize', resize);

  (function draw() {
    ctx.clearRect(0, 0, W, H);

    /* Very faint grid */
    ctx.strokeStyle = 'rgba(34,197,94,0.025)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 100) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y <= H; y += 100) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    /* Connection lines — only for nearby pairs */
    for (let i = 0; i < pts.length - 1; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 160) {
          ctx.strokeStyle = `rgba(34,197,94,${0.07 * (1 - dist / 160)})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
    }

    /* Dots */
    pts.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(34,197,94,${p.a})`;
      ctx.fill();
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });

    requestAnimationFrame(draw);
  })();
})();

/* ════════════════════════════════════════
   NAVBAR
════════════════════════════════════════ */
(function initNav() {
  const nav     = $('#navbar');
  const ham     = $('#hamburger');
  const drawer  = $('#navDrawer');
  const overlay = $('#drawerOverlay');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  function openDrawer() {
    ham.classList.add('open');
    drawer.classList.add('open');
    overlay.classList.add('visible');
  }
  function closeDrawer() {
    ham.classList.remove('open');
    drawer.classList.remove('open');
    overlay.classList.remove('visible');
  }

  ham.addEventListener('click', () => drawer.classList.contains('open') ? closeDrawer() : openDrawer());
  overlay.addEventListener('click', closeDrawer);
  $$('#navDrawer a').forEach(a => a.addEventListener('click', closeDrawer));

  /* Smooth scroll for all anchor links */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
})();

/* ════════════════════════════════════════
   HERO STATS
════════════════════════════════════════ */
function renderHeroStats() {
  const container = $('#heroStats');
  container.innerHTML = DATA.heroStats.map(s =>
    `<div class="h-stat">
      <span class="h-stat-num">${s.num}</span>
      <span class="h-stat-label">${s.label}</span>
    </div>`
  ).join('');
}
renderHeroStats();

/* ════════════════════════════════════════
   TYPING EFFECT
════════════════════════════════════════ */
(function initTyping() {
  const el = $('#heroTyping');
  const phrases = DATA.heroTyping;
  let pi = 0, ci = 0, deleting = false, paused = false;

  function tick() {
    if (paused) return;
    const phrase = phrases[pi];
    if (!deleting) {
      ci++;
      el.innerHTML = phrase.slice(0, ci) + '<span class="t-cursor"></span>';
      if (ci === phrase.length) { paused = true; setTimeout(() => { deleting = true; paused = false; tick(); }, 2600); return; }
    } else {
      ci--;
      el.innerHTML = phrase.slice(0, ci) + '<span class="t-cursor"></span>';
      if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(tick, 350); return; }
    }
    setTimeout(tick, deleting ? 20 : 38);
  }
  setTimeout(tick, 1400);
})();

/* ════════════════════════════════════════
   ABOUT CARDS
════════════════════════════════════════ */
function renderAbout() {
  const container = $('#aboutCards');
  container.innerHTML = DATA.about.map((c, i) =>
    `<div class="about-card reveal-up" style="--delay:${0.1 + i * 0.08}s">
      <div class="card-ico">${c.icon}</div>
      <h3>${c.title}</h3>
      <p>${c.text}</p>
    </div>`
  ).join('');
}
renderAbout();

/* ════════════════════════════════════════
   DETECTION DEMO
════════════════════════════════════════ */
(function initDetection() {
  const dropZone  = $('#dropZone');
  const fileInput = $('#fileInput');
  const preview   = $('#imgPreview');
  const previewImg = $('#previewImg');
  const scanFrame = $('#scanFrame');
  const reBtn     = $('#reanalyzeBtn');
  const panel     = $('#resultsPanel');
  const empty     = $('#resultsEmpty');
  const content   = $('#resultsContent');

  /* Drag events */
  dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('over'); });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('over'));
  dropZone.addEventListener('drop', e => {
    e.preventDefault(); dropZone.classList.remove('over');
    const f = e.dataTransfer.files[0];
    if (f && f.type.startsWith('image/')) handleFile(f);
  });

  fileInput.addEventListener('change', e => { if (e.target.files[0]) handleFile(e.target.files[0]); });

  function handleFile(file) {
    const reader = new FileReader();
    reader.onload = ev => {
      previewImg.src = ev.target.result;
      dropZone.style.display   = 'none';
      preview.style.display    = 'block';
      reBtn.style.display      = 'none';
      scanFrame.classList.remove('done');
      runDetection();
    };
    reader.readAsDataURL(file);
  }

  /* Expose runDetection globally for the "Analyze Again" button */
  window.runDetection = function() {
    scanFrame.classList.remove('done');
    reBtn.style.display  = 'none';
    empty.style.display  = 'none';
    content.style.display = 'block';
    panel.style.alignItems = 'flex-start';
    panel.style.justifyContent = 'flex-start';
    showProcessing();
  };

  function showProcessing() {
    const steps = [
      'Preprocessing image',
      'Segmenting plant region',
      'Running neural inference',
      'Scoring disease markers',
      'Generating recommendations'
    ];

    content.innerHTML = `
      <div class="ai-proc">
        <div class="proc-spinner"></div>
        <div class="proc-label">Analyzing crop image…</div>
        <div class="proc-steps">
          ${steps.map((s, i) => `
            <div class="proc-step" id="ps${i}">
              <span class="step-dot"></span>${s}
            </div>`).join('')}
        </div>
      </div>`;

    let i = 0;
    const timer = setInterval(() => {
      if (i > 0) { const prev = $(`#ps${i - 1}`); if (prev) { prev.classList.remove('active'); prev.classList.add('done'); } }
      const cur = $(`#ps${i}`); if (cur) cur.classList.add('active');
      i++;
      if (i >= steps.length) {
        clearInterval(timer);
        setTimeout(() => {
          const last = $(`#ps${steps.length - 1}`); if (last) { last.classList.remove('active'); last.classList.add('done'); }
          scanFrame.classList.add('done');
          showResult();
        }, 700);
      }
    }, 640);
  }

  function showResult() {
    const d = DATA.diseases[Math.floor(Math.random() * DATA.diseases.length)];
    reBtn.style.display = 'inline-flex';

    const barColor = d.risk === 'high' ? '#ef4444' : d.risk === 'medium' ? '#f59e0b' : '#22c55e';

    content.innerHTML = `
      <div class="pred-result">
        <div class="risk-pill risk-${d.risk}">
          ${d.risk === 'high' ? '⚠ High Risk' : d.risk === 'medium' ? '◈ Medium Risk' : '✓ Low Risk'}
        </div>
        <div class="pred-disease">${d.name}</div>
        <div class="pred-crop">${d.crop}</div>
        <div class="pred-desc">${d.desc}</div>

        <div class="conf-row">
          <span>Confidence Score</span>
          <span id="confNum">0%</span>
        </div>
        <div class="conf-track">
          <div class="conf-fill" id="confFill" style="background:${barColor}"></div>
        </div>

        <div class="rec-title">Recommended Actions</div>
        ${d.solutions.map(s => `
          <div class="rec-item"><span class="rec-dot"></span>${s}</div>`).join('')}
      </div>`;

    /* Animate confidence bar */
    requestAnimationFrame(() => {
      const fill = $('#confFill');
      const num  = $('#confNum');
      if (fill) fill.style.width = d.confidence + '%';
      let cur = 0;
      const ct = setInterval(() => {
        cur = Math.min(cur + Math.ceil(d.confidence / 28), d.confidence);
        if (num) num.textContent = cur + '%';
        if (cur >= d.confidence) clearInterval(ct);
      }, 40);
    });
  }
})();

/* ════════════════════════════════════════
   KPI CARDS
════════════════════════════════════════ */
function renderKPIs() {
  const grid = $('#kpiGrid');
  grid.innerHTML = DATA.kpis.map((k, i) =>
    `<div class="kpi-card reveal-up" style="--delay:${i * 0.07}s">
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-value" data-target="${k.value}" data-suffix="${k.suffix}">0${k.suffix}</div>
      <div class="kpi-delta ${k.trend}">${k.delta} vs last week</div>
    </div>`
  ).join('');
}
renderKPIs();

/* ════════════════════════════════════════
   TREND BAR CHART
════════════════════════════════════════ */
function renderTrendChart() {
  const chart = $('#trendChart');
  const max = Math.max(...DATA.trendData.map(d => d.value));
  chart.innerHTML = DATA.trendData.map(d =>
    `<div class="bar-col">
      <div class="bar-fill" style="height:0%" data-h="${(d.value / max * 100).toFixed(1)}%" title="${d.day}: ${d.value}"></div>
      <span class="bar-lbl">${d.day}</span>
    </div>`
  ).join('');
}
renderTrendChart();

/* ════════════════════════════════════════
   DONUT CHART (Canvas)
════════════════════════════════════════ */
function renderDonut() {
  const canvas = $('#donutChart');
  const ctx = canvas.getContext('2d');
  const data  = DATA.donut;
  const total = data.reduce((s, d) => s + d.value, 0);
  const cx = 90, cy = 90, r = 72, thick = 20;
  let angle = -Math.PI / 2;

  ctx.clearRect(0, 0, 180, 180);
  data.forEach(seg => {
    const sweep = (seg.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, angle, angle + sweep);
    ctx.arc(cx, cy, r - thick, angle + sweep, angle, true);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();
    angle += sweep + 0.015;
  });

  /* Center label */
  ctx.fillStyle = '#f0f5f2';
  ctx.font = '600 14px Sora, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Health', cx, cy - 6);
  ctx.font = '11px DM Mono, monospace';
  ctx.fillStyle = '#3d6350';
  ctx.fillText('Overview', cx, cy + 12);

  /* Legend */
  const legend = $('#donutLegend');
  legend.innerHTML = data.map(d =>
    `<div class="leg-item">
      <span class="leg-dot" style="background:${d.color}"></span>
      ${d.label} · ${d.value}%
    </div>`
  ).join('');
}
renderDonut();

/* ════════════════════════════════════════
   SUSTAINABILITY WIDGET
════════════════════════════════════════ */
function renderSustain() {
  const score = DATA.sustainScore;
  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;

  $('#sustainWidget').innerHTML = `
    <div class="sustain-widget">
      <div class="sustain-ring-wrap">
        <svg viewBox="0 0 130 130" width="130" height="130">
          <circle class="ring-bg" cx="65" cy="65" r="${r}"/>
          <circle class="ring-fg" cx="65" cy="65" r="${r}"
            stroke-dasharray="${circ.toFixed(2)}"
            stroke-dashoffset="${circ.toFixed(2)}"
            id="sustainRing"/>
        </svg>
        <div class="sustain-label-center">
          <span class="sustain-score-num" id="sustainNum">0</span>
          <span class="sustain-score-sub">/100</span>
        </div>
      </div>
      <div class="sustain-desc">Based on pesticide reduction,<br>water savings &amp; biodiversity index</div>
    </div>`;

  /* Animation triggered by observer */
  window._sustainAnimated = false;
  window._animateSustain = () => {
    if (window._sustainAnimated) return;
    window._sustainAnimated = true;
    const ring = $('#sustainRing');
    if (ring) setTimeout(() => { ring.style.strokeDashoffset = offset; }, 100);
    let n = 0;
    const ct = setInterval(() => {
      n = Math.min(n + 2, score);
      const el = $('#sustainNum');
      if (el) el.textContent = n;
      if (n >= score) clearInterval(ct);
    }, 22);
  };
}
renderSustain();

/* ════════════════════════════════════════
   CROP HEALTH GRID
════════════════════════════════════════ */
function renderCrops() {
  const colors = { healthy: '#22c55e', warning: '#f59e0b', critical: '#ef4444' };
  $('#cropGrid').innerHTML = DATA.crops.map((c, i) =>
    `<div class="crop-card reveal-up" style="--delay:${i * 0.06}s">
      <div class="crop-emoji">${c.emoji}</div>
      <div class="crop-name">${c.name}</div>
      <span class="status-chip s-${c.status}">${c.status}</span>
      <div class="health-bar">
        <div class="health-fill" style="background:${colors[c.status]}" data-w="${c.pct}%"></div>
      </div>
    </div>`
  ).join('');
}
renderCrops();

/* ════════════════════════════════════════
   FEATURES GRID
════════════════════════════════════════ */
function renderFeatures() {
  $('#featuresGrid').innerHTML = DATA.features.map((f, i) =>
    `<div class="feat-card reveal-up" style="--delay:${i * 0.08}s">
      <div class="feat-icon">${f.icon}</div>
      <h3>${f.title}</h3>
      <p>${f.desc}</p>
      <span class="feat-tag">${f.tag}</span>
    </div>`
  ).join('');
}
renderFeatures();

/* ════════════════════════════════════════
   WORKFLOW TIMELINE
════════════════════════════════════════ */
function renderTimeline() {
  $('#timeline').innerHTML = DATA.workflow.map((w, i) =>
    `<div class="t-item reveal-up" style="--delay:${i * 0.08}s">
      <div class="t-node">
        <div class="t-circle">${i + 1}</div>
        <div class="t-emoji">${w.emoji}</div>
      </div>
      <div class="t-body">
        <h3>${w.title}</h3>
        <p>${w.desc}</p>
      </div>
    </div>`
  ).join('');
}
renderTimeline();

/* ════════════════════════════════════════
   TESTIMONIALS
════════════════════════════════════════ */
function renderTestimonials() {
  $('#testiGrid').innerHTML = DATA.testimonials.map((t, i) =>
    `<div class="testi-card reveal-up" style="--delay:${i * 0.09}s">
      <div class="testi-stars">${'★'.repeat(t.stars)}</div>
      <p class="testi-text">"${t.text}"</p>
      <div class="testi-author">
        <div class="testi-avatar">${t.emoji}</div>
        <div>
          <div class="testi-name">${t.name}</div>
          <div class="testi-role">${t.role}</div>
        </div>
      </div>
    </div>`
  ).join('');

  $('#impactStrip').innerHTML = DATA.impact.map((m, i) =>
    `<div class="impact-card reveal-up" style="--delay:${i * 0.07}s">
      <span class="impact-num">${m.num}</span>
      <span class="impact-lbl">${m.label}</span>
    </div>`
  ).join('');
}
renderTestimonials();

/* ════════════════════════════════════════
   FAQ ACCORDION
════════════════════════════════════════ */
function renderFAQ() {
  $('#faqWrap').innerHTML = DATA.faqs.map((f, i) =>
    `<div class="faq-item reveal-up" style="--delay:${i * 0.06}s">
      <button class="faq-btn" onclick="toggleFAQ(${i})">
        <span class="faq-q">${f.q}</span>
        <span class="faq-chevron">▾</span>
      </button>
      <div class="faq-body" id="fb${i}">
        <div class="faq-body-inner">${f.a}</div>
      </div>
    </div>`
  ).join('');
}
renderFAQ();

window.toggleFAQ = function(i) {
  const item = document.querySelector(`.faq-item:nth-child(${i + 1})`);
  const body = $(`#fb${i}`);
  const isOpen = item.classList.contains('open');

  /* Close all */
  $$('.faq-item').forEach(it => {
    it.classList.remove('open');
    it.querySelector('.faq-body').style.maxHeight = '0';
  });

  if (!isOpen) {
    item.classList.add('open');
    body.style.maxHeight = body.scrollHeight + 'px';
  }
};

/* ════════════════════════════════════════
   CONTACT
════════════════════════════════════════ */
function renderContact() {
  $('#contactItems').innerHTML = DATA.contactInfo.map(c =>
    `<div class="contact-item reveal-up">
      <div class="c-icon">${c.icon}</div>
      <div>
        <span class="c-label">${c.label}</span>
        <span class="c-val">${c.val}</span>
      </div>
    </div>`
  ).join('');
}
renderContact();

/* Form validation */
(function initForm() {
  const form = $('#contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    const name  = $('#fname');
    const email = $('#femail');
    const msg   = $('#fmessage');

    $('#nameErr').textContent  = '';
    $('#emailErr').textContent = '';
    $('#msgErr').textContent   = '';

    if (!name.value.trim() || name.value.trim().length < 2) {
      $('#nameErr').textContent = 'Please enter your full name.';
      valid = false;
    }
    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      $('#emailErr').textContent = 'Please enter a valid email address.';
      valid = false;
    }
    if (!msg.value.trim() || msg.value.trim().length < 20) {
      $('#msgErr').textContent = 'Message must be at least 20 characters.';
      valid = false;
    }

    if (valid) {
      form.style.opacity = '0.5';
      form.style.pointerEvents = 'none';
      setTimeout(() => {
        form.reset();
        form.style.opacity = '1';
        form.style.pointerEvents = 'auto';
        const suc = $('#formSuccess');
        suc.style.display = 'block';
        setTimeout(() => { suc.style.display = 'none'; }, 5000);
      }, 1000);
    }
  });
})();

/* ════════════════════════════════════════
   FOOTER
════════════════════════════════════════ */
function renderFooter() {
  $('#footerTagline').textContent = 'Empowering sustainable agriculture through artificial intelligence. Every scan, every insight — building a greener future.';

  $('#footerSocials').innerHTML = DATA.socials.map(s =>
    `<a href="#" class="soc-btn" title="${s.title}">${s.icon}</a>`
  ).join('');

  $('#footerLinks').innerHTML = DATA.footerLinks.map(col =>
    `<div class="f-col">
      <h4>${col.title}</h4>
      <ul>${col.links.map(l => `<li><a href="#">${l}</a></li>`).join('')}</ul>
    </div>`
  ).join('');
}
renderFooter();

/* ════════════════════════════════════════
   INTERSECTION OBSERVER — scroll reveals
   + counter + bar chart + health bar animations
════════════════════════════════════════ */
(function initObserver() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;

      /* Reveal animation */
      el.classList.add('in');

      /* KPI counter */
      if (el.classList.contains('kpi-card')) {
        const valEl = el.querySelector('[data-target]');
        if (valEl) {
          const target = parseInt(valEl.dataset.target);
          const suffix = valEl.dataset.suffix || '';
          animateCounter(valEl, target, suffix);
        }
      }

      /* Trend bars */
      if (el.classList.contains('bar-fill')) {
        setTimeout(() => { el.style.height = el.dataset.h; }, 150);
      }

      /* Crop health bars */
      if (el.classList.contains('crop-card')) {
        const fill = el.querySelector('.health-fill');
        if (fill) setTimeout(() => { fill.style.width = fill.dataset.w; }, 200);
      }

      /* Sustainability ring */
      if (el.id === 'sustainWidget' || el.closest('#sustainWidget')) {
        window._animateSustain && window._animateSustain();
      }

      io.unobserve(el);
    });
  }, { threshold: 0.12 });

  /* Sustainability-specific observer (its parent chart-panel) */
  const sustainIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        window._animateSustain && window._animateSustain();
        sustainIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  /* Run after all components have rendered */
  setTimeout(() => {
    const selectors = [
      '.reveal-up', '.kpi-card', '.crop-card',
      '.feat-card', '.about-card', '.testi-card',
      '.impact-card', '.faq-item', '.t-item'
    ];
    document.querySelectorAll(selectors.join(',')).forEach(el => io.observe(el));
    document.querySelectorAll('.bar-fill').forEach(el => io.observe(el));

    const sWidget = document.querySelector('.sustain-ring-wrap');
    if (sWidget) sustainIO.observe(sWidget);
  }, 200);
})();

/* ════════════════════════════════════════
   GENTLE PARALLAX — hero content only
════════════════════════════════════════ */
(function initParallax() {
  const heroBody = $('.hero-body');
  window.addEventListener('scroll', () => {
    if (!heroBody) return;
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroBody.style.transform = `translateY(${scrolled * 0.15}px)`;
      heroBody.style.opacity = `${1 - scrolled / (window.innerHeight * 0.85)}`;
    }
  }, { passive: true });
})();

/* ════════════════════════════════════════
   KEYBOARD ACCESSIBILITY
════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    $('#navDrawer').classList.remove('open');
    $('#hamburger').classList.remove('open');
    $('#drawerOverlay').classList.remove('visible');
  }
});

/* Developer console */
console.log('%c🌱 AgroVision AI', 'font-size:20px; font-weight:700; color:#22c55e;');
console.log('%cDesigning Sustainable Futures in a Digital Age', 'font-size:12px; color:#7a9e8a;');