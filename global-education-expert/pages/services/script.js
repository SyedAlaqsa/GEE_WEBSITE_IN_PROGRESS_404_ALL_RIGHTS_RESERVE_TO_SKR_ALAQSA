import { escapeHtml, initEnhancements, initSiteShell } from '../../shared/site-shell.js';

const SERVICES_DATA = {
  tracks: [
    {
      num: '01.',
      title: 'Career & Course Counseling',
      stage: 'Discovery & Shortlisting',
      timeline: 'Week 1',
      img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80',
      summary:
        'One-on-one academic profiling from our Chittagong, Khulna, and online desks that aligns your prior grades, yearly budget plan, and career goals with accredited degree pathways.',
      deliverables: [
        'SSC/HSC, O/A Level, or Bachelor’s transcript & IELTS readiness audit',
        'Curated shortlist of partner universities across your target countries',
        'Tuition, living cost, and post-study work comparison brief',
      ],
    },
    {
      num: '02.',
      title: 'University Application & Admission Processing',
      stage: 'Admissions Execution',
      timeline: 'Weeks 2–6',
      img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80',
      summary:
        'End-to-end management of institutional applications, statement of purpose editing, academic reference coordination, and conditional offer conversion.',
      deliverables: [
        'Statement of Purpose (SOP) and academic CV structural review',
        'Direct portal submission with partner admissions offices',
        'Interview preparation for selective STEM, business, and MBBS faculties',
      ],
    },
    {
      num: '03.',
      title: 'Scholarship & Financial Aid Guidance',
      stage: 'Funding Strategy',
      timeline: 'Weeks 3–8',
      img: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1400&q=80',
      summary:
        'Targeted identification of merit tuition waivers and government fellowships including Commonwealth, Chevening, GREAT, DAAD, Study in Canada, Australia Awards, MEXT, and GKS.',
      deliverables: [
        'Eligibility screening for institutional merit bursaries and full-ride awards',
        'Motivation essay and research proposal review for national fellowships',
        'Tuition deposit scheduling and financial sponsorship guidance',
      ],
    },
    {
      num: '04.',
      title: 'Student Visa Assistance',
      stage: 'Immigration & Compliance',
      timeline: 'Weeks 6–12',
      img: 'https://images.unsplash.com/photo-1655722723123-c68bdb4f3ce0?auto=format&fit=crop&w=1400&q=80',
      summary:
        'Rigorous compliance audits for EMGS Malaysia, German APS & blocked accounts, UK Student Route CAS checks, Canadian/US study permits, and East Asian COEs.',
      deliverables: [
        'Country-specific bank solvency and sponsor document verification',
        'Visa portal filing, biometric booking, and embassy mock interviews',
        'Health insurance, medical screening, and apostille/attestation checklist',
      ],
    },
    {
      num: '05.',
      title: 'Pre-Departure Briefing',
      stage: 'Arrival & Settlement',
      timeline: '2–4 Weeks Before Flight',
      img: 'https://images.unsplash.com/photo-1783768815176-52c08e1de7ed?auto=format&fit=crop&w=1400&q=80',
      summary:
        'Practical transition support covering student accommodation contracts, airport pickup coordination, local banking, and first-week campus registration.',
      deliverables: [
        'Verified on-campus and private student housing options',
        'Arrival checklist: currency cards, SIM cards, and residence permits',
        'Alumni peer introductions in your destination city',
      ],
    },
  ],
  checklist: [
    { id: 'passport', label: 'Valid Passport (18+ months validity)', tip: 'Required before EMGS, CAS, or university portal filing.' },
    { id: 'transcripts', label: 'Academic Transcripts & Certificates', tip: 'SSC/HSC, O/A-Levels, or Bachelor mark sheets & certificates.' },
    { id: 'english', label: 'IELTS / TOEFL / SAT or MOI Letter', tip: 'Need prep? Our IELTS desk provides mock diagnostics and coaching.' },
    { id: 'sop', label: 'Statement of Purpose & Academic CV', tip: 'We review and sharpen your SOP for admissions and scholarships.' },
    { id: 'finance', label: 'Sponsor Bank Plan / Scholarship Target', tip: 'Line-by-line liquidity verification for embassy compliance.' },
  ],
  milestones: [
    { step: 'Stage 01', heading: 'Academic & Budget Diagnostic', detail: 'Review transcripts, English proficiency status, and preferred country budgets within 48 hours.' },
    { step: 'Stage 02', heading: 'Offer & Scholarship Submission', detail: 'Submit polished applications to shortlisted partner universities alongside merit bursary forms.' },
    { step: 'Stage 03', heading: 'Embassy & Visa Compliance Audit', detail: 'Verify bank statements, blocked accounts, EMGS/CAS files, and conduct 1-on-1 mock interviews.' },
    { step: 'Stage 04', heading: 'Housing & Pre-Departure Briefing', detail: 'Confirm student accommodation, flight readiness, local banking, and campus onboarding.' },
  ],
};

