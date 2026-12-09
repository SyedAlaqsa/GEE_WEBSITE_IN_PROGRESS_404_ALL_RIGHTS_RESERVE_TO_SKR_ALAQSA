import { submitPartnerInquiry } from '../../shared/firebase-client.js';
import { escapeHtml, initEnhancements, initSiteShell } from '../../shared/site-shell.js';

const OFFICIAL_PARTNERS = [
  {
    id: 'university-of-ottawa',
    name: 'University of Ottawa',
    city: 'Ottawa, Ontario',
    country: 'Canada',
    region: 'canada-usa',
    regionLabel: 'Canada & USA',
    institutionType: 'Public Research University',
    flagshipPrograms: 'Software Engineering, Public Policy, Health Sciences, Business',
    intakes: 'January, May & September',
    overview: 'World-renowned bilingual public research institution in Canada’s capital offering extensive paid co-op terms and PGWP pathways.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256249/gee/partners/1-university-of-ottawa-320x202.png',
    destinationTarget: 'canada',
  },
  {
    id: 'university-of-waterloo',
    name: 'University of Waterloo',
    city: 'Waterloo, Ontario',
    country: 'Canada',
    region: 'canada-usa',
    regionLabel: 'Canada & USA',
    institutionType: 'Public Research University',
    flagshipPrograms: 'Computer Science, Engineering, Co-op Mathematics, Data Science',
    intakes: 'January, May & September',
    overview: 'Canada’s leading innovation and engineering hub operating the largest post-secondary co-op employment network worldwide.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256250/gee/partners/2-university-of-waterloo-320x202.png',
    destinationTarget: 'canada',
  },
  {
    id: 'ryerson-university',
    name: 'Ryerson University',
    city: 'Toronto, Ontario',
    country: 'Canada',
    region: 'canada-usa',
    regionLabel: 'Canada & USA',
    institutionType: 'Public Urban University (Toronto Metropolitan University)',
    flagshipPrograms: 'Business Management, Media, Engineering, Computer Science',
    intakes: 'January & September',
    overview: 'Career-focused downtown Toronto campus connecting students directly with Canadian tech, finance, and creative industry internships.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256251/gee/partners/3-ryerson-university-320x202.png',
    destinationTarget: 'canada',
  },
  {
    id: 'suny',
    name: 'State University of New York SUNY',
    city: 'New York State Campuses (incl. Oswego, Buffalo, Stony Brook)',
    country: 'United States',
    region: 'canada-usa',
    regionLabel: 'Canada & USA',
    institutionType: 'Public University System',
    flagshipPrograms: 'Biochemistry, Engineering, Computer Science, Business Analytics',
    intakes: 'January (Spring) & August (Fall)',
    overview: 'New York’s comprehensive public university network offering competitive US tuition rates, merit scholarships, and STEM OPT access.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256252/gee/partners/4-state-university-of-new-york-suny-320x202.png',
    destinationTarget: 'usa',
  },
  {
    id: 'nyit',
    name: 'NYIT',
    city: 'New York City & Long Island, NY',
    country: 'United States',
    region: 'canada-usa',
    regionLabel: 'Canada & USA',
    institutionType: 'New York Institute of Technology',
    flagshipPrograms: 'Data Science, Cybersecurity, Architecture, MBA',
    intakes: 'January & September',
    overview: 'Career-oriented technological institution in Manhattan and Old Westbury specializing in STEM, architecture, and graduate management.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256253/gee/partners/5-nyit-320x202.png',
    destinationTarget: 'usa',
  },
  {
    id: 'rochester-institute-of-technology',
    name: 'Rochester Institute of Technology',
    city: 'Rochester, New York',
    country: 'United States',
    region: 'canada-usa',
    regionLabel: 'Canada & USA',
    institutionType: 'Private Research University (RIT)',
    flagshipPrograms: 'Cybersecurity, Game Design, Industrial Engineering, Computing',
    intakes: 'January & August',
    overview: 'Globally recognized US STEM and design university combining rigorous applied labs with required paid co-op work placements.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256253/gee/partners/6-rochester-institute-of-technology-320x202.png',
    destinationTarget: 'usa',
  },
  {
    id: 'university-of-sydney',
    name: 'University of Sydney',
    city: 'Sydney, New South Wales',
    country: 'Australia',
    region: 'australia-nz',
    regionLabel: 'Australia & New Zealand',
    institutionType: 'Group of Eight Public University',
    flagshipPrograms: 'Mechanical Engineering, Data Science, Commerce, Public Health',
    intakes: 'February & July',
    overview: 'Australia’s oldest Group of Eight university ranked globally for graduate employability, engineering, and health research.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256254/gee/partners/7-university-of-sydney-320x202.png',
    destinationTarget: 'australia',
  },
  {
    id: 'unsw-sydney',
    name: 'University of New South Wales',
    city: 'Sydney, New South Wales',
    country: 'Australia',
    region: 'australia-nz',
    regionLabel: 'Australia & New Zealand',
    institutionType: 'Group of Eight Public University (UNSW Sydney)',
    flagshipPrograms: 'Software Engineering, Renewable Energy, Finance, Architecture',
    intakes: 'February, May & September (Tri-semester)',
    overview: 'Flagship Australian research powerhouse in Kensington, Sydney offering merit scholarships and strong STEM industry partnerships.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256255/gee/partners/8-university-of-new-south-wales-320x202.png',
    destinationTarget: 'australia',
  },
  {
    id: 'university-of-canberra',
    name: 'UC (University of Canberra)',
    city: 'Canberra, ACT',
    country: 'Australia',
    region: 'australia-nz',
    regionLabel: 'Australia & New Zealand',
    institutionType: 'Public University · Regional Post-Study Advantage',
    flagshipPrograms: 'IT, Nursing, Business, Government & Policy, Design',
    intakes: 'February & July',
    overview: 'Modern public university in Australia’s capital eligible for extended regional Subclass 485 post-study work rights and merit bursaries.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256256/gee/partners/9-uc-320x202.png',
    destinationTarget: 'australia',
  },
  {
    id: 'auckland-university-of-technology',
    name: 'Auckland University of Technology',
    city: 'Auckland',
    country: 'New Zealand',
    region: 'australia-nz',
    regionLabel: 'Australia & New Zealand',
    institutionType: 'Public University (AUT)',
    flagshipPrograms: 'Engineering, Computer Science, Hospitality, Health Sciences',
    intakes: 'February & July',
    overview: 'New Zealand’s leading technology-driven modern university situated in downtown Auckland with workplace-integrated degree tracks.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256256/gee/partners/10-auckland-university-of-technology-320x202.png',
    destinationTarget: 'australia',
  },
  {
    id: 'victoria-university-of-wellington',
    name: 'Victoria University of Wellington',
    city: 'Wellington',
    country: 'New Zealand',
    region: 'australia-nz',
    regionLabel: 'Australia & New Zealand',
    institutionType: 'Public Research University',
    flagshipPrograms: 'Law, Public Policy, Architecture, Data Science, Commerce',
    intakes: 'February & July',
    overview: 'Historic New Zealand capital-city institution recognized for top-tier research output and international undergraduate/postgraduate scholarships.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256257/gee/partners/12-victoria-university-of-wellington-320x202-1.png',
    destinationTarget: 'australia',
  },
  {
    id: 'university-of-nottingham-malaysia',
    name: 'University of Nottingham Malaysia',
    city: 'Semenyih, Selangor',
    country: 'Malaysia',
    region: 'malaysia',
    regionLabel: 'Malaysia',
    institutionType: 'UK Russell Group Branch Campus',
    flagshipPrograms: 'Mechanical Engineering, Computer Science, Pharmacy, Business',
    intakes: 'February, July & September',
    overview: 'Full British Russell Group branch campus awarding identical University of Nottingham UK degrees with lower Malaysian living costs.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256258/gee/partners/13-university-of-nottingham-malaysia-320x202-1.png',
    destinationTarget: 'malaysia',
  },
  {
    id: 'ucsi-university',
    name: 'UCSI University',
    city: 'Cheras, Kuala Lumpur',
    country: 'Malaysia',
    region: 'malaysia',
    regionLabel: 'Malaysia',
    institutionType: 'Private Premier University',
    flagshipPrograms: 'Engineering, Pharmacy, Medicine, Hospitality, Business',
    intakes: 'January, May & September',
    overview: 'QS-ranked private Malaysian university featuring Malaysia’s largest university-industry Co-op internship placement program.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256258/gee/partners/14-ucsi-university-320x202-1.png',
    destinationTarget: 'malaysia',
  },
  {
    id: 'segi-university',
    name: 'SEGi University',
    city: 'Kota Damansara, Selangor',
    country: 'Malaysia',
    region: 'malaysia',
    regionLabel: 'Malaysia',
    institutionType: 'Private University & Colleges Network',
    flagshipPrograms: 'Foundation, Computer Science, International Business, Hospitality, Engineering',
    intakes: 'January, May & September',
    overview: 'Multi-campus Malaysian university offering accessible Foundation, Diploma, Degree, and dual-award UK pathways with merit scholarships.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256259/gee/partners/15-segi-university-320x202.png',
    destinationTarget: 'malaysia',
  },
  {
    id: 'wittenborg-university',
    name: 'Wittenborg University of Applied Sciences',
    city: 'Apeldoorn & Amsterdam',
    country: 'Netherlands',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'Boutique Business University of Applied Sciences',
    flagshipPrograms: 'International Business Administration, Entrepreneurship, Hospitality, MBA',
    intakes: '6 Entry Blocks Yearly (Feb, Mar, May, Aug, Oct, Nov)',
    overview: '100% English-taught Dutch university of applied sciences offering flexible six-intake admissions and EU post-study orientation visas.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256260/gee/partners/16-wittenborg-university-of-applied-sciences-320x202.png',
    destinationTarget: 'europe',
  },
  {
    id: 'university-west',
    name: 'University West',
    city: 'Trollhättan',
    country: 'Sweden',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'Public University',
    flagshipPrograms: 'Robotics & Automation, Manufacturing Engineering, IT, International Business',
    intakes: 'January & August/September',
    overview: 'Swedish public university pioneering Work-Integrated Learning (WIL) in advanced manufacturing, robotics, and software engineering.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256261/gee/partners/19-university-west-320x202.png',
    destinationTarget: 'europe',
  },
  {
    id: 'iu-international-university',
    name: 'International University of Applied Sciences',
    city: 'Berlin & Bad Honnef',
    country: 'Germany',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'State-Accredited University of Applied Sciences (IU)',
    flagshipPrograms: 'Computer Science, Artificial Intelligence, Data Science, International Management',
    intakes: 'April & October (On-Campus)',
    overview: 'Germany’s largest private applied sciences university delivering English-taught STEM and management degrees eligible for the 18-month German Job Seeker Visa.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256261/gee/partners/20-international-university-of-applied-sciences-320x202.png',
    destinationTarget: 'europe',
  },
  {
    id: 'munich-business-school',
    name: 'Munich Business School',
    city: 'Munich',
    country: 'Germany',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'Private Accredited Business School',
    flagshipPrograms: 'International Business, Innovation & Entrepreneurship, Sports Management, MBA',
    intakes: 'February & September',
    overview: 'Top-ranked Bavarian private business school located in Munich with strong German corporate ties and English-taught MBA tracks.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256262/gee/partners/21-munich-business-school-320x202-1.png',
    destinationTarget: 'europe',
  },
  {
    id: 'berlin-school-of-business-innovation',
    name: 'Berlin School of Business Innovation',
    city: 'Berlin (with partner hubs)',
    country: 'Germany',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'International Business & Technology School (BSBI)',
    flagshipPrograms: 'Global MBA, Data Analytics, Digital Marketing, Tourism & Hospitality',
    intakes: 'February, May & October',
    overview: 'Berlin-based international business school offering English-taught postgraduate and undergraduate degrees with merit tuition scholarships.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256263/gee/partners/22-berlin-school-of-business-innovation-320x202-1.png',
    destinationTarget: 'europe',
  },
  {
    id: 'budapest-metropolitan-university',
    name: 'Budapest Metropolitan University',
    city: 'Budapest',
    country: 'Hungary',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'Private Accredited University',
    flagshipPrograms: 'Business & Marketing, Tourism Management, Media & Communication, Design',
    intakes: 'February & September',
    overview: 'Hungary’s largest private university in the heart of Budapest offering affordable Schengen-zone English degrees and Stipendium pathways.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256264/gee/partners/25-budapest-metropolitan-university-320x202-1.png',
    destinationTarget: 'europe',
  },
  {
    id: 'uitm-rzeszow',
    name: 'University of Information Technology and Management in Rzeszow',
    city: 'Rzeszów',
    country: 'Poland',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'Private University (UITM)',
    flagshipPrograms: 'Information Technology, Aviation Management, International Business, Cybersecurity',
    intakes: 'February & October',
    overview: 'Leading Polish higher education institution recognized for Cisco/IT industry labs, aviation management, and accessible EU tuition fees.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256265/gee/partners/26-university-of-information-technology-and-management-in-rzeszow-320x202-1.png',
    destinationTarget: 'europe',
  },
  {
    id: 'arcada-university',
    name: 'Arcada University of Applied Sciences',
    city: 'Helsinki',
    country: 'Finland',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'University of Applied Sciences',
    flagshipPrograms: 'Mechanical & Sustainable Engineering, International Business, Big Data Analytics',
    intakes: 'January & August',
    overview: 'Modern Helsinki applied sciences campus featuring English-taught Bachelor’s and Master’s degrees with early-bird and merit tuition waivers.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256265/gee/partners/27-arcada-university-of-applied-sciences-320x202-1.png',
    destinationTarget: 'europe',
  },
  {
    id: 'dublin-city-university',
    name: 'Dublin City University',
    city: 'Dublin',
    country: 'Ireland',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'Public Research University (DCU)',
    flagshipPrograms: 'Computing, Business Analytics, Data Science, Electronic Engineering',
    intakes: 'September',
    overview: 'Innovative Irish public university connecting graduates directly with Dublin’s European tech and financial headquarters and 2-year Stay Back Visas.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256266/gee/partners/28-dublin-city-university-320x202-1.png',
    destinationTarget: 'europe',
  },
  {
    id: 'modul-university',
    name: 'Modul University',
    city: 'Vienna',
    country: 'Austria',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'Private International University (Vienna)',
    flagshipPrograms: 'International Management, Data Science, Tourism & Hospitality, Sustainable Development',
    intakes: 'February & September',
    overview: 'Austria’s premier international private university situated in Vienna offering 100% English-medium BBA, BSc, and MSc degrees.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256267/gee/partners/29-modul-university-320x202-1.png',
    destinationTarget: 'europe',
  },
  {
    id: 'le-cordon-bleu',
    name: 'LCB (Le Cordon Bleu)',
    city: 'Paris · London · Sydney · Global Campuses',
    country: 'France · UK · Australia',
    region: 'europe',
    regionLabel: 'Europe & Global',
    institutionType: 'Global Culinary & Hospitality Institute',
    flagshipPrograms: 'Culinary Arts, Pâtisserie, Hospitality Management, Gastronomy',
    intakes: 'Quarterly Intakes (Jan, Apr, Jul, Oct)',
    overview: 'World-renowned culinary arts and hospitality institution operating accredited campuses across France, the UK, Australia, and partner hubs.',
    image: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256268/gee/partners/30-lcb-320x202-1.png',
    destinationTarget: 'europe',
  },
];

