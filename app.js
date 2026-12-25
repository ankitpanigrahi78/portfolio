/* =====================================================================
   ANKIT.CV — Verified Data & Scroll-Driven Motion
   STRICTLY grounded in:
     1) Ankit CV (V18).pdf
     2) https://ankitpanigrahi78.github.io/portfolio/
   ===================================================================== */

const PROGRAMMES = [
  {
    id: 'amca',
    meta: 'FCL (Fluid Controls Limited) · Dec 2025 – Present',
    title: 'AMCA Fuel System LRUs',
    shortDesc: 'End-to-end design of 3 major fuel system LRUs for the AMCA (ADA) combat aircraft programme.',
    chromeLabel: 'AMCA (ADA) · Fluid Controls Limited',
    image: 'uploads/gallery_img-23.jpg',
    miniK: 'Review Status',
    miniV: 'PDR done · Released for CDR',
    miniChips: ['QDC', 'NRV', 'Feed Line'],
    metrics: [
      { k: '3 LRUs', l: 'QDC, NRV & Feed Coupling' },
      { k: 'PDR', l: 'Completed with ICDs' },
      { k: 'CDR', l: 'Qualification units released' }
    ],
    tags: ['SolidWorks', 'GD&T', 'ICDs', 'FHA', 'ATP', 'MIL-STD-810H'],
    details: [
      'Quick Disconnecting Coupling (QDC) for ground pressurisation of the fuel tank.',
      'Non-Return Valve (NRV) with Thermal Relief Sub-Assembly to prevent reverse flow and release over-pressure from temperature rise.',
      'Engine Feed Line Coupling for direct fuel transfer from feeder tank to aircraft engine.',
      'Performed material selection, weight budgeting, locking mechanism design, BOM, theoretical stress, spring, O-ring and flow calculations.',
      'Conducted Fault Hazard Analysis, reliability support, Acceptance Test Procedures (ATP), and participated in FEA, CFD, Thermal and Modal Analysis.',
      'Created GA, detail drawings, ICDs, and SolidWorks 3D models; completed PDR and released prototype/qualification units for CDR.'
    ]
  },
  {
    id: 'lca',
    meta: 'CTTC (Ministry of MSME) · Deputed to ADA',
    title: 'LCA Mk2 Valves & Routing',
    shortDesc: 'Retractable probe, drogue & relief valves plus fuel pipeline routing for Navy & Air Force directorates.',
    chromeLabel: 'LCA Mk2 · Aeronautical Development Agency',
    image: 'uploads/gallery_img-24.jpg',
    miniK: 'Airworthiness',
    miniV: 'CEMILAC · ARDC aligned',
    miniChips: ['CATIA V5', 'Enovia', 'ICDs'],
    metrics: [
      { k: 'LCA Mk2', l: 'Combat aircraft fuel LRUs' },
      { k: 'CATIA', l: 'ICDs in CATIA & Enovia' },
      { k: 'DMU', l: 'MDI, KOP, BOM & process' }
    ],
    tags: ['CATIA V5', 'Enovia', 'AutoCAD', 'MIL-STD-810H', 'STANAG', 'CEMILAC'],
    details: [
      'Prepared LRU-level requirements aligned with ISO, MIL-STD-810H, STANAG, CEMILAC and ARDC.',
      'Developed detailed compliance matrices covering aerospace quality standards and environmental testing.',
      'Created Interface Control Documents (ICDs) in CATIA and Enovia with full product lifecycle traceability.',
      'Produced hand-calculated theoretical stress analyses, 2D AutoCAD schematics, assembly procedures, MDI, KOP, process sheets, DMUs and BOMs.',
      'Modeled fuel system pipeline routing for Navy and Air Force Directorates.'
    ]
  },
  {
    id: 'testrig',
    meta: 'CTTC / ADA · Qualification Support',
    title: 'Universal Test Rig for Valves',
    shortDesc: '2D/3D CAD aerospace fuel test rigs per ASME Section VIII Div 1 with ATP & environmental testing.',
    chromeLabel: 'Universal Test Rig · ASME Sec VIII Div 1',
    image: 'uploads/gallery_img-02.jpg',
    miniK: 'Qualification',
    miniV: 'Temp, altitude & endurance',
    miniChips: ['ASME VIII', 'ATP', '2D/3D CAD'],
    metrics: [
      { k: 'ASME', l: 'Section VIII Div 1 design' },
      { k: 'ATPs', l: 'Prepared & executed' },
      { k: 'Tests', l: 'Temp, altitude & endurance' }
    ],
    tags: ['ASME Sec VIII Div 1', 'ATP', '3D CAD', 'Qualification'],
    details: [
      'Designed 2D/3D CAD models for aerospace fuel test rigs in compliance with ASME Section VIII Div 1.',
      'Prepared and executed Acceptance Test Procedures (ATPs) for component approval.',
      'Coordinated cross-functional teams for high/low temperature, altitude, and endurance testing, setup, and integration issue resolution.'
    ]
  },
  {
    id: 'cadhangar',
    meta: 'Multi-Sector · 24 Documented Figures',
    title: '3D CAD, Robotics & Simulation',
    shortDesc: '24 assemblies spanning aerospace, manufacturing, simulation, electrical, and robotics design.',
    chromeLabel: 'Hangar · FIG-01 to FIG-24',
    image: 'uploads/gallery_img-05.jpg',
    miniK: 'Portfolio Archive',
    miniV: '24 CAD & assembly figures',
    miniChips: ['3D CAD', 'Robotics', 'Mfg'],
    metrics: [
      { k: '24', l: 'Documented CAD figures' },
      { k: '6', l: 'Engineering categories' },
      { k: '5 tools', l: 'CATIA, SW, NX, Creo, AutoCAD' }
    ],
    tags: ['3-D Design', 'Manufacturing', 'Simulation', 'Electrical', 'Robotics'],
    details: [
      'Filterable archive of 24 project figures across 3-D Design, Manufacturing Design, Simulation Design, Electrical Design, Robotics Design, and Aerospace Design.',
      'Demonstrates hands-on CAD modeling, assembly planning, and manufacturing readiness prior to production.'
    ]
  }
];

