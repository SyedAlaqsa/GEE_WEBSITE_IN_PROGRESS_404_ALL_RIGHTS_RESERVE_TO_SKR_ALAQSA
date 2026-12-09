import { escapeHtml, initEnhancements, initSiteShell } from './shared/site-shell.js';

const HOME_DATA = {
  corridors: [
    {
      id: 'malaysia',
      label: 'Malaysia',
      title: 'Malaysia — Transnational Degrees & Affordable Living',
      levels: 'Foundation · Diploma · Undergraduate · Masters',
      intakes: 'February, July & October',
      psw: 'Up to 12 months Graduate Pass & regional hubs',
      img: 'https://images.unsplash.com/photo-1508062878650-88b52897f298?auto=format&fit=crop&w=1400&q=80',
      alt: 'Petronas Twin Towers and Kuala Lumpur skyline in Malaysia',
      partners: ['University of Nottingham Malaysia', 'UCSI University', 'SEGi University', 'Monash University Malaysia'],
      schCount: 4,
      topSch: 'Malaysia Partner University Merit Scholarship',
      tagline: 'Foundation, Diploma, Undergraduate, and Masters pathways with UK & Australian branch campuses.',
      campuses: 34,
    },
    {
      id: 'europe',
      label: 'Europe',
      title: 'Europe — Public & Applied Sciences Universities',
      levels: 'Undergraduate · Masters',
      intakes: 'April (Summer) & October (Winter)',
      psw: '18-month Job Seeker Permit & EU work tracks',
      img: 'https://images.unsplash.com/photo-1587330979470-3595ac045ab0?auto=format&fit=crop&w=1400&q=80',
      alt: 'Brandenburg Gate skyline in Berlin, Germany',
      partners: ['IU International University', 'Munich Business School', 'Wittenborg University', 'Dublin City University'],
      schCount: 12,
      topSch: 'Erasmus Mundus & DAAD Fellowships',
      tagline: 'Partner institutions across Germany, Ireland, Netherlands, Sweden, Finland, Austria, Hungary, and Poland.',
      campuses: 81,
    },
    {
      id: 'uk',
      label: 'UK',
      title: 'United Kingdom — Intensive 1-Year Masters & Graduate Route',
      levels: 'Undergraduate · Masters',
      intakes: 'January, May & September',
      psw: '2-year Graduate Route visa (3 years PhD)',
      img: 'https://images.unsplash.com/photo-1791199898611-1850ec748dd1?auto=format&fit=crop&w=1400&q=80',
      alt: 'Historic Oxford collegiate architecture in the UK',
      partners: ['University College London', 'University of Leeds', 'University of Glasgow', 'Coventry University'],
      schCount: 16,
      topSch: 'Chevening, GREAT & Commonwealth Scholarships',
      tagline: 'Complete a UK Masters in 12 months paired with GREAT, Commonwealth, and Chevening guidance.',
      campuses: 121,
    },
    {
      id: 'canada',
      label: 'Canada',
      title: 'Canada — Co-Op Degrees, Scholarships & PGWP',
      levels: 'Undergraduate · Masters',
      intakes: 'January, May & September',
      psw: 'Up to 3-year Post-Graduation Work Permit (PGWP)',
      img: 'https://images.unsplash.com/photo-1636829504058-2315a3849412?auto=format&fit=crop&w=1400&q=80',
      alt: 'Toronto skyline and autumn university district in Canada',
      partners: ['University of Waterloo', 'University of Ottawa', 'University of Manitoba', 'Memorial University'],
      schCount: 18,
      topSch: 'Study in Canada & Vanier Graduate Scholarship',
      tagline: '47 Undergraduate and Masters university options across Ontario, BC, Alberta, and Atlantic Canada.',
      campuses: 47,
    },
    {
      id: 'australia',
      label: 'Australia',
      title: 'Australia — Group of Eight & Regional Scholarships',
      levels: 'Undergraduate · Masters',
      intakes: 'February, July & November',
      psw: '2–4 year Temporary Graduate Visa (Subclass 485)',
      img: 'https://images.unsplash.com/photo-1786256894376-c6af97240344?auto=format&fit=crop&w=1400&q=80',
      alt: 'Sydney Opera House and harbor in Australia',
      partners: ['University of Sydney', 'UNSW Sydney', 'University of Queensland', 'Deakin University'],
      schCount: 8,
      topSch: 'Australia Awards & Destination Australia',
      tagline: '36 Australian pathways offering merit scholarships, regional benefits, and post-study work rights.',
      campuses: 36,
    },
    {
      id: 'usa',
      label: 'USA',
      title: 'United States — Research Universities & STEM OPT',
      levels: 'Undergraduate · Masters',
      intakes: 'January (Spring) & August (Fall)',
      psw: '12-month OPT + 24-month STEM OPT extension',
      img: 'https://images.unsplash.com/photo-1786723221835-0251595afd1c?auto=format&fit=crop&w=1400&q=80',
      alt: 'Classic American university campus and green quad',
      partners: ['SUNY System', 'Rochester Institute of Technology', 'NYIT', 'Iowa State University'],
      schCount: 25,
      topSch: 'Fulbright Foreign Student & University Merit Awards',
      tagline: '257 US public and private institutions with merit scholarships and F-1 visa coaching.',
      campuses: 257,
    },
  ],
  airportImg: 'https://images.unsplash.com/photo-1767710096520-9246565a9d31?auto=format&fit=crop&w=1400&q=80',
  alumni: [
    {
      name: 'Md. Abdus Samad',
      uni: 'Three Partner European Universities',
      dest: 'Europe (Erasmus Mundus)',
      img: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256247/gee/testimonials/md-abdus-samad.png',
    },
    {
      name: 'Mohammed Kawsar',
      uni: 'Duquesne University',
      dest: 'United States',
      img: 'https://res.cloudinary.com/dlocn6rzb/image/upload/c_crop,x_17,y_24,w_172,h_172/r_max/w_420,h_420,c_scale/v1794988593/gee/success-stories/story-33.png',
    },
    {
      name: 'Syed Nazmus Sadat',
      uni: 'Edinburgh Napier University',
      dest: 'United Kingdom',
      img: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256249/gee/testimonials/syed-nazmus-sadat.png',
    },
    {
      name: 'Syful Islam',
      uni: 'BSBI Berlin',
      dest: 'Europe (Germany)',
      img: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256248/gee/testimonials/syful-islam.png',
    },
    {
      name: 'Fabiha Bushra',
      uni: 'Rostov State Medical University',
      dest: 'Global Medical (MBBS)',
      img: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256246/gee/testimonials/fabiha-bushra.jpg',
    },
  ],
  metrics: [
    { value: '500+', label: 'Students Placed', context: 'Asia, Europe, UK & North America' },
    { value: '850+', label: 'University Programs', context: '6 primary study corridors' },
    { value: '98%', label: 'Visa Success Rate', context: 'Verified compliance audits' },
    { value: '48h', label: 'Initial Profile Review', context: 'Dedicated counselor response' },
  ],
  pillars: [
    {
      num: '01',
      sub: '576+ Universities · 7 Corridors',
      title: 'Study Destinations & University Directories',
      desc: 'Compare accredited universities, city locations, entry pathways, and post-study work rights across Malaysia, UK, Europe, Australia, Canada, and East Asia.',
      action: 'Explore Destinations',
      href: './pages/destinations/index.html',
      span: 'bento-7',
      tags: [
        { label: 'Malaysia', href: './pages/destinations/index.html?region=malaysia' },
        { label: 'UK', href: './pages/destinations/index.html?region=uk' },
        { label: 'Europe', href: './pages/destinations/index.html?region=europe' },
        { label: 'Canada', href: './pages/destinations/index.html?region=canada' },
        { label: 'Australia', href: './pages/destinations/index.html?region=australia' },
        { label: 'USA', href: './pages/destinations/index.html?region=usa' },
      ],
    },
    {
      num: '02',
      sub: '99 Indexed Awards',
      title: 'Scholarships & Government Grants',
      desc: 'Filter government fellowships, Chevening, GREAT, DAAD, Erasmus Mundus, GKS, and institutional merit waivers by country and degree level.',
      action: 'Browse Scholarships',
      href: './pages/scholarships/index.html',
      span: 'bento-5',
    },
    {
      num: '03',
      sub: '5 Structured Tracks',
      title: 'End-to-End Advisory Services',
      desc: 'Dedicated support covering Career Counseling, University Applications, Scholarship Strategy, and Embassy Visa Compliance Audits.',
      action: 'View Services',
      href: './pages/services/index.html',
      span: 'bento-4',
    },
    {
      num: '04',
      sub: 'Admissions & Visas',
      title: 'Verified Student Outcomes',
      desc: 'Review real admissions outcomes, Erasmus Mundus awards, and visa approvals secured by students guided through our process.',
      action: 'Read Student Stories',
      href: './pages/stories/index.html',
      span: 'bento-4',
    },
    {
      num: '05',
      sub: 'Sunshine Education',
      title: 'Leadership & Accreditation',
      desc: 'Led by Samir Rahman (MSc, LSE) with over 15 years in international education, SAT Center #74108 supervision, and diplomatic missions.',
      action: 'Meet Our Leadership',
      href: './pages/about/index.html',
      span: 'bento-4',
    },
    {
      num: '06',
      sub: 'Dhaka · Chattogram · Khulna · Online',
      title: '1-on-1 Profile Diagnostic & Consultation',
      desc: 'Schedule an interactive profile assessment via Google Meet, Zoom, WhatsApp Video, or in person at our regional advisory desks.',
      action: 'Book Free Session',
      href: './pages/contact/index.html',
      span: 'bento-12',
    },
  ],
  partnerLogos: [
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256249/gee/partners/1-university-of-ottawa-320x202.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256250/gee/partners/2-university-of-waterloo-320x202.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256251/gee/partners/3-ryerson-university-320x202.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256252/gee/partners/4-state-university-of-new-york-suny-320x202.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256253/gee/partners/5-nyit-320x202.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256253/gee/partners/6-rochester-institute-of-technology-320x202.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256254/gee/partners/7-university-of-sydney-320x202.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256255/gee/partners/8-university-of-new-south-wales-320x202.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256256/gee/partners/9-uc-320x202.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256256/gee/partners/10-auckland-university-of-technology-320x202.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256257/gee/partners/12-victoria-university-of-wellington-320x202-1.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256258/gee/partners/13-university-of-nottingham-malaysia-320x202-1.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256258/gee/partners/14-ucsi-university-320x202-1.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256259/gee/partners/15-segi-university-320x202.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256260/gee/partners/16-wittenborg-university-of-applied-sciences-320x202.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256261/gee/partners/19-university-west-320x202.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256261/gee/partners/20-international-university-of-applied-sciences-320x202.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256262/gee/partners/21-munich-business-school-320x202-1.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256263/gee/partners/22-berlin-school-of-business-innovation-320x202-1.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256264/gee/partners/25-budapest-metropolitan-university-320x202-1.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256265/gee/partners/26-university-of-information-technology-and-management-in-rzeszow-320x202-1.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256265/gee/partners/27-arcada-university-of-applied-sciences-320x202-1.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256266/gee/partners/28-dublin-city-university-320x202-1.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256267/gee/partners/29-modul-university-320x202-1.png',
    'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256268/gee/partners/30-lcb-320x202-1.png',
  ],
  stages: [
    {
      step: '01',
      duration: 'Within 48 Hours',
      title: 'Academic & Budget Diagnostic',
      detail: 'Evaluate grades, IELTS or SAT scores, and annual budget within 48 hours to lock in realistic country and university targets with transparent tuition math.',
      checks: [
        'Transcript & GPA equivalence review across target countries',
        'Tuition & living-cost comparison tailored to family budget',
        'Curated shortlist of 4–6 reach, match, and safe partner campuses',
      ],
    },
    {
      step: '02',
      duration: 'Weeks 1 – 4',
      title: 'Applications & Scholarship Filing',
      detail: 'Prepare polished statements of purpose, verify academic credentials, and submit university admissions alongside eligible merit or government bursaries.',
      checks: [
        'Structured Statement of Purpose & academic CV editing',
        'Direct university portal filing & admission offer follow-up',
        'Simultaneous Chevening, DAAD, Erasmus, or university bursary submission',
      ],
    },
    {
      step: '03',
      duration: 'Pre-Departure',
      title: 'Visa Compliance Audit & Arrival',
      detail: 'Complete EMGS, UKVI CAS, German APS, or study-permit financial checks, credibility mock interviews, housing booking, and pre-departure briefing.',
      checks: [
        'Two-tier line-by-line sponsor bank & affidavit compliance audit',
        '1-on-1 embassy & university credibility mock interviews',
        'Airport pickup coordination, student housing & local banking setup',
      ],
    },
  ],
};

