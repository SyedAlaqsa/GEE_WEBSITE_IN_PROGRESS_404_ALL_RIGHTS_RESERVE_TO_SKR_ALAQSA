import { escapeHtml, initEnhancements, initSiteShell } from '../../shared/site-shell.js';

const RAW_SCHOLARSHIPS = [
  [1, 'Educations.com Scholarships', 'Europe', ['Undergraduate', 'Masters'], 'Educations.com Scholarships', 'Varies by Scholarship Qualification'],
  [2, 'Berows International Scholarship Program Test (BISPT) - Spain', '', ['Undergraduate', 'Masters'], 'Berows International Scholarship Program Test (BISPT) - Spain', 'Varies by Scholarship Qualification'],
  [3, 'Spanish Government Scholarships', 'Spain', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [4, 'AMIDEAST', '', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [5, 'United Nations', '', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [6, 'Open Society Foundations', '', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [7, 'Eramus Mundus Joint Masters Scholarships', 'Sweden, Ireland, Germany', ['Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [8, 'Netherlands Fellowship Programme (NFP)', 'Netherlands', ['Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [9, 'Netherland Government Scholarships', 'Netherlands', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [10, 'IRCHSS', 'Ireland', ['Masters'], 'Varies by award', 'Research Scholarship'],
  [11, 'The Walsh Scholarship', 'Ireland', ['Undergraduate', 'Masters'], 'The Walsh Scholarship', 'related to agriculture'],
  [12, 'Ireland Fellows Programme', 'Ireland', ['Masters'], 'Varies by award', 'Closed for Bangladesh at present'],
  [13, 'Ireland Government Scholarship', 'Ireland', ['Undergraduate', 'Masters'], 'Full-Ride', 'Full tuition waiver + living expense support'],
  [14, 'Maanaki New Zealand Scholarships Programme', 'New Zealand', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [15, 'New Zealand Commonwealth Scholarships', 'New Zealand', ['Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [16, 'ADB-Japan Scholarship', 'New Zealand', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [17, 'Rotary Foundation Ambassadorial Scholarship', 'USA', ['Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [18, 'Microsoft Scholarship', 'USA', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [19, 'The Stamps Scholars Program', 'USA & UK', ['Undergraduate'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [20, '#Youarewelcomehere scholarship', 'USA', ['Undergraduate'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [21, 'NAFSA: Financial Aid for Undergraduate International Students', 'USA', ['Undergraduate'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [22, 'Internationalscholarships.com', 'USA', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [23, 'OAS Partnerships Program for Education & Training (PAEC)', 'USA', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [24, 'International Financial Aid & College Scholarship Search', 'USA', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [25, 'College Board', 'USA', ['Undergraduate'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [26, 'Campus Compact', 'USA', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [27, 'NAFSA Undergraduate Scholarship Information', 'USA', ['Undergraduate'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [28, 'Organization of American States (OAS)', 'USA', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [29, 'UNESCO Guide to Study Opportunities & Scholarships', 'USA', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [30, 'Mobility International USA', 'USA', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [31, 'IREX', 'USA', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [32, 'www.internationalstudent.com', 'USA', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [33, 'Edupass.org', 'USA', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [34, 'Institute for Humane Studies', 'USA', ['Undergraduate', 'Masters'], 'Institute for Humane Studies', 'Merit support under Institute for Humane Studies'],
  [35, 'AAUW Educational Foundation', 'USA', ['Masters'], 'AAUW Educational Foundation', 'Must return home after completion of PG degree'],
  [36, 'International Peace Scholarship Fund', 'USA & Canada', ['Undergraduate', 'Masters'], 'International Peace Scholarship Fund', 'Restricted to foreign female applicants'],
  [37, 'The American Association of University Women', 'USA', ['Undergraduate', 'Masters'], 'The American Association of University Women', 'Restricted to foreign female applicants'],
  [38, 'ASEF Scholarhip', 'USA', ['Undergraduate'], 'ASEF Scholarhip', 'Open to both UG & PG'],
  [39, 'IEFA.org', 'USA', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [40, 'Humphrey Fellowship', 'USA', ['Masters'], 'Fully Funded', 'Varies by Scholarship Qualification'],
  [41, 'Fullbright Foreign Student Program', 'USA', ['Masters'], 'Fully Funded', 'Merit funding under Fullbright Foreign Student Program'],
  [42, 'The Education for Sustainable Energy Development (ESED)', 'Multiple Countries - LDC Nations', ['Undergraduate', 'Masters'], 'The Education for Sustainable Energy Development (ESED)', 'Restricted to graduate degrees related to Renewable Energy - funded by OECD'],
  [43, 'Google Scholarships', 'Multiple Countries', ['Undergraduate', 'Masters'], 'Varies by Contests', 'Varies by Scholarship Qualification'],
  [44, 'Rotary International Scholarships', 'Multiple Countries', ['Undergraduate', 'Masters'], 'Varies by award', 'Also available for Undegraduate Students'],
  [45, 'Student Video Contest', 'MPOWER Listed Universities', ['Undergraduate', 'Masters'], 'Student Video Contest', 'Varies by Scholarship Qualification'],
  [46, 'MPOWER MBA Scholarship', 'MPOWER Listed Universities', ['Masters'], 'MPOWER MBA Scholarship', 'Only valid for MBA students'],
  [47, 'Monthly Scholarship Series by MPOWER', 'MPOWER Listed Universities', ['Masters'], 'Monthly Scholarship Series by MPOWER', 'Offered every month by MPOWER Financing'],
  [48, 'Women in STEM Scholarship by MPOWER', 'MPOWER Listed Universities', ['Masters'], 'Women in STEM Scholarship by MPOWER', 'Only for females'],
  [49, 'MPOWER Global Citizen Scholarship', 'MPOWER Listed Universities', ['Masters'], 'MPOWER Global Citizen Scholarship', 'Varies by Scholarship Qualification'],
  [50, 'Rotary Ambassadorial Scholarships', 'Multiple Countries', ['Masters'], 'Rotary Ambassadorial Scholarships', 'Not applicable for USA and Canada'],
  [51, "Flywire Charitable Foundation's Academic Scholarships", 'Multiple Countries', ['Undergraduate', 'Masters'], "Flywire Charitable Foundation's Academic Scholarships", 'Varies by Scholarship Qualification'],
  [52, 'Aga Khan Foundation Scholarship', 'Multiple Countries', ['Undergraduate', 'Masters'], 'Aga Khan Foundation Scholarship', 'Merit funding under Aga Khan Foundation Scholarship'],
  [53, 'GEN Foundation Scholarship', 'All', ['Undergraduate', 'Masters'], 'GEN Foundation Scholarship', 'Applicable for all countries. Restricted to Natural Sciences.'],
  [54, 'Quebec Provincial Government Scholarship', 'Canada', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [55, 'National Research Council of Canada (NRCC)', 'Canada', ['Masters'], 'National Research Council of Canada (NRCC)', 'Varies by Scholarship Qualification'],
  [56, 'Banting Postdoctoral Fellowships', 'Canada', ['Masters'], 'Banting Postdoctoral Fellowships', 'Limited to environmental related science degrees'],
  [57, 'Hugh Morris Scholarship', 'Canada', ['Undergraduate', 'Masters'], 'Hugh Morris Scholarship', "Restricted to female applicants pursuing a Master's degree in a business-related field in British Columbia"],
  [58, 'Mary B. Jordan YVR Scholarship for Women in Business', 'Canada', ['Undergraduate', 'Masters'], 'Mary B. Jordan YVR Scholarship for Women in Business', 'Varies by Scholarship Qualification'],
  [59, 'Scholarship in Food Insecurity', 'Canada', ['Undergraduate', 'Masters'], 'Scholarship in Food Insecurity', 'Varies by Scholarship Qualification'],
  [60, 'W.L. Mackenzie King Memorial Scholarships', 'Canada', ['Masters'], 'W.L. Mackenzie King Memorial Scholarships', 'Only for Doctoral Studies'],
  [61, 'NSERC Postgraduate Scholarship - Doctoral Program', 'Canada', ['Masters'], 'NSERC Postgraduate Scholarship - Doctoral Program', 'Doctoral Studies - Social Sciences & Humanities'],
  [62, 'SSHRC Doctoral Fellowships', 'Canada', ['Masters'], 'SSHRC Doctoral Fellowships', 'Only for Doctoral Studies'],
  [63, 'Canada Graduate Scholarship - Doctoral Program', 'Canada', ['Masters'], 'Canada Graduate Scholarship - Doctoral Program', 'Only for Master Studies'],
  [64, 'Canada Graduate Scholarship - Masters Program', 'Canada', ['Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [65, 'Study in Canada Scholarship', 'Canada', ['Undergraduate', 'Masters'], 'Study in Canada Scholarship', 'Varies by Scholarship Qualification'],
  [66, 'Alberta Graduate Scholarship', 'Canada', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [67, 'Ontario Trillium Scholarship', 'Canada', ['Masters'], 'Varies by award', 'Restricted to universities located in Ontario'],
  [68, 'Ontario Graduate Scholarship', 'Canada', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [69, 'Pierre Elliot Tredeau Foundation Scholarships', 'Canada', ['Undergraduate', 'Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [70, 'Vanier Canada Graduate Scholarship', 'Canada', ['Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [71, 'Canadian Commonwealth Scholarship & Fellowship Plan', 'Canada', ['Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [72, 'Masters Compare Scholarship', 'UK', ['Masters'], 'Masters Compare Scholarship', 'Conditions Apply'],
  [73, 'Postgraduate Funding UK', 'UK', ['Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [74, 'The Stamps Scholars Program', 'USA & UK', ['Undergraduate'], 'Varies by award', 'Also available for Undergraduate Students'],
  [75, 'Felix Scholarships', 'UK', ['Masters'], 'Full Ride', 'Restricted to Oxford, SOAS and Reading.'],
  [76, 'Funds for Women Graduates', 'UK', ['Masters'], 'Funds for Women Graduates', 'Female Doctoral Students'],
  [77, 'The Charles Wallace Trust', 'UK', ['Masters'], 'The Charles Wallace Trust', 'Final Year Doctoral Students'],
  [78, "Scotland's Saltire Scholarship", 'Scotland (UK)', ['Masters'], "Scotland's Saltire Scholarship", 'Varies by Scholarship Qualification'],
  [79, 'Global Wales Postgraduate Scholarship (GWPS)', 'Wales (UK)', ['Masters'], 'Global Wales Postgraduate Scholarship (GWPS)', 'Varies by Scholarship Qualification'],
  [80, 'GREAT Scholarships for Justice & Law', 'UK', ['Undergraduate', 'Masters'], 'GREAT Scholarships for Justice & Law', 'Varies by Scholarship Qualification'],
  [81, 'GREAT Scholarships', 'UK', ['Undergraduate', 'Masters'], 'GREAT Scholarships', 'Varies by Scholarship Qualification'],
  [82, 'Chevening Fellowship', 'UK', ['Masters'], 'Full Ride', 'Must have an existing postgraduate degree and work experience'],
  [83, 'Chevening Partner Scholarship Scheme', 'UK', ['Masters'], 'Varies by award', 'Varies by Scholarship Qualification'],
  [84, 'Chevening Scholarship Scheme', 'UK', ['Masters'], 'Full Ride', 'Varies by Scholarship Qualification'],
  [85, 'British Council Scholarship for Women in STEM', 'UK', ['Undergraduate', 'Masters'], 'Full Ride', 'Varies by Scholarship Qualification'],
  [86, 'Commonwealth Shared Scholarship', 'UK', ['Masters'], 'Full Ride', 'Have to return home or enter a PhD following completion of thr Mastes program'],
  [87, 'Commonwealth Masters Scholarship', 'UK', ['Masters'], 'Full Ride', 'Have to return home or enter a PhD following completion of thr Mastes program'],
  [88, 'Tasmania Graduate Research Scholarship', 'Australia', ['Masters'], 'Research Masters & Doctorate', 'Restricted to the University of Tasmania'],
  [89, 'John Allwright Fellowship (JAF)', 'Australia', ['Masters'], 'Research Masters & Doctorate', 'Scholars are required to leave Australia for a minimum of two years after completing their scholarship.'],
  [90, 'Unlimited Work Hours - Postgraduate Students', 'Australia', ['Masters'], 'Research Masters & Doctorate', 'Only for students in Mastes in Research (Mres) & Doctorate Programs'],
  [91, 'Teaching & Research Assistantships', 'Australia', ['Masters'], 'Research Masters & Doctorate', 'Full-Ride Scholarship'],
  [92, 'Study in Australia Scholarship', 'Australia', ['Undergraduate', 'Masters'], 'Study in Australia Scholarship', 'Australian government scholarship search engine'],
  [93, 'Australian Government Research & Training Program (RTP)', 'Australia', ['Masters'], 'Only Research Degrees (MS & PHD)', 'Annual research stipend'],
  [94, 'Destination Australia Program (only Regional Universities)', 'Australia', ['Undergraduate'], 'Destination Australia Program (only Regional Universities)', 'Students applying for Diplomas & UG can also apply for this scholarship'],
  [95, 'Australia Awards', 'Australia', ['Undergraduate', 'Masters'], 'Full Ride', 'Scholars are required to leave Australia for a minimum of two years after completing their scholarship.'],
  [96, 'Malaysian International Scholarship (MIS)', 'Malaysia', ['Masters'], 'Malaysian International Scholarship (MIS)', 'Government of Malaysia merit scholarship for postgraduate study'],
  [97, 'Malaysia Technical Cooperation Programme (MTCP) Scholarship', 'Malaysia', ['Masters'], 'Malaysia Technical Cooperation Programme (MTCP) Scholarship', 'Government-sponsored postgraduate award for partner countries'],
  [98, 'Malaysia Partner University Merit Scholarship', 'Malaysia', ['Diploma', 'Foundation', 'Undergraduate', 'Masters'], 'Malaysia Partner University Merit Scholarship', 'Merit tuition waivers across Diploma, Foundation, Undergraduate, and Masters at partner campuses'],
  [99, 'Malaysia International Pathway & Bursary Award', 'Malaysia', ['Diploma', 'Foundation', 'Undergraduate', 'Masters'], 'Malaysia International Pathway & Bursary Award', 'Institutional bursary for incoming Diploma, Foundation, Undergraduate, and Masters students'],
];

const SCHOLARSHIPS = RAW_SCHOLARSHIPS.map(([slNo, award, country, levels, funding, comments]) => ({
  slNo,
  award,
  country,
  levels,
  funding,
  comments,
}));

const REGION_FILTERS = [
  { id: 'all', label: `All Countries (${SCHOLARSHIPS.length})` },
  { id: 'malaysia', label: 'Malaysia' },
  { id: 'usa', label: 'USA' },
  { id: 'canada', label: 'Canada' },
  { id: 'uk', label: 'UK' },
  { id: 'australia', label: 'Australia' },
  { id: 'europe', label: 'Europe' },
  { id: 'global', label: 'New Zealand & Global' },
];

const LEVEL_FILTERS = ['All', 'Foundation', 'Diploma', 'Undergraduate', 'Masters'];
const PAGE_SIZE = 15;

function matchesRegion(countryRaw, region) {
  if (region === 'all') return true;
  const c = String(countryRaw || '').trim().toLowerCase();
  switch (region) {
    case 'malaysia': return c.includes('malaysia');
    case 'usa': return c.includes('usa');
    case 'canada': return c.includes('canada');
    case 'uk': return c.includes('uk') || c.includes('scotland') || c.includes('wales');
    case 'australia': return c.includes('australia');
    case 'europe':
      return c.includes('europe') || c.includes('spain') || c.includes('sweden') ||
        c.includes('ireland') || c.includes('germany') || c.includes('netherlands');
    case 'global':
      return c === '' || c === 'all' || c.includes('new zealand') || c.includes('multiple') || c.includes('mpower');
    default: return true;
  }
}

function renderScholarships() {
  let region = 'all';
  let level = 'All';
  let query = '';
  let page = 1;

  const heroMount = document.getElementById('sch-hero-mount');
  const bodyMount = document.getElementById('sch-body-mount');

  heroMount.innerHTML = `
    <p class="nos-kicker">[ SCHOLARSHIPS // ${SCHOLARSHIPS.length} INDEXED AWARDS ]</p>
    <h1 class="nos-page-title">International Scholarships &amp; Fellowships Directory</h1>
    <p class="nos-lead">
      Search government fellowships, research grants, and university merit scholarships across the USA, Canada, the United Kingdom, Australia, Europe, Malaysia, New Zealand, and multi-country pathways.
    </p>
    <div class="sch-kpi-grid">
      <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem;color:var(--nos-accent)"><span class="counter" data-value="${SCHOLARSHIPS.length}" data-immediate="true">${SCHOLARSHIPS.length}</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">INDEXED AWARDS</p>
      </div>
      <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="7" data-immediate="true">7</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">CORRIDORS</p>
      </div>
      <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="4" data-immediate="true">4</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">STUDY LEVELS</p>
      </div>
      <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="100%" data-immediate="true">100%</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">UP TO FULL TUITION</p>
      </div>
    </div>
  `;

  function paintBody() {
    const q = query.trim().toLowerCase();
    const filtered = SCHOLARSHIPS.filter((r) => {
      const rOk = matchesRegion(r.country, region);
      const lOk = level === 'All' || r.levels.includes(level);
      const qOk =
        !q ||
        r.award.toLowerCase().includes(q) ||
        r.country.toLowerCase().includes(q) ||
        r.funding.toLowerCase().includes(q) ||
        r.levels.some((l) => l.toLowerCase().includes(q)) ||
        r.comments.toLowerCase().includes(q);
      return rOk && lOk && qOk;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const slice = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

    bodyMount.innerHTML = `
      <div data-lantern-info="true" class="nos-card" style="padding:clamp(1.25rem,3vw,2rem)">
        <div class="sch-header-row">
          <div>
            <p class="nos-kicker">[ FUNDING &amp; BURSARIES ]</p>
            <h2 class="nos-section-title">Filter Scholarships by Country &amp; Degree Level</h2>
          </div>
          <div class="sch-search-wrap">
            <input id="sch-search-input" type="search" value="${escapeHtml(query)}" placeholder="Search scholarships or country..." class="nos-input" style="border-radius:9999px" />
          </div>
        </div>

        <div class="sch-filters-row">
          <div class="sch-pill-group" role="group" aria-label="Filter scholarships by region">
            ${REGION_FILTERS.map(
              (f) => `<button type="button" data-sreg="${f.id}" class="sch-pill-btn ${f.id === region ? 'is-active' : ''}">${escapeHtml(f.label)}</button>`
            ).join('')}
          </div>
          <div class="sch-pill-group" role="group" aria-label="Filter scholarships by study level">
            ${LEVEL_FILTERS.map(
              (l) => `<button type="button" data-slvl="${l}" class="sch-pill-btn ${l === level ? 'is-red' : ''}">${l === 'All' ? 'All Levels' : l}</button>`
            ).join('')}
          </div>
        </div>

        <p class="font-mono" style="margin-top:0.75rem;font-size:0.75rem;color:var(--nos-text-muted)">
          Diploma and Foundation scholarships apply exclusively to Malaysia; all other destinations cover Undergraduate and Masters levels.
        </p>

        <div class="sch-table-wrap">
          <table class="sch-table">
            <thead>
              <tr>
                <th>Sl.</th>
                <th>Scholarship / Award</th>
                <th>Country / Region</th>
                <th>Study Levels</th>
                <th>Program</th>
                <th>Eligibility &amp; Notes</th>
              </tr>
            </thead>
            <tbody>
              ${
                slice.length === 0
                  ? '<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--nos-text-muted)">No scholarships matched your current filter.</td></tr>'
                  : slice
                      .map(
                        (item) => `
                      <tr>
                        <td class="font-mono tabular-nums" style="color:var(--nos-text-muted)">${item.slNo}</td>
                        <td style="font-weight:600">${escapeHtml(item.award)}</td>
                        <td style="color:var(--nos-text-secondary)">${escapeHtml(item.country || 'International / Multi-Region')}</td>
                        <td class="font-mono" style="font-size:0.75rem">${escapeHtml(item.levels.join(' · '))}</td>
                        <td class="font-mono" style="font-size:0.75rem;font-weight:600;color:var(--nos-accent)">${escapeHtml(item.funding)}</td>
                        <td style="font-size:0.78rem;color:var(--nos-text-muted)">${escapeHtml(item.comments)}</td>
                      </tr>`
                      )
                      .join('')
              }
            </tbody>
          </table>
        </div>

        <div class="sch-pagination">
          <span class="tabular-nums">Showing ${filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–${Math.min(safePage * PAGE_SIZE, filtered.length)} of ${filtered.length}</span>
          <div style="display:flex;align-items:center;gap:0.5rem">
            <button type="button" id="sch-prev" class="nos-btn nos-btn-sm nos-btn-secondary" ${safePage <= 1 ? 'disabled' : ''}>Previous</button>
            <span class="tabular-nums">${safePage} / ${totalPages}</span>
            <button type="button" id="sch-next" class="nos-btn nos-btn-sm nos-btn-secondary" ${safePage >= totalPages ? 'disabled' : ''}>Next</button>
          </div>
        </div>
      </div>

      <div data-lantern-info="true" class="nos-card" style="margin-top:3rem;padding:clamp(1.25rem,3vw,2rem);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1.5rem">
        <div>
          <h2 class="font-ndot" style="font-size:1.3rem">Check which scholarships match your GPA &amp; IELTS score.</h2>
          <p style="margin-top:0.35rem;font-size:0.875rem;color:var(--nos-text-secondary)">
            Book a 1-on-1 scholarship eligibility review with a GEX advisor for upcoming 2026 and 2027 intakes.
          </p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.75rem">
          <a href="../destinations/index.html" class="nos-btn nos-btn-secondary">Browse Destinations</a>
          <a href="../contact/index.html" class="nos-btn nos-btn-red">Request Assessment &rarr;</a>
        </div>
      </div>
    `;

    document.getElementById('sch-search-input').addEventListener('input', (e) => {
      query = e.target.value;
      page = 1;
      const pos = e.target.selectionStart;
      paintBody();
      const el = document.getElementById('sch-search-input');
      el.focus();
      el.setSelectionRange(pos, pos);
    });

    bodyMount.querySelectorAll('[data-sreg]').forEach((btn) =>
      btn.addEventListener('click', () => {
        region = btn.dataset.sreg;
        if (region !== 'all' && region !== 'malaysia' && (level === 'Diploma' || level === 'Foundation')) {
          level = 'All';
        }
        page = 1;
        paintBody();
      })
    );

    bodyMount.querySelectorAll('[data-slvl]').forEach((btn) =>
      btn.addEventListener('click', () => {
        level = btn.dataset.slvl;
        if (level === 'Diploma' || level === 'Foundation') region = 'malaysia';
        page = 1;
        paintBody();
      })
    );

    document.getElementById('sch-prev')?.addEventListener('click', () => {
      page = Math.max(1, page - 1);
      paintBody();
    });
    document.getElementById('sch-next')?.addEventListener('click', () => {
      page = Math.min(totalPages, page + 1);
      paintBody();
    });
  }

  paintBody();
}

initSiteShell();
renderScholarships();
initEnhancements();