const TECH_MARQUEE = [
  ['CV5', 'CATIA V5'], ['SW', 'SolidWorks'], ['NX', 'NX Unigraphics'], ['AC', 'AutoCAD'],
  ['CR', 'Creo'], ['EN', 'Enovia'], ['TC', 'Teamcenter (Basic)'], ['ML', 'MATLAB'],
  ['GD', 'GD&T'], ['ICD', 'ICDs'], ['PDR', 'PDR & CDR'], ['MIL', 'MIL-STD-810H'],
  ['ISO', 'ISO'], ['STN', 'STANAG'], ['ASME', 'ASME Sec VIII Div 1'], ['CEM', 'CEMILAC'],
  ['ARD', 'ARDC'], ['FEA', 'FEA / CFD Support'], ['TM', 'Thermal & Modal'],
  ['QTP', 'QTP / ATP'], ['FHA', 'Fault Hazard Analysis'], ['BOM', 'BOM Management'],
  ['RCA', 'RCA'], ['KOP', 'Process Sheets & KOP']
];

const CAPABILITIES = [
  {
    icon: 'LR', category: 'Core Design', badge: 'AMCA',
    title: 'Aerospace Fuel System LRUs',
    desc: 'End-to-end LRU ownership from technical spec and concepts to assembly, material selection, weight budgeting, and locking mechanisms.',
    stack: 'QDC · NRV w/ Thermal Relief · Engine Feed Coupling · Probe & Drogue',
    footK: 'Experience', footV: '3.5 years', href: '#work'
  },
  {
    icon: '3D', category: 'CAD & PLM', badge: '5 Tools',
    title: '3D Modeling, Drafting & DMU',
    desc: 'Precision 3D assemblies, GA & detail drawings, 2D schematics, piping/tubing routing, and lifecycle-traceable Digital Mock-Ups.',
    stack: 'CATIA V5 · SolidWorks · NX Unigraphics · AutoCAD · Creo · Enovia · Teamcenter',
    footK: 'Hangar', footV: '24 figures', href: '#gallery'
  },
  {
    icon: 'AN', category: 'Calculations', badge: 'Verified',
    title: 'Stress, Spring & Flow Analysis',
    desc: 'Theoretical hand calculations validating structural integrity alongside collaborative FEA, CFD, thermal, and modal studies.',
    stack: 'Spring, O-Ring & Flow Calcs · Theoretical Stress · MATLAB · FEA / CFD Support',
    footK: 'Domain', footV: 'Fuel systems', href: '#focus'
  },
  {
    icon: 'DC', category: 'Reviews', badge: 'PDR / CDR',
    title: 'ICDs, Specs & Lifecycle Docs',
    desc: 'Aerospace documentation supporting engineering reviews, production handoff, and configuration control.',
    stack: 'PDR & CDR · ICDs · MDI · KOP · Process Sheets · BOM · Technical Proposals',
    footK: 'AMCA status', footV: 'CDR release', href: '#experience'
  },
  {
    icon: 'ST', category: 'Compliance', badge: 'Airworthy',
    title: 'Standards & Airworthiness',
    desc: 'Designs and compliance matrices aligned strictly to defense, aerospace quality, and pressure-vessel standards.',
    stack: 'MIL-STD-810H · ISO · STANAG · ASME Sec VIII Div 1 · CEMILAC · ARDC · ACP',
    footK: 'Traceability', footV: 'Enovia PLM', href: '#timeline'
  },
  {
    icon: 'QT', category: 'Testing', badge: 'ATP / QTP',
    title: 'Qualification & Test Rigs',
    desc: 'Hazard assessment, test procedures, and cross-functional qualification execution for valve rigs and components.',
    stack: 'Fault Hazard Analysis · Reliability · QTP & ATP · RCA · Altitude & Endurance',
    footK: 'Test rig', footV: 'ASME VIII', href: '#work'
  }
];

