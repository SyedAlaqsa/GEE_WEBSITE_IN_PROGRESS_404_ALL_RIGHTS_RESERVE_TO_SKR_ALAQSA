import { escapeHtml, initEnhancements, initSiteShell } from '../../shared/site-shell.js';

const ABOUT_DATA = {
  officeImg: 'https://plus.unsplash.com/premium_photo-1683120730432-b5ea74bd9047?auto=format&fit=crop&w=1400&q=80',
  seminarImg: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?auto=format&fit=crop&w=1400&q=80',
  founderImg: '../../assets/images/founder-samir-rahman.jpg',
  founderFallbackImg: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
  placements: [
    'College Board Center #74108', 'Cornell', 'UCL', 'University of Manchester',
    'NYU', 'HKUST', 'University of Melbourne', 'KAIST', 'BUET', 'IUT', 'CUET',
  ],
  education: [
    'MSc, Political Economy & Economic History — The London School of Economics and Political Science (LSE)',
    'BSc, Development Economics, International Development, Political Economy & Area Studies — SOAS, University of London',
  ],
  experience: [
    'Director of Operations, Sunshine Education Group (2011 – Present)',
    'Principal, Sunshine Grammar School (2022 – 2026)',
    'SAT Test Center Supervisor, College Board — Center #74108 (2016 – Present)',
    'Student Counsellor, Sunshine Grammar School (2014 – 2022) — Guided students into Cornell, UCL, Manchester, NYU, HKUST, Melbourne, KAIST, BUET, IUT, and CUET.',
  ],
  delegations: [
    'Delegate, Atlantic Canada FAM Tour — Canadian High Commission (2023)',
    'Delegate, South Asia Education Mission to Australia — Australian High Commission (2018)',
    'Delegate, Austrade High School Mission (South Asia) — Australian High Commission (2017)',
  ],
  certs: [
    'UK Agent & Counsellor Training — Certification Award',
    'Ethical Business Practices in International Student Recruitment',
    'ApplyBoard Counsellor Course — Ireland',
  ],
  principles: [
    {
      title: '01. Transparent Financial & Location Breakdowns',
      detail: 'We present official university locations, living expense baselines, and visa financial proof thresholds upfront before you commit to any application.',
    },
    {
      title: '02. Academic Fit Over Commission Bias',
      detail: 'Whether a public European university or a Russell Group Master’s fits your goals best, our recommendations follow your academic and career ROI.',
    },
    {
      title: '03. Line-by-Line Visa Compliance Audits',
      detail: 'Every statement of purpose, sponsor affidavit, EMGS filing, or UKVI CAS preparation undergoes two independent counselor reviews before submission.',
    },
  ],
  team: [
    {
      name: 'Chittagong Advisory Desk',
      role: 'Headquarters · Admissions & Visa Compliance',
      spec: 'UK, Europe, Canada, USA & Medical Pathways',
      loc: 'House 11, Road 1, Nasirabad Housing Society, Chattogram',
      lang: 'English, Bengali',
      bio: 'Handles complete profile assessments, university offer processing, scholarship applications, and embassy visa file preparation nationwide.',
    },
    {
      name: 'Khulna Regional Desk',
      role: 'Regional Counseling & Document Verification',
      spec: 'Malaysia, Australia, Europe & Undergraduate Pathways',
      loc: 'United Tower, KDA Avenue, Khulna 9100',
      lang: 'English, Bengali',
      bio: 'Provides in-person transcript audits, IELTS planning, guardian budget consultations, and pre-departure orientation briefings.',
    },
    {
      name: 'International Placement Network',
      role: 'University Liaison & Scholarship Strategy',
      spec: '50+ Direct Institutional Agreements Worldwide',
      loc: 'North America, UK, EU, Malaysia & East Asia',
      lang: 'Multi-region partner admissions coordination',
      bio: 'Coordinates direct conditional offer reviews, merit bursary nominations, and arrival transitions across partner universities.',
    },
  ],
};