const REGION_FILTERS = [
  { id: 'all', label: 'All Partners (25)' },
  { id: 'europe', label: 'Europe (11)' },
  { id: 'canada-usa', label: 'Canada & USA (6)' },
  { id: 'australia-nz', label: 'Australia & NZ (5)' },
  { id: 'malaysia', label: 'Malaysia (3)' },
];

function renderPartners() {
  let regionFilter = 'all';
  let query = '';
  let partnerRefId = null;

  const heroMount = document.getElementById('partners-hero-mount');
  const bodyMount = document.getElementById('partners-body-mount');

  function paintHero() {
    heroMount.innerHTML = `
      <p class="nos-kicker">[ PARTNERS // OFFICIAL NETWORK ]</p>
      <h1 class="nos-page-title">Representing accredited global universities and institutions.</h1>
      <p class="nos-lead">
        Global Education Expert collaborates directly with leading public research universities, applied sciences institutes, and specialist schools across Canada, the United States, Europe, Australia, New Zealand, and Malaysia.
      </p>

      <div class="prt-kpi-grid">
        <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
          <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="25" data-immediate="true">25</span></p>
          <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">FEATURED INSTITUTIONS</p>
        </div>
        <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
          <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem;color:var(--nos-accent)"><span class="counter" data-value="576+" data-immediate="true">576+</span></p>
          <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">EXTENDED NETWORK</p>
        </div>
        <div data-lantern-info="true" class="nos-card prt-kpi-span-2" style="padding:1rem 1.25rem">
          <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="14" data-immediate="true">14</span></p>
          <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">HOST COUNTRIES</p>
        </div>
      </div>

      <div class="prt-filter-bar">
        <div class="prt-pill-group" role="group" aria-label="Filter partners by region">
          ${REGION_FILTERS.map(
            (t) => `<button type="button" data-preg="${t.id}" class="prt-pill-btn ${t.id === regionFilter ? 'is-active' : ''}">${escapeHtml(t.label)}</button>`
          ).join('')}
        </div>
        <div style="width:100%;max-width:20rem">
          <input id="prt-search-input" type="search" value="${escapeHtml(query)}" placeholder="Search university, city, or program..." class="nos-input" style="border-radius:9999px" />
        </div>
      </div>
    `;

    heroMount.querySelectorAll('[data-preg]').forEach((btn) =>
      btn.addEventListener('click', () => {
        regionFilter = btn.dataset.preg;
        paintHero();
        paintBody();
      })
    );
    document.getElementById('prt-search-input').addEventListener('input', (e) => {
      query = e.target.value;
      const pos = e.target.selectionStart;
      paintBody();
      e.target.focus();
      e.target.setSelectionRange(pos, pos);
    });
  }

  function paintBody() {
    const q = query.trim().toLowerCase();
    const list = OFFICIAL_PARTNERS.filter((p) => {
      const rOk = regionFilter === 'all' || p.region === regionFilter;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.institutionType.toLowerCase().includes(q) ||
        p.flagshipPrograms.toLowerCase().includes(q);
      return rOk && qOk;
    });

    bodyMount.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:0.75rem;margin-bottom:1.75rem">
        <div>
          <p class="nos-kicker">[ VERIFIED PROFILES ]</p>
          <h2 class="nos-section-title">Global Partner University Directory</h2>
        </div>
        <p class="font-mono tabular-nums" style="font-size:0.75rem;color:var(--nos-text-muted)">
          Showing ${list.length} of ${OFFICIAL_PARTNERS.length}
        </p>
      </div>

      ${
        list.length === 0
          ? `<div class="nos-card" style="padding:3rem;text-align:center">
              <p style="font-size:0.875rem;color:var(--nos-text-secondary)">No partner universities match your search query.</p>
              <button type="button" id="prt-reset-btn" class="nos-btn nos-btn-sm nos-btn-primary" style="margin-top:1rem">Reset Filters</button>
            </div>`
          : `<div class="prt-grid-3">
              ${list
                .map(
                  (p) => `
                <article data-lantern-info="true" class="nos-card spotlight-card" style="padding:1.25rem;display:flex;flex-direction:column;justify-content:space-between">
                  <div class="spotlight-glow" aria-hidden="true"></div>
                  <div class="spotlight-inner" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="prt-logo-stage">
                        <img src="${p.image}" data-lantern-picture="true" alt="${escapeHtml(p.name)} logo" loading="lazy" />
                      </div>
                      <p class="font-mono" style="margin-top:1rem;font-size:0.72rem;color:var(--nos-accent);font-weight:600">
                        ${escapeHtml(p.city)}, ${escapeHtml(p.country)} · ${escapeHtml(p.regionLabel)}
                      </p>
                      <h3 style="margin-top:0.4rem;font-size:1.1rem;font-weight:700">${escapeHtml(p.name)}</h3>
                      <p class="font-mono" style="margin-top:0.25rem;font-size:0.72rem;color:var(--nos-text-secondary)">${escapeHtml(p.institutionType)}</p>
                      <p style="margin-top:0.75rem;font-size:0.78rem;line-height:1.55;color:var(--nos-text-secondary)">${escapeHtml(p.overview)}</p>
                      <dl style="margin-top:1rem;padding-top:0.75rem;border-top:1px dashed var(--nos-border);display:flex;flex-direction:column;gap:0.45rem;font-size:0.75rem">
                        <div><dt class="font-mono" style="color:var(--nos-text-muted)">FLAGSHIP FACULTIES</dt><dd style="color:var(--nos-text-secondary)">${escapeHtml(p.flagshipPrograms)}</dd></div>
                        <div><dt class="font-mono" style="color:var(--nos-text-muted)">INTAKES</dt><dd style="color:var(--nos-text-secondary)">${escapeHtml(p.intakes)}</dd></div>
                      </dl>
                    </div>
                    <div style="margin-top:1.15rem;padding-top:0.85rem;border-top:1px dashed var(--nos-border);display:flex;justify-content:space-between;align-items:center">
                      <a href="../destinations/index.html?region=${p.destinationTarget}" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase;color:var(--nos-text-secondary)">Country Guide</a>
                      <a href="../contact/index.html" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase;color:var(--nos-accent)">Apply Now &rarr;</a>
                    </div>
                  </div>
                </article>`
                )
                .join('')}
            </div>`
      }

      <div data-lantern-info="true" class="nos-card" style="margin-top:3.5rem;padding:clamp(1.25rem,3vw,2rem)">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;border-bottom:1px dashed var(--nos-border);padding-bottom:1rem;gap:0.5rem">
          <div>
            <p class="nos-kicker">[ OFFICIAL ROSTER ]</p>
            <h2 class="nos-section-title">Enlisted Partner Universities (${OFFICIAL_PARTNERS.length})</h2>
          </div>
          <p class="font-mono" style="font-size:0.75rem;color:var(--nos-text-muted)">Complete featured list</p>
        </div>
        <ol class="prt-grid-3" style="margin-top:1.25rem;gap:0.75rem">
          ${OFFICIAL_PARTNERS.map(
            (p, i) => `
            <li class="nos-card-dashed" style="padding:0.65rem 0.9rem;display:flex;justify-content:space-between;gap:0.65rem;font-size:0.78rem">
              <span><strong class="font-mono" style="color:var(--nos-accent)">${String(i + 1).padStart(2, '0')}.</strong> ${escapeHtml(p.name)}</span>
              <span class="font-mono" style="font-size:0.7rem;color:var(--nos-text-muted);flex-shrink:0">${escapeHtml(p.country)}</span>
            </li>`
          ).join('')}
        </ol>
      </div>

      <div data-lantern-info="true" class="nos-card" style="margin-top:3rem;padding:clamp(1.25rem,3vw,2rem)">
        <p class="nos-kicker">[ B2B RECRUITMENT NETWORK ]</p>
        <h2 class="nos-section-title">Apply to Become an Official Sub-Agent or Partner</h2>
        <p style="margin-top:0.5rem;font-size:0.875rem;color:var(--nos-text-secondary);max-width:44rem">
          Recruitment agencies, education advisors, and institutional representatives can submit a partnership inquiry below.
        </p>

        <div id="prt-form-err" role="alert" style="margin-top:1rem;padding:0.75rem 1rem;border-radius:0.85rem;border:1px solid #D71921;background:var(--nos-accent-soft);color:#D71921;font-size:0.85rem" hidden></div>
        ${
          partnerRefId
            ? `<div class="nos-card-dashed" style="margin-top:1.25rem;padding:1.25rem;border-color:#D71921">
                <h3 class="font-ndot" style="font-size:1.1rem">Partner Application Received</h3>
                <p style="margin-top:0.35rem;font-size:0.875rem;color:var(--nos-text-secondary)">
                  Reference ID: <strong class="font-mono" style="color:var(--nos-accent)">${escapeHtml(partnerRefId)}</strong>
                </p>
              </div>`
            : `<form id="prt-b2b-form" class="prt-form-grid" novalidate>
                <div class="sr-only" aria-hidden="true"><input id="prt-hp" type="text" tabindex="-1" autocomplete="off" /></div>
                <div>
                  <label for="p-org" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Organization / Agency Name *</label>
                  <input id="p-org" type="text" required maxlength="120" placeholder="e.g., Horizon Study Consultants" class="nos-input" style="margin-top:0.35rem" />
                </div>
                <div>
                  <label for="p-contact" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Primary Contact Name *</label>
                  <input id="p-contact" type="text" required maxlength="100" placeholder="e.g., Tariq Hasan" class="nos-input" style="margin-top:0.35rem" />
                </div>
                <div>
                  <label for="p-email" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Business Email *</label>
                  <input id="p-email" type="email" required maxlength="120" placeholder="partner@agency.com" class="nos-input" style="margin-top:0.35rem" />
                </div>
                <div>
                  <label for="p-phone" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Phone / WhatsApp *</label>
                  <input id="p-phone" type="tel" required maxlength="30" placeholder="+880 1717149453" class="nos-input" style="margin-top:0.35rem" />
                </div>
                <div>
                  <label for="p-country" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Operating Country / City *</label>
                  <input id="p-country" type="text" required maxlength="80" placeholder="e.g., Bangladesh · Dhaka" class="nos-input" style="margin-top:0.35rem" />
                </div>
                <div>
                  <label for="p-type" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Partnership Tier *</label>
                  <select id="p-type" class="nos-select" style="margin-top:0.35rem">
                    <option value="Sub-Agent">Sub-Agent</option>
                    <option value="Recruitment Partner">Recruitment Partner</option>
                    <option value="University">University</option>
                    <option value="Corporate Sponsor">Corporate Sponsor</option>
                  </select>
                </div>
                <div>
                  <label for="p-volume" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Estimated Annual Students *</label>
                  <input id="p-volume" type="text" required maxlength="40" placeholder="e.g., 25–50 students/year" class="nos-input" style="margin-top:0.35rem" />
                </div>
                <div class="prt-col-full">
                  <label for="p-msg" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Target Corridors &amp; Notes</label>
                  <textarea id="p-msg" rows="3" maxlength="1500" placeholder="Share your source markets and destination focus..." class="nos-textarea" style="margin-top:0.35rem"></textarea>
                </div>
                <div class="prt-col-full" style="display:flex;justify-content:flex-end">
                  <button type="submit" id="prt-submit-btn" class="nos-btn nos-btn-red">Submit Partner Inquiry</button>
                </div>
              </form>`
        }
      </div>
    `;

    document.getElementById('prt-reset-btn')?.addEventListener('click', () => {
      regionFilter = 'all';
      query = '';
      paintHero();
      paintBody();
    });

    const b2bForm = document.getElementById('prt-b2b-form');
    if (b2bForm) {
      b2bForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const errBox = document.getElementById('prt-form-err');
        const btn = document.getElementById('prt-submit-btn');
        errBox.setAttribute('hidden', '');
        btn.disabled = true;
        btn.textContent = 'Submitting...';

        try {
          const res = await submitPartnerInquiry(
            {
              organizationName: document.getElementById('p-org').value,
              contactName: document.getElementById('p-contact').value,
              email: document.getElementById('p-email').value,
              phone: document.getElementById('p-phone').value,
              country: document.getElementById('p-country').value,
              partnerType: document.getElementById('p-type').value,
              estimatedAnnualStudents: document.getElementById('p-volume').value,
              message: document.getElementById('p-msg').value,
            },
            { honeypot: document.getElementById('prt-hp').value }
          );
          partnerRefId = res.id;
          paintBody();
        } catch (err) {
          errBox.textContent = err instanceof Error ? err.message : 'Unable to submit inquiry.';
          errBox.removeAttribute('hidden');
          btn.disabled = false;
          btn.textContent = 'Submit Partner Inquiry';
        }
      });
    }
  }

  paintHero();
  paintBody();
}

initSiteShell();
renderPartners();
initEnhancements();