const FOCUS_AREAS = [
  {
    id: 'amca', label: 'AMCA Fuel System LRUs',
    eyebrow: 'FCL (Fluid Controls Limited) · Dec 2025 – Present', stat: '3 LRUs',
    title: 'Concept-to-CDR ownership for combat aircraft fuel couplings & valves.',
    checks: [
      'QDC for ground pressurisation, NRV w/ thermal relief, and Engine Feed Line Coupling.',
      'Material selection, weight budgeting, locking mechanisms, stress, spring, O-ring & flow calcs.',
      'SolidWorks 3D models, GA & detail drawings, ICDs, FHA, ATP & FEA/CFD team support.'
    ],
    proofLabel: 'Current milestone',
    proofTitle: 'PDR completed for all 3 LRUs · Prototype / qualification units released for CDR',
    proofHref: '#work', proofCta: 'View programme →'
  },
  {
    id: 'lca', label: 'LCA Mk2 & Pipeline Routing',
    eyebrow: 'CTTC (Ministry of MSME) · Deputed to ADA', stat: '2023–2025',
    title: 'Combat aircraft fuel system LRUs & Navy/Air Force pipeline routing.',
    checks: [
      'Retractable probe, drogue and relief valves aligned with ISO, MIL-STD-810H & STANAG.',
      'ICDs managed in CATIA V5 & Enovia for full lifecycle traceability.',
      'MDI, Kit of Parts (KOP), process sheets, DMUs, BOMs & assembly procedures.'
    ],
    proofLabel: 'Certifying agencies',
    proofTitle: 'Requirements & compliance matrices aligned to CEMILAC & ARDC',
    proofHref: '#timeline', proofCta: 'Flight log →'
  },
  {
    id: 'rigs', label: 'Test Rigs & Qualification',
    eyebrow: 'Universal Test Rig for Valves', stat: 'ASME VIII',
    title: 'Aerospace fuel test rigs designed, documented & tested under extremes.',
    checks: [
      '2D/3D CAD modeling per ASME Section VIII Div 1.',
      'Prepared and executed Acceptance Test Procedures (ATP) for component approval.',
      'Coordinated high/low temperature, altitude & endurance tests and issue resolution.'
    ],
    proofLabel: 'Quality & safety',
    proofTitle: 'Fault Hazard Analysis (FHA), Reliability, QTP/ATP & Root Cause Analysis (RCA)',
    proofHref: '#work', proofCta: 'See test rig →'
  },
  {
    id: 'cad', label: 'CAD, GD&T & PLM Stack',
    eyebrow: 'Cross-platform engineering tools', stat: '5 CAD',
    title: 'Fluent across industry-standard aerospace CAD, DMU & PLM workflows.',
    checks: [
      'CATIA V5 (incl. Dassault Systèmes Piping, Tubing & DMU), SolidWorks & NX Unigraphics.',
      'AutoCAD 2D schematics, Creo, and Enovia / Teamcenter (Basic) PLM.',
      'GD&T Fundamentals, MATLAB training & Master Certification in CAD & CAM.'
    ],
    proofLabel: 'Visual proof',
    proofTitle: 'Explore 24 CAD, simulation, robotics & aerospace renders in the Hangar',
    proofHref: '#gallery', proofCta: 'Open Hangar →'
  }
];