function renderAbout() {
  document.getElementById('about-hero-mount').innerHTML = `
    <div class="abt-hero-grid">
      <div data-lantern-info="true" class="abt-hero-left" style="display:flex;flex-direction:column;justify-content:center;padding:0.5rem">
        <div style="display:inline-flex;width:fit-content;border-radius:9999px;border:1px solid rgba(215,25,33,0.45);background:var(--nos-accent-soft);padding:0.3rem 0.9rem;font-family:var(--font-mono);font-size:0.72rem;font-weight:600;color:var(--nos-accent);text-transform:uppercase">
          A Concern of Sunshine Education
        </div>
        <h1 class="nos-page-title">About Global Education Expert</h1>
        <p class="nos-lead">
          Global Education Expert is a company of SUNSHINE EDUCATION, a premier foreign education and study abroad consultancy firm based in Bangladesh. We facilitate cross-border higher education pathways across North America, Europe, Australia, and Asia.
        </p>

        <div class="abt-grid-2" style="margin-top:2rem;border-top:1px dashed var(--nos-border);padding-top:1.5rem">
          <div>
            <h2 class="font-mono" style="font-size:0.75rem;font-weight:700;color:var(--nos-accent)">[ OUR MISSION ]</h2>
            <p style="margin-top:0.4rem;font-size:0.875rem;color:var(--nos-text-secondary)">
              Equip every student and family with verified admissions data, scholarship clarity, and disciplined visa preparation.
            </p>
          </div>
          <div>
            <h2 class="font-mono" style="font-size:0.75rem;font-weight:700;color:var(--nos-accent)">[ OUR VISION ]</h2>
            <p style="margin-top:0.4rem;font-size:0.875rem;color:var(--nos-text-secondary)">
              Be the most trusted cross-border higher education partner connecting emerging talent with global universities.
            </p>
          </div>
        </div>
      </div>

      <div class="abt-hero-right">
        <div class="nos-card" style="position:relative;height:100%;overflow:hidden;min-height:280px">
          <img src="${ABOUT_DATA.officeImg}" data-lantern-picture="true" alt="Global Education Expert team" style="width:100%;height:100%;object-fit:cover" />
          <div style="pointer-events:none;position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.85),rgba(0,0,0,0.25),transparent)"></div>
          <div style="position:absolute;left:0;right:0;bottom:0;padding:1.5rem;color:#fff">
            <p class="font-mono" style="font-size:0.72rem;color:#D71921;font-weight:700;text-transform:uppercase">Dedicated Counseling Teams</p>
            <p class="font-ndot" style="font-size:1.15rem;margin-top:0.2rem">Collaborative Student Advisory &amp; Strategy</p>
          </div>
        </div>
      </div>
    </div>

    <div class="abt-kpi-grid">
      <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="500+" data-immediate="true">500+</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">STUDENTS PLACED</p>
      </div>
      <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="850+" data-immediate="true">850+</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">PROGRAMS</p>
      </div>
      <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="98%" data-immediate="true">98%</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">VISA SUCCESS</p>
      </div>
      <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem;color:var(--nos-accent)"><span class="counter" data-value="28" data-immediate="true">28</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">EU COUNTRIES</p>
      </div>
    </div>
  `;

  document.getElementById('about-founder-mount').innerHTML = `
    <div data-lantern-info="true" class="nos-card" style="padding:clamp(1.25rem,3vw,2.5rem)">
      <div class="abt-founder-split">
        <div class="abt-founder-frame">
          <div class="abt-founder-box">
            <img id="founder-portrait-img" src="${ABOUT_DATA.founderImg}" data-lantern-picture="true" alt="Samir Rahman — Founder of Global Education Expert" />
          </div>
          <div class="abt-founder-tag">MSc, LSE · Founder</div>
        </div>

        <div style="min-width:0;flex:1">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:1rem">
            <div>
              <p class="nos-kicker">[ LEADERSHIP // FOUNDER &amp; OWNER ]</p>
              <h2 class="nos-section-title">Samir Rahman</h2>
              <p class="font-mono" style="margin-top:0.3rem;font-size:0.78rem;color:var(--nos-text-secondary)">
                Director of Operations, Sunshine Education Group | Former Principal, Sunshine Grammar School
              </p>
            </div>
            <a href="https://www.linkedin.com/in/sgr1981/" target="_blank" rel="noopener noreferrer" class="nos-btn nos-btn-sm nos-btn-primary">
              Connect on LinkedIn &rarr;
            </a>
          </div>

          <p style="margin-top:1.15rem;font-size:0.92rem;line-height:1.65;color:var(--nos-text-secondary)">
            Samir Rahman has led Sunshine Education’s schools—including Sunshine Grammar School, the oldest international school in Chattogram—and international pathway programs for over 15 years. He has also served as the official College Board SAT Test Center Supervisor at the school since 2016.
          </p>

          <div style="margin-top:1.25rem;border-top:1px dashed var(--nos-border);padding-top:1rem">
            <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted)">AUTHORIZED TEST CENTER &amp; ALUMNI PLACEMENTS</p>
            <div style="margin-top:0.6rem;display:flex;flex-wrap:wrap;gap:0.4rem">
              ${ABOUT_DATA.placements
                .map(
                  (p, i) => `
                <span class="font-mono" style="border-radius:9999px;border:1px solid ${
                  i === 0 ? '#D71921' : 'var(--nos-border)'
                };background:${i === 0 ? 'var(--nos-accent-soft)' : 'var(--nos-surface-alt)'};padding:0.25rem 0.7rem;font-size:11px;font-weight:600">${escapeHtml(p)}</span>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="abt-grid-2" style="margin-top:2rem;border-top:1px dashed var(--nos-border);padding-top:2rem">
        ${[
          { title: 'Education', items: ABOUT_DATA.education },
          { title: 'Leadership & Counselling', items: ABOUT_DATA.experience },
          { title: 'International Delegations', items: ABOUT_DATA.delegations },
          { title: 'Professional Certifications', items: ABOUT_DATA.certs },
        ]
          .map(
            (blk) => `
          <div class="nos-card-dashed" style="padding:1.25rem">
            <h3 class="font-mono" style="font-size:0.75rem;font-weight:700;text-transform:uppercase">${escapeHtml(blk.title)}</h3>
            <ul style="margin-top:0.75rem;padding-top:0.75rem;border-top:1px dashed var(--nos-border);display:flex;flex-direction:column;gap:0.55rem;font-size:0.84rem;color:var(--nos-text-secondary)">
              ${blk.items.map((it) => `<li><span style="color:#D71921">■</span> ${escapeHtml(it)}</li>`).join('')}
            </ul>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;

  document.getElementById('founder-portrait-img').addEventListener('error', function onErr() {
    this.removeEventListener('error', onErr);
    this.src = ABOUT_DATA.founderFallbackImg;
  });

  document.getElementById('about-body-mount').innerHTML = `
    <div class="abt-grid-2">
      <div data-lantern-info="true" class="nos-card" style="padding:1.5rem;display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <p class="nos-kicker">[ GLOBAL STUDY CORRIDORS ]</p>
          <h2 class="nos-section-title">Major Study Destinations</h2>
          <div style="margin-top:1rem;display:flex;flex-direction:column;gap:0.65rem">
            <div class="nos-card-dashed" style="padding:0.85rem 1rem"><p class="font-mono" style="font-size:0.72rem;color:var(--nos-accent);font-weight:600">NORTH AMERICA</p><p style="font-weight:600">United States (USA), Canada</p></div>
            <div class="nos-card-dashed" style="padding:0.85rem 1rem"><p class="font-mono" style="font-size:0.72rem;color:var(--nos-accent);font-weight:600">EUROPE &amp; UK</p><p style="font-weight:600">United Kingdom, EU / Schengen Nations</p></div>
            <div class="nos-card-dashed" style="padding:0.85rem 1rem"><p class="font-mono" style="font-size:0.72rem;color:var(--nos-accent);font-weight:600">ASIA-PACIFIC</p><p style="font-weight:600">Australia, Malaysia</p></div>
          </div>
        </div>
        <div style="margin-top:1.25rem;padding-top:0.85rem;border-top:1px dashed var(--nos-border)">
          <a href="../destinations/index.html" class="font-mono" style="font-size:0.75rem;font-weight:600;color:var(--nos-accent);text-transform:uppercase">Explore University Directories &rarr;</a>
        </div>
      </div>

      <div data-lantern-info="true" class="nos-card" style="padding:1.5rem;display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <p class="nos-kicker">[ STUDY LEVELS ]</p>
          <h2 class="nos-section-title">Academic Programs Handled</h2>
          <ul style="margin-top:1rem;display:flex;flex-direction:column;gap:0.6rem;font-size:0.875rem">
            ${[
              'Pre-University & Foundation / Diploma Programs',
              "Undergraduate Degrees (Bachelor's)",
              "Postgraduate Degrees (Master's, MBA)",
              'Specialized Professional Programs (MBBS, Healthcare)',
              'Research & Doctorate (Ph.D.) Tracks',
            ]
              .map(
                (p, i) =>
                  `<li class="nos-card-dashed" style="padding:0.65rem 1rem"><span class="font-mono" style="color:var(--nos-accent);font-weight:700">0${i + 1}.</span> ${escapeHtml(p)}</li>`
              )
              .join('')}
          </ul>
        </div>
        <div style="margin-top:1.25rem;padding-top:0.85rem;border-top:1px dashed var(--nos-border)">
          <a href="../services/index.html" class="font-mono" style="font-size:0.75rem;font-weight:600;color:var(--nos-accent);text-transform:uppercase">View Services &rarr;</a>
        </div>
      </div>
    </div>

    <div style="margin-top:3.5rem">
      <p class="nos-kicker">[ ADVISORY STANDARDS ]</p>
      <h2 class="nos-section-title">Why students and parents trust our process.</h2>
      <div class="abt-grid-3" style="margin-top:1.5rem">
        ${ABOUT_DATA.principles
          .map(
            (pr) => `
          <div data-lantern-info="true" class="nos-card spotlight-card" style="padding:1.5rem">
            <div class="spotlight-glow" aria-hidden="true"></div>
            <div class="spotlight-inner">
              <h3 style="font-weight:700">${escapeHtml(pr.title)}</h3>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:var(--nos-text-secondary);line-height:1.6">${escapeHtml(pr.detail)}</p>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </div>

    <div style="margin-top:3.5rem">
      <p class="nos-kicker">[ REGIONAL DESKS &amp; SEMINARS ]</p>
      <h2 class="nos-section-title">Meet your regional education consultants.</h2>

      <div data-lantern-info="true" class="nos-card abt-seminar-layout" style="margin-top:1.5rem">
        <div class="abt-sem-img" style="min-height:220px">
          <img src="${ABOUT_DATA.seminarImg}" data-lantern-picture="true" alt="Education workshop" style="width:100%;height:100%;object-fit:cover" />
        </div>
        <div class="abt-sem-body" style="padding:clamp(1.25rem,3vw,2rem);display:flex;flex-direction:column;justify-content:center">
          <p class="nos-kicker">[ UNIVERSITY WORKSHOPS ]</p>
          <h3 class="font-ndot" style="margin-top:0.4rem;font-size:1.3rem">Interactive student seminars connecting applicants directly with global pathways.</h3>
          <p style="margin-top:0.65rem;font-size:0.875rem;color:var(--nos-text-secondary);line-height:1.6">
            Across Chittagong, Khulna, and live virtual halls, our counselors host admission workshops covering SOP writing, scholarship strategy, IELTS readiness, and pre-departure orientation.
          </p>
        </div>
      </div>

      <div class="abt-grid-3" style="margin-top:1.5rem">
        ${ABOUT_DATA.team
          .map(
            (t) => `
          <article data-lantern-info="true" class="nos-card" style="padding:1.5rem;display:flex;flex-direction:column;justify-content:space-between">
            <div>
              <p class="font-mono" style="font-size:0.72rem;color:var(--nos-accent);font-weight:600">${escapeHtml(t.spec)}</p>
              <h3 class="font-ndot" style="margin-top:0.45rem;font-size:1.15rem">${escapeHtml(t.name)}</h3>
              <p class="font-mono" style="font-size:0.75rem;color:var(--nos-text-secondary);margin-top:0.2rem">${escapeHtml(t.role)}</p>
              <p style="margin-top:0.75rem;font-size:0.875rem;color:var(--nos-text-secondary);line-height:1.55">${escapeHtml(t.bio)}</p>
            </div>
            <div style="margin-top:1.15rem;padding-top:0.85rem;border-top:1px dashed var(--nos-border);font-family:var(--font-mono);font-size:0.72rem;color:var(--nos-text-muted)">
              <p>${escapeHtml(t.loc)}</p>
              <p style="margin-top:0.25rem">Languages: ${escapeHtml(t.lang)}</p>
            </div>
          </article>`
          )
          .join('')}
      </div>
    </div>

    <div data-lantern-info="true" class="nos-card" style="margin-top:3rem;padding:clamp(1.5rem,3vw,2.25rem);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1.5rem">
      <div>
        <h2 class="font-ndot" style="font-size:1.35rem">Speak directly with a regional specialist</h2>
        <p style="margin-top:0.35rem;font-size:0.875rem;color:var(--nos-text-secondary)">
          Schedule a 1-on-1 online or in-office consultation at a time that works for your family.
        </p>
      </div>
      <a href="../contact/index.html" class="nos-btn nos-btn-red">Book Free Consultation &rarr;</a>
    </div>
  `;
}

initSiteShell();
renderAbout();
initEnhancements();