function renderHome() {
  let activeCorridorId = 'malaysia';
  let alumniIdx = 0;
  let pfLevel = 'Undergraduate';
  let pfGoal = 'scholarships';
  let pfRegion = 'any';
  let stageIdx = 0;

  const heroEl = document.getElementById('home-hero-section');
  const bentoEl = document.getElementById('home-bento-section');
  const roadmapEl = document.getElementById('home-roadmap-section');
  const ctaEl = document.getElementById('home-cta-section');

  const getCorridor = (id) =>
    HOME_DATA.corridors.find((c) => c.id === id) || HOME_DATA.corridors[0];

  function resolvePfCorridor() {
    if (pfRegion !== 'any') {
      if ((pfLevel === 'Foundation' || pfLevel === 'Diploma') && pfRegion !== 'malaysia') {
        return 'malaysia';
      }
      return pfRegion;
    }
    if (pfLevel === 'Foundation' || pfLevel === 'Diploma') return 'malaysia';
    if (pfGoal === 'affordable') return 'europe';
    if (pfGoal === 'fast-visa') return 'malaysia';
    if (pfGoal === 'post-study') return 'canada';
    return pfLevel === 'Masters' ? 'uk' : 'australia';
  }

  function paintHero() {
    const activeC = getCorridor(activeCorridorId);
    const activeA = HOME_DATA.alumni[alumniIdx % HOME_DATA.alumni.length];
    const pfId = resolvePfCorridor();
    const pfC = getCorridor(pfId);
    const fallbackWarn =
      pfRegion !== 'any' && pfRegion !== 'malaysia' && (pfLevel === 'Foundation' || pfLevel === 'Diploma');

    heroEl.innerHTML = `
      <div class="home-hero-grid">
        <div data-lantern-info="true" class="home-hero-left" style="border-radius:1.5rem;padding:0.5rem">
          <div class="home-badge-pill">
            <span class="nos-red-dot"></span>
            <span>MY · EU · UK · CA · AU · US</span>
          </div>

          <h1 class="home-hero-title">Your Global Campus Awaits – Study Abroad with Experts</h1>
          <p class="nos-lead">
            From university shortlisting, IELTS preparation, and merit scholarships to embassy visa approval, Global Education Expert guides international students every step of the way.
          </p>

          <div class="nos-card home-corridor-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap">
              <span class="font-mono" style="font-size:0.75rem;color:var(--nos-text-muted)">[ LIVE CORRIDOR PREVIEW ]</span>
              <a href="./pages/destinations/index.html?region=${activeC.id}" class="font-mono" style="font-size:0.75rem;font-weight:600;color:var(--nos-accent);text-transform:uppercase">
                Open ${escapeHtml(activeC.label)} &rarr;
              </a>
            </div>
            <div class="home-corridor-tabs">
              ${HOME_DATA.corridors
                .map(
                  (c) => `
                  <button type="button" data-corridor="${c.id}" class="home-pill-btn ${
                    c.id === activeCorridorId ? 'is-active' : ''
                  }">${escapeHtml(c.label)}</button>`
                )
                .join('')}
            </div>
            <div class="home-corridor-meta">
              <span>Intakes: <strong style="color:var(--nos-text)">${escapeHtml(activeC.intakes)}</strong></span>
              <span style="color:var(--nos-accent);font-weight:600">${escapeHtml(activeC.psw)}</span>
            </div>
          </div>

          <div class="home-cta-row">
            <a href="./pages/contact/index.html" class="nos-btn nos-btn-red">Book Free Consultation &rarr;</a>
            <a href="./pages/destinations/index.html" class="nos-btn nos-btn-secondary">Explore 576+ Universities</a>
          </div>
        </div>

        <div class="home-hero-right">
          <div class="home-collage-grid">
            <div class="nos-card home-collage-main home-photo-card">
              <img src="${activeC.img}" data-lantern-picture="true" alt="${escapeHtml(activeC.alt)}" />
              <div class="home-photo-scrim"></div>
              <div class="home-photo-caption">
                <p class="font-mono" style="font-size:0.75rem;color:#D71921;font-weight:600;text-transform:uppercase">${escapeHtml(activeC.label)}</p>
                <p style="font-weight:700;margin-top:4px">${escapeHtml(activeC.title)}</p>
                <p class="font-mono" style="font-size:0.72rem;color:#d4d4d8;margin-top:2px">${escapeHtml(activeC.levels)}</p>
              </div>
            </div>

            <div class="home-collage-side">
              <div class="nos-card home-photo-card" style="flex:1 1 auto;min-height:170px">
                <img src="${HOME_DATA.airportImg}" data-lantern-picture="true" alt="International student departure terminal" />
                <div class="home-photo-scrim"></div>
                <div class="home-photo-caption">
                  <p class="font-mono" style="font-size:0.7rem;color:#D71921;font-weight:600;text-transform:uppercase">Departure Ready</p>
                  <p class="font-ndot" style="font-size:1.05rem;margin-top:2px">98% Visa Success</p>
                </div>
              </div>

              <div data-lantern-info="true" class="nos-card home-alumni-widget">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span class="font-mono" style="font-size:11px;font-weight:600;color:var(--nos-accent)">[ OUTCOME ]</span>
                  <div class="home-alumni-nav">
                    <button type="button" id="home-alumni-prev" class="home-icon-btn" aria-label="Previous alumni">&lsaquo;</button>
                    <button type="button" id="home-alumni-next" class="home-icon-btn" aria-label="Next alumni">&rsaquo;</button>
                  </div>
                </div>
                <a href="./pages/stories/index.html" class="home-alumni-btn">
                  <div class="home-avatar">
                    <img src="${activeA.img}" data-lantern-picture="true" alt="${escapeHtml(activeA.name)}" />
                  </div>
                  <div style="min-width:0;flex:1">
                    <p style="font-size:0.8rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(activeA.name)}</p>
                    <p class="font-mono" style="font-size:0.7rem;color:var(--nos-accent);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(activeA.uni)}</p>
                    <p style="font-size:0.7rem;color:var(--nos-text-muted)">${escapeHtml(activeA.dest)}</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div data-lantern-info="true" class="nos-card spotlight-card home-metrics-strip">
        <div class="spotlight-glow" aria-hidden="true"></div>
        ${HOME_DATA.metrics
          .map(
            (m) => `
          <div class="home-metric-cell spotlight-inner">
            <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:clamp(1.75rem,3vw,2.35rem)">
              <span class="counter" data-value="${escapeHtml(m.value)}" data-immediate="true">${escapeHtml(m.value)}</span>
            </p>
            <p class="font-mono" style="font-size:0.75rem;font-weight:600;text-transform:uppercase;margin-top:0.25rem">${escapeHtml(m.label)}</p>
            <p style="font-size:0.75rem;color:var(--nos-text-muted);margin-top:0.2rem">${escapeHtml(m.context)}</p>
          </div>`
          )
          .join('')}
      </div>

      <div data-lantern-info="true" class="nos-card spotlight-card home-pathfinder">
        <div class="spotlight-glow" aria-hidden="true"></div>
        <div class="spotlight-inner home-pf-grid">
          <div class="home-pf-left">
            <p class="nos-kicker">[ PATHFINDER // WIDGET_01 ]</p>
            <h2 class="nos-section-title">Find your best-fit destination &amp; scholarship track.</h2>
            <p style="margin-top:0.5rem;font-size:0.875rem;color:var(--nos-text-secondary)">
              Select your target degree level, priority objective, and region preference to preview matched institutions.
            </p>

            <div style="margin-top:1.5rem">
              <p class="font-mono" style="font-size:0.75rem;font-weight:600;color:var(--nos-text-muted)">01 // DESIRED DEGREE LEVEL</p>
              <div style="margin-top:0.5rem;display:flex;flex-wrap:wrap;gap:0.45rem">
                ${['Foundation', 'Diploma', 'Undergraduate', 'Masters']
                  .map(
                    (lvl) => `
                  <button type="button" data-pf-level="${lvl}" class="home-pill-btn ${
                      lvl === pfLevel ? 'is-active' : ''
                    }">${lvl}</button>`
                  )
                  .join('')}
              </div>
            </div>

            <div style="margin-top:1.25rem">
              <p class="font-mono" style="font-size:0.75rem;font-weight:600;color:var(--nos-text-muted)">02 // PRIMARY STUDENT PRIORITY</p>
              <div class="home-pf-goals">
                ${[
                  { id: 'affordable', label: 'Tuition Value & Public EU', hint: 'Cost-effective' },
                  { id: 'fast-visa', label: 'Streamlined Visa & Pathway', hint: 'Rapid intake' },
                  { id: 'post-study', label: 'Post-Study Work & PR', hint: '2–4 yr permits' },
                  { id: 'scholarships', label: 'Merit & Gov Scholarships', hint: 'Fellowships' },
                ]
                  .map(
                    (g) => `
                  <button type="button" data-pf-goal="${g.id}" class="home-goal-btn ${
                      g.id === pfGoal ? 'is-active' : ''
                    }">
                    <span style="font-size:0.75rem;font-weight:600">${g.label}</span>
                    <span class="font-mono" style="font-size:10px;text-transform:uppercase;color:var(--nos-text-muted)">${g.hint}</span>
                  </button>`
                  )
                  .join('')}
              </div>
            </div>

            <div style="margin-top:1.25rem">
              <p class="font-mono" style="font-size:0.75rem;font-weight:600;color:var(--nos-text-muted)">03 // REGION PREFERENCE</p>
              <div style="margin-top:0.5rem;display:flex;flex-wrap:wrap;gap:0.4rem">
                ${[
                  { id: 'any', label: 'Auto-Match' },
                  ...HOME_DATA.corridors.slice(0, 5).map((c) => ({ id: c.id, label: c.label })),
                ]
                  .map(
                    (r) => `
                  <button type="button" data-pf-region="${r.id}" class="home-pill-btn ${
                      r.id === pfRegion ? 'is-active' : ''
                    }" style="${r.id === pfRegion ? 'background:#D71921;border-color:#D71921;color:#fff' : ''}">${r.label}</button>`
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <div data-lantern-info="true" class="nos-card-dashed home-pf-right home-pf-output">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px dashed var(--nos-border);padding-bottom:0.8rem">
                <span class="font-mono" style="font-size:0.75rem;font-weight:600">RECOMMENDED</span>
                <span class="font-mono tabular-nums" style="font-size:0.75rem;font-weight:600;color:var(--nos-accent)">${pfC.campuses}+ Campuses</span>
              </div>
              <h3 class="font-ndot" style="margin-top:1rem;font-size:1.25rem">${escapeHtml(pfC.label)} · ${escapeHtml(pfLevel)}</h3>
              <p style="margin-top:0.45rem;font-size:0.78rem;color:var(--nos-text-secondary)">${escapeHtml(pfC.tagline)}</p>
              ${
                fallbackWarn
                  ? '<p class="font-mono" style="margin-top:0.6rem;font-size:0.72rem;color:#D71921">Foundation & Diploma tracks route through Malaysia’s pathway campuses.</p>'
                  : ''
              }
              <dl style="margin-top:1rem;border-top:1px dashed var(--nos-border);border-bottom:1px dashed var(--nos-border);padding:0.85rem 0;display:flex;flex-direction:column;gap:0.5rem;font-size:0.75rem">
                <div style="display:flex;justify-content:space-between;gap:0.5rem">
                  <dt class="font-mono" style="color:var(--nos-text-muted)">INTAKES</dt>
                  <dd style="font-weight:600;text-align:right">${escapeHtml(pfC.intakes)}</dd>
                </div>
                <div style="display:flex;justify-content:space-between;gap:0.5rem">
                  <dt class="font-mono" style="color:var(--nos-text-muted)">POST-STUDY</dt>
                  <dd style="text-align:right;color:var(--nos-text-secondary)">${escapeHtml(pfC.psw)}</dd>
                </div>
                <div style="display:flex;justify-content:space-between;gap:0.5rem">
                  <dt class="font-mono" style="color:var(--nos-text-muted)">SCHOLARSHIPS</dt>
                  <dd class="font-mono tabular-nums" style="font-weight:600;color:var(--nos-accent)">${pfC.schCount} Indexed</dd>
                </div>
              </dl>
              <p style="margin-top:0.85rem;font-size:0.78rem;font-weight:600">Top Track: ${escapeHtml(pfC.topSch)}</p>
              <ul style="margin-top:0.6rem;display:flex;flex-direction:column;gap:0.35rem;font-size:0.78rem;color:var(--nos-text-secondary)">
                ${pfC.partners.map((p) => `<li><span style="color:#D71921">■</span> ${escapeHtml(p)}</li>`).join('')}
              </ul>
            </div>

            <div style="margin-top:1.5rem;display:flex;flex-wrap:wrap;gap:0.6rem">
              <a href="./pages/destinations/index.html?region=${pfC.id}" class="nos-btn nos-btn-sm nos-btn-primary" style="flex:1 1 auto">Explore ${escapeHtml(pfC.label)} &rarr;</a>
              <a href="./pages/contact/index.html" class="nos-btn nos-btn-sm nos-btn-secondary">Book Session</a>
            </div>
          </div>
        </div>
      </div>
    `;

    heroEl.querySelectorAll('[data-corridor]').forEach((btn) =>
      btn.addEventListener('click', () => {
        activeCorridorId = btn.dataset.corridor;
        paintHero();
      })
    );
    document.getElementById('home-alumni-prev')?.addEventListener('click', () => {
      alumniIdx = (alumniIdx - 1 + HOME_DATA.alumni.length) % HOME_DATA.alumni.length;
      paintHero();
    });
    document.getElementById('home-alumni-next')?.addEventListener('click', () => {
      alumniIdx = (alumniIdx + 1) % HOME_DATA.alumni.length;
      paintHero();
    });
    heroEl.querySelectorAll('[data-pf-level]').forEach((btn) =>
      btn.addEventListener('click', () => {
        pfLevel = btn.dataset.pfLevel;
        paintHero();
      })
    );
    heroEl.querySelectorAll('[data-pf-goal]').forEach((btn) =>
      btn.addEventListener('click', () => {
        pfGoal = btn.dataset.pfGoal;
        paintHero();
      })
    );
    heroEl.querySelectorAll('[data-pf-region]').forEach((btn) =>
      btn.addEventListener('click', () => {
        pfRegion = btn.dataset.pfRegion;
        paintHero();
      })
    );
  }

  function paintBentoAndCta() {
    const row1 = HOME_DATA.partnerLogos.slice(0, 13);
    const row2 = HOME_DATA.partnerLogos.slice(13);

    bentoEl.innerHTML = `
      <div class="reveal" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1rem">
        <div style="max-width:42rem">
          <p class="nos-kicker">[ MODULES // ADVISORY WORKSPACES ]</p>
          <h2 class="nos-section-title">Every stage of your study abroad journey in dedicated modules.</h2>
        </div>
        <p class="font-mono" style="max-width:22rem;font-size:0.75rem;color:var(--nos-text-muted)">
          Regional admissions directories, scholarship registries, visa compliance workflows, and verified placements.
        </p>
      </div>

      <div class="home-bento-grid">
        ${HOME_DATA.pillars
          .map(
            (p) => `
          <article data-lantern-info="true" class="nos-card spotlight-card home-bento-card ${p.span} reveal">
            <div class="spotlight-glow" aria-hidden="true"></div>
            <div class="spotlight-inner" style="display:flex;flex-direction:column;justify-content:space-between">
              <div>
                <p class="font-mono" style="font-size:0.72rem;font-weight:600;color:var(--nos-text-muted)">[ ${p.num} // ${escapeHtml(p.sub)} ]</p>
                <h3 style="margin-top:0.85rem;font-size:1.15rem;font-weight:700">${escapeHtml(p.title)}</h3>
                <p style="margin-top:0.6rem;font-size:0.875rem;line-height:1.6;color:var(--nos-text-secondary)">${escapeHtml(p.desc)}</p>
                ${
                  p.tags
                    ? `<div style="margin-top:1rem;display:flex;flex-wrap:wrap;gap:0.4rem">
                        ${p.tags
                          .map(
                            (t) =>
                              `<a href="${t.href}" class="home-pill-btn" style="display:inline-flex;align-items:center">${escapeHtml(t.label)}</a>`
                          )
                          .join('')}
                      </div>`
                    : ''
                }
              </div>
              <div style="margin-top:1.35rem;padding-top:0.9rem;border-top:1px dashed var(--nos-border)">
                <a href="${p.href}" class="font-mono" style="font-size:0.75rem;font-weight:600;text-transform:uppercase;color:var(--nos-accent)">${escapeHtml(p.action)} &rarr;</a>
              </div>
            </div>
          </article>`
          )
          .join('')}
      </div>

      <div data-lantern-info="true" class="nos-card reveal" style="margin-top:2.5rem;padding:1.75rem">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1rem">
          <div>
            <p class="nos-kicker">[ PARTNER NETWORK // HOVER TO PAUSE ]</p>
            <h3 class="nos-section-title" style="font-size:1.35rem">Official Global University Partners (25)</h3>
          </div>
          <a href="./pages/partners/index.html" class="nos-btn nos-btn-sm nos-btn-secondary">View All 25 Partners &rarr;</a>
        </div>

        <div class="home-marquee-wrap">
          <div class="home-marquee-track">
            ${[...row1, ...row1]
              .map(
                (src) =>
                  `<a href="./pages/partners/index.html" class="home-logo-tile"><img src="${src}" data-lantern-picture="true" alt="Partner University" loading="lazy" /></a>`
              )
              .join('')}
          </div>
          <div class="home-marquee-track-rev">
            ${[...row2, ...row2]
              .map(
                (src) =>
                  `<a href="./pages/partners/index.html" class="home-logo-tile"><img src="${src}" data-lantern-picture="true" alt="Partner University" loading="lazy" /></a>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    ctaEl.innerHTML = `
      <div data-lantern-info="true" class="nos-card spotlight-card reveal" style="padding:clamp(1.5rem,3vw,2.25rem)">
        <div class="spotlight-glow" aria-hidden="true"></div>
        <div class="spotlight-inner home-cta-grid">
          <div class="home-cta-left">
            <p class="nos-kicker">[ START APPLICATION // 2026–2027 INTAKES ]</p>
            <h2 class="nos-section-title">Speak directly with a GEX counselor online or in person.</h2>
            <p style="margin-top:0.75rem;font-size:0.875rem;color:var(--nos-text-secondary);max-width:36rem">
              Consultations are conducted via Google Meet, Zoom, WhatsApp Video, or by appointment at our regional offices.
            </p>
            <div style="margin-top:1.5rem;display:flex;flex-wrap:wrap;gap:0.75rem">
              <a href="./pages/contact/index.html" class="nos-btn nos-btn-red">Book Free Consultation &rarr;</a>
              <a href="./pages/scholarships/index.html" class="nos-btn nos-btn-secondary">Scholarship Eligibility</a>
            </div>
          </div>

          <div class="nos-card-dashed home-cta-right" style="padding:1.25rem;font-size:0.8rem;display:flex;flex-direction:column;gap:0.75rem">
            <div>
              <p class="font-mono" style="font-weight:700;text-transform:uppercase">Phone &amp; WhatsApp Lines</p>
              <p style="margin-top:0.25rem;color:var(--nos-text-secondary)">Chittagong &amp; Dhaka: <a href="tel:+8801717149453" class="font-mono">+880 1717149453</a></p>
              <p style="color:var(--nos-text-secondary)">Khulna: <a href="tel:+8801686395927" class="font-mono">+880 1686395927</a></p>
            </div>
            <div style="border-top:1px dashed var(--nos-border);padding-top:0.65rem">
              <p class="font-mono" style="font-weight:700;text-transform:uppercase">Email</p>
              <a href="mailto:info.globaleduexp@gmail.com" class="font-mono" style="color:var(--nos-accent)">info.globaleduexp@gmail.com</a>
            </div>
            <div style="border-top:1px dashed var(--nos-border);padding-top:0.65rem">
              <p class="font-mono" style="font-weight:700;text-transform:uppercase">Chattogram HQ</p>
              <p style="color:var(--nos-text-secondary)">House 11, Road 1, Nasirabad Housing Society, Chattogram</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function paintRoadmap() {
    const st = HOME_DATA.stages[stageIdx];
    roadmapEl.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1rem">
        <div>
          <p class="nos-kicker">[ WORKFLOW // ADMISSIONS ROADMAP ]</p>
          <h2 class="nos-section-title">Three disciplined stages from profile review to arrival.</h2>
        </div>
        <a href="./pages/services/index.html" class="font-mono" style="font-size:0.75rem;font-weight:600;color:var(--nos-accent);text-transform:uppercase">
          Full Process &amp; Readiness Check &rarr;
        </a>
      </div>

      <div class="home-roadmap-grid">
        <div class="home-roadmap-tabs" style="display:flex;flex-direction:column;gap:0.75rem">
          ${HOME_DATA.stages
            .map(
              (item, idx) => `
            <button type="button" data-stage-idx="${idx}" class="home-stage-btn ${
                idx === stageIdx ? 'is-active' : ''
              }">
              <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.72rem">
                <span style="color:#D71921;font-weight:700">STAGE ${item.step}</span>
                <span style="opacity:0.8">${escapeHtml(item.duration)}</span>
              </div>
              <p style="margin-top:0.4rem;font-weight:700">${escapeHtml(item.title)}</p>
            </button>`
            )
            .join('')}
        </div>

        <div data-lantern-info="true" class="nos-card home-roadmap-panel" style="padding:1.75rem;display:flex;flex-direction:column;justify-content:space-between">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px dashed var(--nos-border);padding-bottom:0.85rem;font-family:var(--font-mono);font-size:0.75rem">
              <span style="color:var(--nos-accent);font-weight:700">STAGE ${st.step} // ${escapeHtml(st.duration)}</span>
              <span style="color:var(--nos-text-muted)">COUNSELOR GUIDED</span>
            </div>
            <h3 class="font-ndot" style="margin-top:1.1rem;font-size:1.35rem">${escapeHtml(st.title)}</h3>
            <p style="margin-top:0.75rem;font-size:0.95rem;line-height:1.65;color:var(--nos-text-secondary)">${escapeHtml(st.detail)}</p>
            <ul style="margin-top:1.25rem;padding-top:1rem;border-top:1px dashed var(--nos-border);display:flex;flex-direction:column;gap:0.65rem;font-size:0.875rem;color:var(--nos-text-secondary)">
              ${st.checks.map((c) => `<li><span style="color:#D71921">✓</span> ${escapeHtml(c)}</li>`).join('')}
            </ul>
          </div>
          <div style="margin-top:1.75rem;display:flex;flex-wrap:wrap;gap:0.75rem">
            <a href="./pages/contact/index.html" class="nos-btn nos-btn-sm nos-btn-red">Start Stage ${st.step} &rarr;</a>
            <a href="./pages/services/index.html" class="nos-btn nos-btn-sm nos-btn-secondary">Readiness Check</a>
          </div>
        </div>
      </div>
    `;

    roadmapEl.querySelectorAll('[data-stage-idx]').forEach((btn) =>
      btn.addEventListener('click', () => {
        stageIdx = Number(btn.dataset.stageIdx);
        paintRoadmap();
      })
    );
  }

  paintHero();
  paintBentoAndCta();
  paintRoadmap();
}

initSiteShell();
renderHome();
initEnhancements();