const TIMELINE = [
  {
    date: 'Dec 2025 – Present · Whitefield, Bengaluru',
    title: 'Aerospace Design Engineer — FCL (Fluid Controls Limited)',
    body: 'Leading end-to-end design of 3 AMCA (ADA) fuel system LRUs (QDC, NRV w/ Thermal Relief, Engine Feed Line Coupling). PDR completed with ICDs and detail drawings; prototype/qualification units released for CDR.'
  },
  {
    date: 'Apr 2023 – Nov 2025 · Deputed to ADA',
    title: 'Junior Project Engineer — CTTC (Ministry of MSME)',
    body: 'Completed 3-month intensive aerospace manufacturing training, then deputed to Aeronautical Development Agency (ADA) for LCA Mk2 retractable probe, drogue & relief valves, pipeline routing, and ASME Sec VIII Div 1 valve test rigs.'
  },
  {
    date: 'Certification · Dassault Systèmes',
    title: 'CATIA Piping, Tubing & Digital Mockups Training',
    body: 'Specialized training in aerospace piping, tubing routing, and DMU assembly validation.'
  },
  {
    date: 'Certification',
    title: 'Master Certification Course in CAD & CAM',
    body: 'Comprehensive training across parametric 3D modeling, drafting, and computer-aided manufacturing workflows.'
  },
  {
    date: 'Certification',
    title: 'GD&T Fundamentals & MATLAB Training',
    body: 'Geometric dimensioning & tolerancing for aerospace drawings plus MATLAB simulation and plotting.'
  },
  {
    date: '2023 · Pass-Out',
    title: 'B.Tech — GITA Autonomous College, Bhubaneswar',
    body: 'Bachelor of Technology degree.'
  },
  {
    date: '2019 · Pass-Out',
    title: '12th — Times Scholars Gurukul, Bhubaneswar',
    body: 'Higher Secondary Education.'
  },
  {
    date: '2017 · Pass-Out',
    title: '10th — Army Public School, Kanpur',
    body: 'Secondary Education.'
  }
];

/* Exact 24 Hangar gallery figures from ankitpanigrahi78.github.io/portfolio */
const GALLERY = [
  ['01', 'be'], ['02', 'acb'], ['03', 'ac'], ['04', 'ba'], ['05', 'abc'], ['06', 'cba'],
  ['07', 'abc'], ['08', 'ac'], ['09', 'abc'], ['10', 'ac'], ['11', 'ac'], ['12', 'ac'],
  ['13', 'ac'], ['14', 'abc'], ['15', 'abc'], ['16', 'ace'], ['17', 'ae'], ['18', 'ae'],
  ['19', 'ad'], ['20', 'ad'], ['21', 'abd'], ['22', 'ac'], ['23', 'af'], ['24', 'af']
];
const FILTERS = [
  ['*', 'All'],
  ['a', '3-D Design'],
  ['b', 'Manufacturing'],
  ['c', 'Simulation'],
  ['d', 'Electrical'],
  ['e', 'Robotics'],
  ['f', 'Aerospace']
];

const CERT_SPOTLIGHTS = [
  {
    tab: 'CATIA Piping & DMU',
    eyebrow: 'Certification · Dassault Systèmes',
    quote: '“CATIA Piping, Tubing & Digital Mockups Training — applied directly to LCA Mk2 fuel system pipeline routing.”',
    attribution: 'Verified on Ankit CV (V18).pdf · Certifications section'
  },
  {
    tab: 'CAD & CAM Master',
    eyebrow: 'Certification · Engineering Tools',
    quote: '“Master Certification Course in CAD & CAM — backing end-to-end 3D assemblies, GA drawings, and manufacturing readiness.”',
    attribution: 'Verified on Ankit CV (V18).pdf · Certifications section'
  },
  {
    tab: 'GD&T & MATLAB',
    eyebrow: 'Certification · Analysis & Drawings',
    quote: '“GD&T Fundamentals & MATLAB Training — supporting aerospace tolerancing, compliance matrices, and theoretical validation.”',
    attribution: 'Verified on Ankit CV (V18).pdf · Certifications section'
  },
  {
    tab: 'Personal Skills',
    eyebrow: 'Cross-functional Collaboration',
    quote: '“Problem Solving · Client-facing Communication · Project Handling · Teamwork & Quick learner · Presentation Skills.”',
    attribution: 'Verified on Ankit CV (V18).pdf · Personal Skills section'
  }
];

/* ==================== THEME TOGGLE ==================== */
const themeMeta = document.querySelector('meta[name="theme-color"]');
const savedTheme = localStorage.getItem('ankit-cv-theme');
if (savedTheme === 'light') {
  document.documentElement.classList.remove('dark');
  themeMeta?.setAttribute('content', '#ffffff');
}
function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('ankit-cv-theme', isDark ? 'dark' : 'light');
  themeMeta?.setAttribute('content', isDark ? '#09090b' : '#ffffff');
}
document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
document.getElementById('mobileThemeBtn')?.addEventListener('click', toggleTheme);

/* ==================== MOBILE DRAWER ==================== */
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
function setMobileMenu(open) {
  if (!mobileMenuBtn || !mobileDrawer) return;
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
  mobileDrawer.hidden = !open;
}
mobileMenuBtn?.addEventListener('click', () => setMobileMenu(mobileMenuBtn.getAttribute('aria-expanded') !== 'true'));
mobileDrawer?.querySelectorAll('a').forEach((l) => l.addEventListener('click', () => setMobileMenu(false)));

/* ==================== HERO SWITCHER ==================== */
const heroUrl = document.getElementById('heroUrl');
const heroPreview = document.getElementById('heroPreview');
const heroCaption = document.getElementById('heroCaption');
const heroDetailBtn = document.getElementById('heroDetailBtn');
const heroTabs = Array.from(document.querySelectorAll('[data-hero-index]'));
let heroIndex = 0;
let heroTimer;