function renderServices() {
  const readyState = { passport: true, transcripts: true };
  const heroMount = document.getElementById('services-hero-mount');
  const bodyMount = document.getElementById('services-body-mount');

  heroMount.innerHTML = `
    <p class="nos-kicker">[ SERVICES // ADVISORY TRACKS ]</p>
    <h1 class="nos-page-title">Structured higher education advisory from shortlist to arrival.</h1>
    <p class="nos-lead">
      We replace fragmented agency handoffs with a single accountable advisory track covering course selection, applications, scholarships, visa filings, and pre-departure orientation.
    </p>
    <div class="srv-kpi-grid">
      <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="5" data-immediate="true">5</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">CORE ADVISORY TRACKS</p>
      </div>
      <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem;color:var(--nos-accent)"><span class="counter" data-value="99" data-immediate="true">99</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">INDEXED SCHOLARSHIPS</p>
      </div>
      <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="48h" data-immediate="true">48h</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">DIAGNOSTIC TURNAROUND</p>
      </div>
      <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="98%" data-immediate="true">98%</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">VISA APPROVAL ACCURACY</p>
      </div>
    </div>
  `;

  function paintBody() {
    const done = SERVICES_DATA.checklist.filter((c) => readyState[c.id]).length;
    const pct = Math.round((done / SERVICES_DATA.checklist.length) * 100);
    const advice =
      pct >= 80
        ? 'Your file is ready for immediate university application & scholarship submission across our 2026–2027 intake windows.'
        : pct >= 40
          ? 'You have a solid starting base. Book a free diagnostic session so a counselor can close your remaining document gaps.'
          : 'Start early with a 1-on-1 profile planning call—our team will map out your passport, IELTS prep, and academic timeline.';

    bodyMount.innerHTML = `
      <div data-lantern-info="true" class="nos-card spotlight-card">
        <div class="spotlight-glow" aria-hidden="true"></div>
        <div class="spotlight-inner">
          ${SERVICES_DATA.tracks
            .map(
              (s) => `
            <div class="srv-row">
              <div class="srv-thumb">
                <div class="srv-thumb-box">
                  <img src="${s.img}" data-lantern-picture="true" alt="${escapeHtml(s.title)}" loading="lazy" />
                  <div style="pointer-events:none;position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.82),transparent)"></div>
                  <span class="font-mono tabular-nums" style="position:absolute;left:0.75rem;bottom:0.65rem;font-size:0.72rem;font-weight:700;color:#fff">${s.num} ${escapeHtml(s.timeline)}</span>
                </div>
              </div>
              <div class="srv-summary">
                <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted)">
                  <strong style="color:var(--nos-accent)">${s.num}</strong> · ${escapeHtml(s.stage)} · ${escapeHtml(s.timeline)}
                </p>
                <h2 class="font-ndot" style="margin-top:0.4rem;font-size:1.2rem">${escapeHtml(s.title)}</h2>
                <p style="margin-top:0.65rem;font-size:0.875rem;color:var(--nos-text-secondary);line-height:1.6">${escapeHtml(s.summary)}</p>
              </div>
              <div class="srv-deliv">
                <h3 class="font-mono" style="font-size:0.72rem;font-weight:700;color:var(--nos-accent);text-transform:uppercase">[ Included Deliverables ]</h3>
                <ul style="margin-top:0.65rem;display:flex;flex-direction:column;gap:0.5rem;font-size:0.875rem;color:var(--nos-text-secondary)">
                  ${s.deliverables.map((d) => `<li><span style="color:#D71921">✓</span> ${escapeHtml(d)}</li>`).join('')}
                </ul>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div data-lantern-info="true" class="nos-card spotlight-card" style="margin-top:3rem;padding:clamp(1.25rem,3vw,2rem)">
        <div class="spotlight-glow" aria-hidden="true"></div>
        <div class="spotlight-inner srv-readiness-grid">
          <div class="srv-readiness-left">
            <p class="nos-kicker">[ DIAGNOSTIC // READINESS CHECK ]</p>
            <h2 class="nos-section-title">Check what you already have ready before applying.</h2>
            <p style="margin-top:0.5rem;font-size:0.875rem;color:var(--nos-text-secondary)">
              Tick the items you currently hold. Even if you are missing an English score or SOP, our counselors help prepare every pending item on schedule.
            </p>
            <div style="margin-top:1.25rem;display:flex;flex-direction:column;gap:0.6rem">
              ${SERVICES_DATA.checklist
                .map(
                  (c) => `
                <button type="button" data-chk="${c.id}" class="srv-check-btn ${readyState[c.id] ? 'is-checked' : ''}" aria-pressed="${Boolean(readyState[c.id])}">
                  <span class="font-mono" style="font-weight:700;color:${readyState[c.id] ? '#D71921' : 'var(--nos-text-muted)'}">${
                    readyState[c.id] ? '[✓]' : '[ ]'
                  }</span>
                  <div>
                    <p style="font-size:0.875rem;font-weight:600">${escapeHtml(c.label)}</p>
                    <p style="font-size:0.75rem;color:var(--nos-text-muted);margin-top:2px">${escapeHtml(c.tip)}</p>
                  </div>
                </button>`
                )
                .join('')}
            </div>
          </div>

          <div class="nos-card-dashed srv-readiness-right" style="padding:1.5rem">
            <p class="nos-kicker">[ READINESS SCORE ]</p>
            <div style="margin-top:0.5rem;display:flex;align-items:baseline;gap:0.5rem">
              <span class="kpi-glow-num font-ndot tabular-nums" style="font-size:2.3rem">${pct}%</span>
              <span class="font-mono tabular-nums" style="font-size:0.75rem;color:var(--nos-text-muted)">(${done}/${SERVICES_DATA.checklist.length} READY)</span>
            </div>
            <div class="srv-progress-track">
              <div class="srv-progress-fill" style="transform:scaleX(${pct / 100})"></div>
            </div>
            <p style="margin-top:1.15rem;font-size:0.875rem;line-height:1.6;color:var(--nos-text-secondary)">${escapeHtml(advice)}</p>
            <div style="margin-top:1.5rem;padding-top:1rem;border-top:1px dashed var(--nos-border)">
              <a href="../contact/index.html" class="nos-btn nos-btn-red" style="width:100%">Book Readiness Review &rarr;</a>
            </div>
          </div>
        </div>
      </div>

      <div style="margin-top:3.5rem">
        <h2 class="nos-section-title">How Your Application Moves Forward</h2>
        <div class="srv-milestones">
          ${SERVICES_DATA.milestones
            .map(
              (m) => `
            <div data-lantern-info="true" class="nos-card" style="padding:1.4rem">
              <p class="font-mono" style="font-size:0.75rem;font-weight:700;color:var(--nos-accent)">${escapeHtml(m.step)}</p>
              <h3 style="margin-top:0.4rem;font-weight:700">${escapeHtml(m.heading)}</h3>
              <p style="margin-top:0.45rem;font-size:0.875rem;color:var(--nos-text-secondary);line-height:1.55">${escapeHtml(m.detail)}</p>
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div data-lantern-info="true" class="nos-card" style="margin-top:3rem;padding:clamp(1.25rem,3vw,2rem);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1.5rem">
        <div>
          <h2 class="font-ndot" style="font-size:1.3rem">Unsure which intake or scholarship cycle fits your profile?</h2>
          <p style="margin-top:0.3rem;font-size:0.875rem;color:var(--nos-text-secondary)">
            Explore our 99 indexed scholarships or speak directly with an advisor.
          </p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.75rem">
          <a href="../scholarships/index.html" class="nos-btn nos-btn-secondary">99 Scholarships</a>
          <a href="../contact/index.html" class="nos-btn nos-btn-red">Request Assessment &rarr;</a>
        </div>
      </div>
    `;

    bodyMount.querySelectorAll('[data-chk]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const id = btn.dataset.chk;
        readyState[id] = !readyState[id];
        paintBody();
      })
    );
  }

  paintBody();
}

initSiteShell();
renderServices();
initEnhancements();