function renderHeroSlide(idx) {
  heroIndex = idx;
  const p = PROGRAMMES[idx];
  if (!p) return;
  heroPreview.style.opacity = '0';
  setTimeout(() => {
    heroUrl.textContent = p.chromeLabel;
    heroPreview.innerHTML = `<img src="${p.image}" alt="${p.title}" />`;
    heroCaption.innerHTML = `<strong>${p.title}.</strong> ${p.shortDesc}`;
    heroDetailBtn.onclick = () => openProjectModal(p.id);
    heroPreview.style.opacity = '1';
  }, 110);
  heroTabs.forEach((btn, i) => {
    const active = i === idx;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
    const bar = btn.querySelector('.hero-tab-progress');
    if (bar && active) {
      bar.style.animation = 'none';
      void bar.offsetWidth;
      bar.style.animation = '';
    }
  });
}
function startHeroCycle() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => renderHeroSlide((heroIndex + 1) % PROGRAMMES.length), 5500);
}
heroTabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    renderHeroSlide(Number(btn.getAttribute('data-hero-index')));
    startHeroCycle();
  });
});
renderHeroSlide(0);
startHeroCycle();

/* ==================== MARQUEE ==================== */
const marqueeEl = document.getElementById('techMarquee');
if (marqueeEl) {
  const doubled = [...TECH_MARQUEE, ...TECH_MARQUEE];
  marqueeEl.innerHTML = doubled
    .map(([g, label]) => `<span class="marquee-item"><span class="marquee-glyph" aria-hidden="true">${g}</span><span>${label}</span></span>`)
    .join('');
}

/* ==================== PINNED SCROLL-DRIVEN HORIZONTAL WORK ==================== */
const workSection = document.getElementById('work');
const workTrack = document.getElementById('workTrack');
const workProgressBar = document.getElementById('workProgressBar');
const workCounter = document.getElementById('workCounter');

if (workTrack) {
  const cardsHtml = PROGRAMMES.map((p) => `
    <article class="work-card">
      <div class="work-visual">
        <div class="browser-frame">
          <div class="browser-chrome"><span class="browser-url">${p.chromeLabel}</span></div>
          <div class="browser-body"><img src="${p.image}" alt="${p.title}" /></div>
        </div>
        <div class="work-mini-win">
          <div class="work-mini-chrome"><i></i><i></i><i></i></div>
          <div class="work-mini-body">
            <div class="work-mini-k">${p.miniK}</div>
            <div class="work-mini-v">${p.miniV}</div>
            <div class="work-mini-chips">${p.miniChips.map((c) => `<span>${c}</span>`).join('')}</div>
          </div>
        </div>
      </div>
      <div class="work-info">
        <div>
          <div class="work-meta">${p.meta}</div>
          <h3 class="work-title">${p.title}</h3>
          <p class="work-desc">${p.shortDesc}</p>
          <div class="work-metrics">
            ${p.metrics.map((m) => `<div><div class="work-metric-k">${m.k}</div><div class="work-metric-l">${m.l}</div></div>`).join('')}
          </div>
          <div class="tag-row">${p.tags.slice(0, 5).map((t) => `<span class="tag-pill">${t}</span>`).join('')}</div>
        </div>
        <div class="work-actions">
          <button type="button" class="pill-cta pill-cta-sm" data-project-id="${p.id}">
            <span>Case study</span><span class="pill-cta-arrow" aria-hidden="true">→</span>
          </button>
          <a class="work-live-link" href="#gallery">See hangar figures ↓</a>
        </div>
      </div>
    </article>
  `).join('');

  const endCardHtml = `
    <div class="work-end-card">
      <div>
        <div class="work-end-eyebrow">Full CAD Archive</div>
        <h3 class="work-end-title">All 24 hangar<br />figures.</h3>
        <p class="work-end-sub">
          Filter all 24 renders across 3-D Design, Manufacturing, Simulation,
          Electrical, Robotics, and Aerospace — or download Ankit CV (V18).
        </p>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;align-items:flex-start;">
        <a class="pill-dark" href="#gallery"><span>Open Hangar</span><span aria-hidden="true">↓</span></a>
        <a class="pill-lime-outline" href="./Ankit%20CV%20(V18).pdf" target="_blank" rel="noopener"><span>Download CV PDF</span></a>
      </div>
    </div>`;

  workTrack.insertAdjacentHTML('beforeend', cardsHtml + endCardHtml);
  workTrack.querySelectorAll('[data-project-id]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-project-id')));
  });
}

function getWorkMaxShift() { return workTrack ? Math.max(0, workTrack.scrollWidth - window.innerWidth) : 0; }
function layoutPinnedWork() {
  if (!workSection || !workTrack) return;
  if (window.innerWidth <= 1080) {
    workSection.style.height = 'auto';
    workTrack.style.transform = '';
    return;
  }
  workSection.style.height = `${getWorkMaxShift() + window.innerHeight}px`;
  syncPinnedWork();
}
function syncPinnedWork() {
  if (!workSection || !workTrack || window.innerWidth <= 1080) return;
  const maxShift = getWorkMaxShift();
  const rect = workSection.getBoundingClientRect();
  const scrollable = workSection.offsetHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
  workTrack.style.transform = `translate3d(${-progress * maxShift}px, 0, 0)`;
  if (workProgressBar) workProgressBar.style.width = `${Math.max(10, progress * 100)}%`;
  if (workCounter) {
    const idx = Math.min(PROGRAMMES.length, Math.max(1, Math.round(progress * (PROGRAMMES.length - 1)) + 1));
    workCounter.textContent = `${String(idx).padStart(2, '0')} / ${String(PROGRAMMES.length).padStart(2, '0')}`;
  }
}
document.getElementById('workPrev')?.addEventListener('click', () => {
  if (window.innerWidth <= 1080) document.querySelector('.work-pin-viewport')?.scrollBy({ left: -380, behavior: 'smooth' });
  else window.scrollBy({ top: -720, behavior: 'smooth' });
});
document.getElementById('workNext')?.addEventListener('click', () => {
  if (window.innerWidth <= 1080) document.querySelector('.work-pin-viewport')?.scrollBy({ left: 380, behavior: 'smooth' });
  else window.scrollBy({ top: 720, behavior: 'smooth' });
});

/* ==================== CAPABILITIES BENTO GRID ==================== */
const capGrid = document.getElementById('capabilitiesGrid');
if (capGrid) {
  capGrid.innerHTML = CAPABILITIES.map((c) => `
    <article class="bento-card">
      <div>
        <div class="bento-top">
          <span class="bento-cat"><span class="bento-icon" aria-hidden="true">${c.icon}</span><span>${c.category}</span></span>
          <span class="bento-badge">${c.badge}</span>
        </div>
        <h3 class="bento-title">${c.title}</h3>
        <p class="bento-desc">${c.desc}</p>
        <p class="bento-stack">${c.stack}</p>
      </div>
      <div class="bento-foot">
        <div>
          <div class="bento-foot-k">${c.footK}</div>
          <div class="bento-foot-v">${c.footV}</div>
        </div>
        <a class="bento-arrow-btn" href="${c.href}" aria-label="Explore ${c.title}">↗</a>
      </div>
    </article>
  `).join('');
}

/* ==================== FOCUS EXPLORER ==================== */
const focusList = document.querySelector('.focus-list');
const focusPanel = document.getElementById('focusPanel');
function renderFocus(idx) {
  const item = FOCUS_AREAS[idx];
  if (!item || !focusPanel) return;
  focusList.querySelectorAll('.focus-row').forEach((r, i) => {
    const active = i === idx;
    r.classList.toggle('is-active', active);
    r.setAttribute('aria-selected', String(active));
  });
  focusPanel.innerHTML = `
    <div class="focus-panel-top">
      <span class="focus-panel-eyebrow">${item.eyebrow}</span>
      <span class="focus-panel-stat">${item.stat}</span>
    </div>
    <h3 class="focus-panel-title">${item.title}</h3>
    <div class="focus-checks">
      ${item.checks.map((ch) => `<div class="focus-check-item"><span class="check-circle" aria-hidden="true">✓</span><span>${ch}</span></div>`).join('')}
    </div>
    <div class="focus-proof">
      <div class="focus-proof-k">${item.proofLabel}</div>
      <div class="focus-proof-v">${item.proofTitle}</div>
    </div>
    <div class="focus-panel-foot">
      <a class="pill-cta pill-cta-sm" href="${item.proofHref}">
        <span>${item.proofCta.replace(/[→↗]/g, '').trim()}</span>
        <span class="pill-cta-arrow" aria-hidden="true">→</span>
      </a>
      <button type="button" class="underline-link" data-open-contact>Message Ankit →</button>
    </div>`;
  focusPanel.querySelectorAll('[data-open-contact]').forEach((el) => el.addEventListener('click', openContactModal));
}
if (focusList) {
  focusList.innerHTML = FOCUS_AREAS.map((f, i) => `
    <button type="button" class="focus-row ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" data-focus-index="${i}">
      <span>${f.label}</span><span class="focus-row-arrow" aria-hidden="true">→</span>
    </button>
  `).join('');
  focusList.querySelectorAll('.focus-row').forEach((btn) => {
    btn.addEventListener('click', () => renderFocus(Number(btn.getAttribute('data-focus-index'))));
  });
  renderFocus(0);
}

/* ==================== SCROLL-FILLING VERTICAL TIMELINE ==================== */
const timelineList = document.getElementById('timelineList');
const timelineFill = document.getElementById('timelineFill');
if (timelineList) {
  timelineList.innerHTML = TIMELINE.map((item, idx) => `
    <li class="timeline-entry ${idx === 0 ? 'is-lit' : ''}">
      <span class="timeline-node" aria-hidden="true"></span>
      <div class="timeline-date">${item.date}</div>
      <h3 class="timeline-heading">${item.title}</h3>
      <p class="timeline-body">${item.body}</p>
    </li>
  `).join('');
}
function syncTimelineRail() {
  if (!timelineFill || !timelineList) return;
  const rect = timelineList.getBoundingClientRect();
  const triggerY = window.innerHeight * 0.62;
  const pct = Math.min(100, Math.max(0, ((triggerY - rect.top) / rect.height) * 100));
  timelineFill.style.height = `${pct}%`;
  timelineList.querySelectorAll('.timeline-entry').forEach((entry) => {
    entry.classList.toggle('is-lit', entry.getBoundingClientRect().top <= triggerY);
  });
}

/* ==================== FILTERABLE HANGAR (24 REAL RENDERS) + LIGHTBOX ==================== */
const hangarFilters = document.getElementById('hangarFilters');
const hangarGrid = document.getElementById('hangarGrid');
const hangarCount = document.getElementById('hangarCount');
const lbModal = document.getElementById('lightboxModal');
const lbImg = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');
let activeFilter = '*';
let visibleGallery = [...GALLERY];
let lbIdx = 0;

if (hangarGrid) {
  hangarGrid.innerHTML = GALLERY.map(([num, tags]) => `
    <button type="button" class="hangar-card" data-tags="${tags}" data-num="${num}" aria-label="View figure FIG-${num}">
      <img loading="lazy" src="uploads/gallery_img-${num}.jpg" alt="CAD Figure ${num}" />
      <span class="hangar-fig">FIG-${num}</span>
    </button>
  `).join('');

  hangarGrid.querySelectorAll('.hangar-card').forEach((card) => {
    card.addEventListener('click', () => {
      const num = card.getAttribute('data-num');
      lbIdx = visibleGallery.findIndex(([n]) => n === num);
      if (lbIdx < 0) lbIdx = 0;
      renderLightbox();
      openModal(lbModal);
    });
  });
}

if (hangarFilters) {
  hangarFilters.innerHTML = FILTERS.map(([code, label], i) => {
    const count = code === '*' ? GALLERY.length : GALLERY.filter(([, t]) => t.includes(code)).length;
    return `<button type="button" class="hangar-filter-btn ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" data-filter="${code}">${label} (${count})</button>`;
  }).join('');

  hangarFilters.querySelectorAll('.hangar-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter');
      hangarFilters.querySelectorAll('.hangar-filter-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      visibleGallery = activeFilter === '*' ? [...GALLERY] : GALLERY.filter(([, t]) => t.includes(activeFilter));
      hangarGrid.querySelectorAll('.hangar-card').forEach((card) => {
        const tags = card.getAttribute('data-tags');
        card.classList.toggle('is-hidden', activeFilter !== '*' && !tags.includes(activeFilter));
      });
      if (hangarCount) hangarCount.textContent = `Showing ${visibleGallery.length} of ${GALLERY.length}`;
    });
  });
}

function renderLightbox() {
  if (!visibleGallery.length) return;
  const [num, tags] = visibleGallery[lbIdx];
  const labelMap = Object.fromEntries(FILTERS.slice(1));
  const cats = tags.split('').map((c) => labelMap[c]).filter(Boolean).join(' · ');
  lbImg.src = `uploads/gallery_img-${num}.jpg`;
  lbImg.alt = `CAD Figure FIG-${num}`;
  lbCaption.textContent = `FIG-${num} · ${cats} (${lbIdx + 1} / ${visibleGallery.length})`;
}
document.getElementById('lbClose')?.addEventListener('click', () => closeModal(lbModal));
document.getElementById('lbPrev')?.addEventListener('click', (e) => {
  e.stopPropagation();
  lbIdx = (lbIdx - 1 + visibleGallery.length) % visibleGallery.length;
  renderLightbox();
});
document.getElementById('lbNext')?.addEventListener('click', (e) => {
  e.stopPropagation();
  lbIdx = (lbIdx + 1) % visibleGallery.length;
  renderLightbox();
});

/* ==================== CERTIFICATIONS SPOTLIGHT ==================== */
const certPanel = document.getElementById('certPanel');
const certTabsWrap = document.querySelector('.award-tabs');
function renderCert(idx) {
  const c = CERT_SPOTLIGHTS[idx];
  if (!c || !certPanel) return;
  certPanel.innerHTML = `
    <div class="award-eyebrow">${c.eyebrow}</div>
    <blockquote class="award-quote">${c.quote}</blockquote>
    <div class="award-attribution">${c.attribution}</div>
  `;
  certTabsWrap?.querySelectorAll('.award-tab').forEach((btn, i) => {
    const active = i === idx;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}
if (certTabsWrap) {
  certTabsWrap.innerHTML = CERT_SPOTLIGHTS.map((c, i) => `
    <button type="button" class="award-tab ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" data-cert-index="${i}">${c.tab}</button>
  `).join('');
  certTabsWrap.querySelectorAll('.award-tab').forEach((btn) => {
    btn.addEventListener('click', () => renderCert(Number(btn.getAttribute('data-cert-index'))));
  });
  renderCert(0);
}

/* ==================== MODALS & TOAST ==================== */
const projectModal = document.getElementById('projectModal');
const projectModalContent = document.getElementById('projectModalContent');
const contactModal = document.getElementById('contactModal');
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2600);
}
function openModal(modal) { if (!modal) return; modal.hidden = false; document.body.style.overflow = 'hidden'; }
function closeModal(modal) { if (!modal) return; modal.hidden = true; document.body.style.overflow = ''; }

function openProjectModal(id) {
  const p = PROGRAMMES.find((item) => item.id === id);
  if (!p || !projectModalContent) return;
  projectModalContent.innerHTML = `
    <div class="modal-eyebrow">${p.meta}</div>
    <h3 class="modal-title" id="projectModalTitle">${p.title}</h3>
    <p class="modal-sub">${p.shortDesc}</p>
    <div class="browser-frame" style="margin-top:20px;">
      <div class="browser-chrome"><span class="browser-url">${p.chromeLabel}</span></div>
      <div class="browser-body"><img src="${p.image}" alt="${p.title}" /></div>
    </div>
    <ul class="modal-list">${p.details.map((d) => `<li>${d}</li>`).join('')}</ul>
    <div class="tag-row" style="margin-top:18px;">${p.tags.map((t) => `<span class="tag-pill">${t}</span>`).join('')}</div>
    <div style="margin-top:24px;display:flex;flex-wrap:wrap;gap:12px;">
      <a class="pill-cta pill-cta-sm" href="./Ankit%20CV%20(V18).pdf" target="_blank" rel="noopener">
        <span>Download CV PDF</span><span class="pill-cta-arrow" aria-hidden="true">↗</span>
      </a>
      <button type="button" class="pill-secondary pill-sm" data-close-modal="projectModal">Close</button>
    </div>`;
  projectModalContent.querySelectorAll('[data-close-modal="projectModal"]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(projectModal));
  });
  openModal(projectModal);
}

function openContactModal() { setMobileMenu(false); openModal(contactModal); }
document.querySelectorAll('[data-open-contact]').forEach((el) => el.addEventListener('click', openContactModal));
document.querySelectorAll('[data-close-modal]').forEach((el) => {
  el.addEventListener('click', () => closeModal(document.getElementById(el.getAttribute('data-close-modal'))));
});
[projectModal, contactModal, lbModal].forEach((m) => m?.addEventListener('click', (e) => { if (e.target === m) closeModal(m); }));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeModal(projectModal); closeModal(contactModal); closeModal(lbModal); setMobileMenu(false); }
  if (!lbModal.hidden && e.key === 'ArrowLeft') { lbIdx = (lbIdx - 1 + visibleGallery.length) % visibleGallery.length; renderLightbox(); }
  if (!lbModal.hidden && e.key === 'ArrowRight') { lbIdx = (lbIdx + 1) % visibleGallery.length; renderLightbox(); }
});

document.getElementById('copyEmailBtn')?.addEventListener('click', async (e) => {
  const email = e.currentTarget.getAttribute('data-email');
  try { await navigator.clipboard.writeText(email); showToast('Email copied: ankitpanigrahi78@gmail.com'); }
  catch { showToast(email); }
});

document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const name = String(data.get('senderName') || '').trim();
  const message = String(data.get('message') || '').trim();
  window.location.href = `mailto:ankitpanigrahi78@gmail.com?subject=${encodeURIComponent(`Portfolio Inquiry from ${name}`)}&body=${encodeURIComponent(`${message}\n\n— ${name}`)}`;
  closeModal(contactModal);
  showToast('Opening your email app...');
});

/* ==================== SCROLL / RESIZE LOOP ==================== */
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { syncPinnedWork(); syncTimelineRail(); ticking = false; });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', () => { layoutPinnedWork(); syncTimelineRail(); });
window.addEventListener('load', () => { layoutPinnedWork(); syncTimelineRail(); });
layoutPinnedWork();
syncTimelineRail();
