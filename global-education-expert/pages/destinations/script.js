import { escapeHtml, initEnhancements, initSiteShell } from '../../shared/site-shell.js';
import {
  ALL_WEBSITE_UNIVERSITIES_GROUPS,
  DESTINATION_DIRECTORIES,
  DIRECTORY_COUNTRY_META,
  EUROPE_COUNTRIES_UNIVERSITIES,
  REST_OF_WORLD_PATHS,
  REST_OF_WORLD_SERVICES,
  STUDY_DESTINATIONS,
  TOTAL_ENLISTED_UNIVERSITIES,
} from './data.js';

const REGION_FILTERS = [
  { id: 'all', label: 'All Regions' },
  { id: 'canada', label: 'Canada' },
  { id: 'usa', label: 'USA' },
  { id: 'uk', label: 'UK' },
  { id: 'australia', label: 'Australia' },
  { id: 'europe', label: 'Europe' },
  { id: 'malaysia', label: 'Malaysia' },
  { id: 'east-asia', label: 'Rest of World' },
];

const LEVEL_FILTERS = ['All', 'Foundation', 'Diploma', 'Undergraduate', 'Masters'];
const DIR_SLUGS = ['canada', 'usa', 'uk', 'australia', 'europe', 'malaysia'];
const PAGE_SIZE = 15;

function initDestinations() {
  const params = new URLSearchParams(window.location.search);
  const queryRegion = params.get('region') || 'all';

  let selectedRegion = REGION_FILTERS.some((r) => r.id === queryRegion) ? queryRegion : 'all';
  let selectedLevel = 'All';
  let directorySlug = DIR_SLUGS.includes(selectedRegion) ? selectedRegion : 'canada';
  let directorySearch = '';
  let directoryPage = 1;
  let selectedEuCountry = 'All';
  let flagshipRegion = selectedRegion;
  let flagshipSearch = '';
  let rosterRegion = 'all';
  let rosterSearch = '';
  let expandRoster = false;
  let compareLeft = 'malaysia';
  let compareRight = 'europe';

  const heroMount = document.getElementById('dest-hero-mount');
  const compMount = document.getElementById('dest-comparator-mount');
  const cardsMount = document.getElementById('dest-cards-mount');
  const flagshipMount = document.getElementById('dest-flagship-mount');
  const dirMount = document.getElementById('dest-directory-mount');
  const rosterMount = document.getElementById('dest-roster-mount');

  function paintHero() {
    const levelOptions =
      selectedRegion === 'all' || selectedRegion === 'malaysia'
        ? LEVEL_FILTERS
        : LEVEL_FILTERS.filter((l) => l === 'All' || l === 'Undergraduate' || l === 'Masters');

    heroMount.innerHTML = `
      <p class="nos-kicker">[ DESTINATIONS // STUDY CORRIDORS ]</p>
      <h1 class="nos-page-title">
        Explore our study abroad destinations across <span class="counter" data-value="850+" data-immediate="true">850+</span> programs.
      </h1>
      <p class="nos-lead">
        Browse universities, university locations, international scholarships, and post-study work opportunities across Canada, USA, UK, Australia, Europe, Malaysia, and the Rest of the World.
      </p>

      <div class="dest-kpi-grid">
        <div data-lantern-info="true" class="nos-card dest-kpi-box">
          <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="576" data-immediate="true">576</span></p>
          <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">INDEXED UNIVERSITIES</p>
        </div>
        <div data-lantern-info="true" class="nos-card dest-kpi-box">
          <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem;color:var(--nos-accent)"><span class="counter" data-value="850+" data-immediate="true">850+</span></p>
          <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">DEGREE PATHWAYS</p>
        </div>
        <div data-lantern-info="true" class="nos-card dest-kpi-box">
          <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="28" data-immediate="true">28</span></p>
          <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">EUROPEAN COUNTRIES</p>
        </div>
        <div data-lantern-info="true" class="nos-card dest-kpi-box">
          <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="98%" data-immediate="true">98%</span></p>
          <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">VISA SUCCESS RATE</p>
        </div>
      </div>

      <div class="dest-filter-bar">
        <div class="dest-pill-group" role="group" aria-label="Filter destinations by region">
          ${REGION_FILTERS.map(
            (r) => `<button type="button" data-reg="${r.id}" class="dest-pill-btn ${r.id === selectedRegion ? 'is-active' : ''}">${escapeHtml(r.label)}</button>`
          ).join('')}
        </div>
        <div class="dest-pill-group" role="group" aria-label="Filter destinations by level">
          ${levelOptions
            .map(
              (l) => `<button type="button" data-lvl="${l}" class="dest-pill-btn ${l === selectedLevel ? 'is-red' : ''}">${l === 'All' ? 'All Levels' : l}</button>`
            )
            .join('')}
        </div>
      </div>
    `;

    heroMount.querySelectorAll('[data-reg]').forEach((btn) =>
      btn.addEventListener('click', () => {
        selectedRegion = btn.dataset.reg;
        flagshipRegion = selectedRegion;
        if (DIR_SLUGS.includes(selectedRegion)) {
          directorySlug = selectedRegion;
          directoryPage = 1;
        }
        if (selectedRegion !== 'all' && selectedRegion !== 'malaysia' && (selectedLevel === 'Foundation' || selectedLevel === 'Diploma')) {
          selectedLevel = 'All';
        }
        paintHero();
        paintCards();
        paintFlagship();
        paintDirectory();
      })
    );

    heroMount.querySelectorAll('[data-lvl]').forEach((btn) =>
      btn.addEventListener('click', () => {
        selectedLevel = btn.dataset.lvl;
        if (selectedLevel === 'Diploma' || selectedLevel === 'Foundation') {
          directorySlug = 'malaysia';
        }
        directoryPage = 1;
        paintHero();
        paintCards();
        paintDirectory();
      })
    );
  }

  function paintComparator() {
    const leftDest = STUDY_DESTINATIONS.find((d) => d.id === compareLeft) || STUDY_DESTINATIONS[0];
    const rightDest = STUDY_DESTINATIONS.find((d) => d.id === compareRight) || STUDY_DESTINATIONS[4];

    const renderSlot = (d) => {
      const cnt = DIR_SLUGS.includes(d.id) ? DESTINATION_DIRECTORIES[d.id].length : d.partnerUniversities.length;
      return `
        <div data-lantern-info="true" class="nos-card-dashed" style="padding:1.25rem">
          <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px dashed var(--nos-border);padding-bottom:0.75rem">
            <h3 class="font-ndot" style="font-size:1.1rem">${escapeHtml(d.regionLabel)}</h3>
            <span class="font-mono tabular-nums" style="font-size:0.75rem;font-weight:700;color:var(--nos-accent)">${cnt}+ Campuses</span>
          </div>
          <dl style="margin-top:0.9rem;display:flex;flex-direction:column;gap:0.7rem;font-size:0.78rem">
            <div><dt class="font-mono" style="color:var(--nos-text-muted)">STUDY LEVELS</dt><dd style="font-weight:600;color:var(--nos-accent)">${escapeHtml(d.levelsSupported.join(' · '))}</dd></div>
            <div><dt class="font-mono" style="color:var(--nos-text-muted)">INTAKES</dt><dd style="color:var(--nos-text-secondary)">${escapeHtml(d.intakeWindows)}</dd></div>
            <div><dt class="font-mono" style="color:var(--nos-text-muted)">POST-STUDY</dt><dd style="color:var(--nos-text-secondary)">${escapeHtml(d.postStudyWork)}</dd></div>
            <div><dt class="font-mono" style="color:var(--nos-text-muted)">REQUIREMENTS</dt><dd style="color:var(--nos-text-secondary)">${escapeHtml(d.entryRequirements)}</dd></div>
          </dl>
        </div>
      `;
    };

    compMount.innerHTML = `
      <div data-lantern-info="true" class="nos-card spotlight-card" style="padding:clamp(1.25rem,3vw,2rem)">
        <div class="spotlight-glow" aria-hidden="true"></div>
        <div class="spotlight-inner">
          <div class="dest-compare-head">
            <div>
              <p class="nos-kicker">[ CORRIDOR COMPARATOR ]</p>
              <h2 class="nos-section-title">Compare any two study destinations side by side</h2>
            </div>
            <div class="dest-compare-selects">
              <select id="cmp-left" aria-label="First destination" class="nos-select" style="border-radius:9999px;font-family:var(--font-mono);font-size:0.75rem">
                ${STUDY_DESTINATIONS.map((d) => `<option value="${d.id}" ${d.id === compareLeft ? 'selected' : ''}>${escapeHtml(d.regionLabel)}</option>`).join('')}
              </select>
              <select id="cmp-right" aria-label="Second destination" class="nos-select" style="border-radius:9999px;font-family:var(--font-mono);font-size:0.75rem">
                ${STUDY_DESTINATIONS.map((d) => `<option value="${d.id}" ${d.id === compareRight ? 'selected' : ''}>${escapeHtml(d.regionLabel)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="dest-grid-2" style="margin-top:1.25rem">${renderSlot(leftDest)}${renderSlot(rightDest)}</div>
        </div>
      </div>
    `;

    document.getElementById('cmp-left').addEventListener('change', (e) => {
      compareLeft = e.target.value;
      paintComparator();
    });
    document.getElementById('cmp-right').addEventListener('change', (e) => {
      compareRight = e.target.value;
      paintComparator();
    });
  }

  function paintCards() {
    const list = STUDY_DESTINATIONS.filter((d) => {
      const rOk = selectedRegion === 'all' || d.id === selectedRegion;
      const lOk = selectedLevel === 'All' || d.levelsSupported.includes(selectedLevel);
      return rOk && lOk;
    });

    cardsMount.innerHTML = list
      .map((dest) => {
        const euBlock =
          dest.id === 'europe'
            ? `
          <section data-lantern-info="true" class="nos-card" style="padding:clamp(1.25rem,3vw,2rem)">
            <p class="nos-kicker">[ EUROPE // COUNTRY-BY-COUNTRY ]</p>
            <h3 class="nos-section-title">European Universities by Country (${EUROPE_COUNTRIES_UNIVERSITIES.length})</h3>
            <div class="dest-pill-group" style="margin-top:1.25rem">
              <button type="button" data-eu="All" class="dest-pill-btn ${selectedEuCountry === 'All' ? 'is-active' : ''}">All (${EUROPE_COUNTRIES_UNIVERSITIES.length})</button>
              ${EUROPE_COUNTRIES_UNIVERSITIES.map(
                (e) =>
                  `<button type="button" data-eu="${escapeHtml(e.country)}" class="dest-pill-btn ${
                    selectedEuCountry === e.country ? 'is-red' : ''
                  }">${escapeHtml(e.country)}${e.universities.length ? ` (${e.universities.length})` : ''}</button>`
              ).join('')}
            </div>
            <div class="dest-grid-3" style="margin-top:1.5rem">
              ${EUROPE_COUNTRIES_UNIVERSITIES.filter((e) => selectedEuCountry === 'All' || e.country === selectedEuCountry)
                .map((e) => {
                  const trunc = selectedEuCountry === 'All' && e.universities.length > 15;
                  const visible = trunc ? e.universities.slice(0, 12) : e.universities;
                  return `
                    <div class="nos-card-dashed ${selectedEuCountry !== 'All' ? 'dest-eu-span-all' : ''}" style="padding:1.15rem">
                      <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px dashed var(--nos-border);padding-bottom:0.6rem">
                        <h4 style="font-weight:700">${escapeHtml(e.country)}</h4>
                        <span class="font-mono tabular-nums" style="font-size:0.72rem;color:var(--nos-accent);font-weight:600">${
                          e.universities.length ? `${e.universities.length} Unis` : 'Soon'
                        }</span>
                      </div>
                      ${
                        e.universities.length === 0
                          ? '<div style="margin-top:0.85rem;padding:1.25rem;border:1px dashed var(--nos-border);border-radius:0.75rem;text-align:center;font-family:var(--font-mono);font-size:0.75rem;color:var(--nos-text-muted)">Updates coming soon. Stay tuned.</div>'
                          : `<ul class="${selectedEuCountry !== 'All' ? 'dest-eu-cols' : ''}" style="margin-top:0.85rem;display:${
                              selectedEuCountry !== 'All' ? 'grid' : 'flex'
                            };flex-direction:column;gap:0.45rem;font-size:0.85rem;color:var(--nos-text-secondary)">
                              ${visible.map((u) => `<li><span style="color:#D71921">✓</span> ${escapeHtml(u)}</li>`).join('')}
                            </ul>
                            ${
                              trunc
                                ? `<button type="button" data-eu="${escapeHtml(e.country)}" class="font-mono" style="margin-top:0.75rem;font-size:0.72rem;font-weight:600;color:var(--nos-accent);text-transform:uppercase">View all ${e.universities.length} universities &rarr;</button>`
                                : ''
                            }`
                      }
                    </div>`;
                })
                .join('')}
            </div>
          </section>`
            : '';

        return `
          <article data-lantern-info="true" class="nos-card spotlight-card" style="overflow:hidden">
            <div class="spotlight-glow" aria-hidden="true"></div>
            <div class="spotlight-inner dest-card-layout">
              <div class="dest-card-media">
                <img src="${dest.image}" data-lantern-picture="true" alt="${escapeHtml(dest.imageAlt)}" loading="lazy" />
                <div class="dest-media-scrim"></div>
                <div class="dest-media-caption">
                  <p class="font-mono" style="font-size:0.72rem;color:#D71921;font-weight:600;text-transform:uppercase">${escapeHtml(dest.universityLocation)}</p>
                  <p class="font-ndot" style="font-size:1.15rem;margin-top:0.2rem">${escapeHtml(dest.regionLabel)}</p>
                </div>
              </div>
              <div class="dest-card-body" style="padding:clamp(1.25rem,3vw,2rem)">
                <p class="font-mono" style="font-size:0.75rem;color:var(--nos-text-muted)">
                  <strong style="color:var(--nos-accent)">${escapeHtml(dest.regionLabel)}</strong> · Intakes: ${escapeHtml(dest.intakeWindows)}
                </p>
                <h2 style="margin-top:0.45rem;font-size:1.4rem;font-weight:700">${escapeHtml(dest.title)}</h2>
                <p style="margin-top:0.5rem;font-size:0.875rem;color:var(--nos-text-secondary)">${escapeHtml(dest.tagline)}</p>

                <dl class="dest-specs-grid">
                  <div><dt class="font-mono" style="font-size:0.7rem;color:var(--nos-text-muted)">LEVELS</dt><dd style="font-size:0.85rem;font-weight:600;color:var(--nos-accent);margin-top:0.2rem">${escapeHtml(dest.levelsSupported.join(' · '))}</dd></div>
                  <div><dt class="font-mono" style="font-size:0.7rem;color:var(--nos-text-muted)">POST-STUDY</dt><dd style="font-size:0.82rem;color:var(--nos-text-secondary);margin-top:0.2rem">${escapeHtml(dest.postStudyWork)}</dd></div>
                  <div><dt class="font-mono" style="font-size:0.7rem;color:var(--nos-text-muted)">REQUIREMENTS</dt><dd style="font-size:0.82rem;color:var(--nos-text-secondary);margin-top:0.2rem">${escapeHtml(dest.entryRequirements)}</dd></div>
                </dl>

                <ul style="margin-top:1rem;display:flex;flex-direction:column;gap:0.45rem;font-size:0.875rem;color:var(--nos-text-secondary)">
                  ${dest.highlights.map((h) => `<li><span style="color:#D71921">✓</span> ${escapeHtml(h)}</li>`).join('')}
                </ul>

                <div style="margin-top:1.5rem;display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:1rem">
                  ${
                    DIR_SLUGS.includes(dest.id)
                      ? `<a href="#university-directory" data-jump-dir="${dest.id}" class="font-mono" style="font-size:0.75rem;font-weight:600;text-decoration:underline;text-transform:uppercase">View ${escapeHtml(dest.regionLabel)} Table (${DESTINATION_DIRECTORIES[dest.id].length})</a>`
                      : ''
                  }
                  <a href="../contact/index.html" class="nos-btn nos-btn-sm nos-btn-primary">Counseling for ${escapeHtml(dest.regionLabel)} &rarr;</a>
                </div>
              </div>
            </div>
          </article>
          ${euBlock}
        `;
      })
      .join('');

    cardsMount.querySelectorAll('[data-eu]').forEach((btn) =>
      btn.addEventListener('click', () => {
        selectedEuCountry = btn.dataset.eu;
        paintCards();
      })
    );
    cardsMount.querySelectorAll('[data-jump-dir]').forEach((lnk) =>
      lnk.addEventListener('click', () => {
        directorySlug = lnk.dataset.jumpDir;
        directoryPage = 1;
        paintDirectory();
      })
    );
  }

  function paintFlagship() {
    const q = flagshipSearch.trim().toLowerCase();
    const list = STUDY_DESTINATIONS.filter((d) => flagshipRegion === 'all' || d.id === flagshipRegion).flatMap((d) =>
      d.partnerUniversities
        .filter(
          (u) =>
            !q ||
            u.name.toLowerCase().includes(q) ||
            u.city.toLowerCase().includes(q) ||
            u.flagshipPrograms.toLowerCase().includes(q) ||
            d.regionLabel.toLowerCase().includes(q)
        )
        .map((u) => ({ regionLabel: d.regionLabel, ...u }))
    );

    flagshipMount.innerHTML = `
      <section id="flagship-programs" data-lantern-info="true" class="nos-card" style="padding:clamp(1.25rem,3vw,2rem)">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1rem">
          <div>
            <p class="nos-kicker">[ INSTITUTION STRENGTHS ]</p>
            <h2 class="nos-section-title">Flagship Programs</h2>
            <p style="font-size:0.875rem;color:var(--nos-text-secondary);margin-top:0.35rem">Top academic strengths across our study destinations.</p>
          </div>
          <div class="dest-search-wrap">
            <input id="flag-search-input" type="search" value="${escapeHtml(flagshipSearch)}" placeholder="Search university or flagship..." class="nos-input dest-search-input" style="padding-left:1rem" />
          </div>
        </div>

        <div class="dest-pill-group" style="margin-top:1.25rem">
          ${REGION_FILTERS.map(
            (f) => `<button type="button" data-freg="${f.id}" class="dest-pill-btn ${f.id === flagshipRegion ? 'is-active' : ''}">${escapeHtml(f.label)}</button>`
          ).join('')}
        </div>

        <div class="dest-grid-2" style="margin-top:1.25rem">
          ${
            list.length === 0
              ? '<p class="font-mono" style="grid-column:1/-1;text-align:center;padding:2rem;color:var(--nos-text-muted)">No flagship programs matched your search.</p>'
              : list
                  .map(
                    (u) => `
                  <div class="nos-card-dashed" style="padding:1.1rem">
                    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.4rem">
                      <h3 style="font-weight:700">${escapeHtml(u.name)}</h3>
                      <span class="font-mono" style="font-size:0.72rem;color:var(--nos-accent);font-weight:600">${escapeHtml(u.regionLabel)} · ${escapeHtml(u.city)}</span>
                    </div>
                    <p style="margin-top:0.45rem;font-size:0.85rem;color:var(--nos-text-secondary)">
                      Flagship Strengths: <strong style="color:var(--nos-text)">${escapeHtml(u.flagshipPrograms)}</strong>
                    </p>
                  </div>`
                  )
                  .join('')
          }
        </div>
      </section>
    `;

    document.getElementById('flag-search-input').addEventListener('input', (e) => {
      flagshipSearch = e.target.value;
      const pos = e.target.selectionStart;
      paintFlagship();
      const el = document.getElementById('flag-search-input');
      el.focus();
      el.setSelectionRange(pos, pos);
    });
    flagshipMount.querySelectorAll('[data-freg]').forEach((btn) =>
      btn.addEventListener('click', () => {
        flagshipRegion = btn.dataset.freg;
        paintFlagship();
      })
    );
  }

  function paintDirectory() {
    const meta = DIRECTORY_COUNTRY_META.find((m) => m.slug === directorySlug) || DIRECTORY_COUNTRY_META[0];
    const rows = DESTINATION_DIRECTORIES[directorySlug] || [];
    const q = directorySearch.trim().toLowerCase();
    const filtered = rows.filter((r) => {
      const lvlOk = selectedLevel === 'All' || r.program === 'ALL Levels' || r.program === selectedLevel;
      const qOk =
        !q ||
        r.universityName.toLowerCase().includes(q) ||
        r.universityLocation.toLowerCase().includes(q) ||
        r.program.toLowerCase().includes(q);
      return lvlOk && qOk;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const safePage = Math.min(directoryPage, totalPages);
    const slice = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

    dirMount.innerHTML = `
      <section id="university-directory" data-lantern-info="true" class="nos-card" style="padding:clamp(1.25rem,3vw,2rem)">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1rem">
          <div>
            <p class="nos-kicker">[ COMPLETE DATABASE ]</p>
            <h2 class="nos-section-title">${escapeHtml(meta.label)} Directory (${rows.length} Universities)</h2>
          </div>
          <div class="dest-search-wrap">
            <input id="dir-search-input" type="search" value="${escapeHtml(directorySearch)}" placeholder="Search ${escapeHtml(meta.label)}..." class="nos-input dest-search-input" style="padding-left:1rem" />
          </div>
        </div>

        <div class="dest-pill-group" style="margin-top:1.25rem">
          ${DIRECTORY_COUNTRY_META.map(
            (m) => `<button type="button" data-dslug="${m.slug}" class="dest-pill-btn tabular-nums ${
              m.slug === directorySlug ? 'is-active' : ''
            }">${escapeHtml(m.label)} (${DESTINATION_DIRECTORIES[m.slug].length})</button>`
          ).join('')}
        </div>

        <div class="dest-table-wrap">
          <table class="dest-table">
            <thead>
              <tr>
                <th>Sl.</th>
                <th>University Name</th>
                <th>Program</th>
                <th>${escapeHtml(meta.locationLabel)}</th>
                <th>International Scholarship</th>
              </tr>
            </thead>
            <tbody>
              ${
                slice.length === 0
                  ? '<tr><td colspan="5" style="text-align:center;padding:2rem;color:var(--nos-text-muted)">No universities matched your search.</td></tr>'
                  : slice
                      .map(
                        (r) => `
                      <tr>
                        <td class="font-mono tabular-nums" style="color:var(--nos-text-muted)">${r.slNo}</td>
                        <td style="font-weight:600">${escapeHtml(r.universityName)}</td>
                        <td class="font-mono" style="font-size:0.75rem;color:var(--nos-accent);white-space:nowrap">${escapeHtml(r.program)}</td>
                        <td style="font-size:0.8rem;color:var(--nos-text-secondary)">${escapeHtml(r.universityLocation)}</td>
                        <td style="font-size:0.78rem;color:var(--nos-text-muted)">${escapeHtml(r.internationalScholarship)}</td>
                      </tr>`
                      )
                      .join('')
              }
            </tbody>
          </table>
        </div>

        <div class="dest-pagination">
          <span>Showing ${filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–${Math.min(safePage * PAGE_SIZE, filtered.length)} of ${filtered.length}</span>
          <div style="display:flex;align-items:center;gap:0.5rem">
            <button type="button" id="dir-prev" class="nos-btn nos-btn-sm nos-btn-secondary" ${safePage <= 1 ? 'disabled' : ''}>Previous</button>
            <span class="tabular-nums">${safePage} / ${totalPages}</span>
            <button type="button" id="dir-next" class="nos-btn nos-btn-sm nos-btn-secondary" ${safePage >= totalPages ? 'disabled' : ''}>Next</button>
          </div>
        </div>
      </section>
    `;

    document.getElementById('dir-search-input').addEventListener('input', (e) => {
      directorySearch = e.target.value;
      directoryPage = 1;
      const pos = e.target.selectionStart;
      paintDirectory();
      const el = document.getElementById('dir-search-input');
      el.focus();
      el.setSelectionRange(pos, pos);
    });
    dirMount.querySelectorAll('[data-dslug]').forEach((btn) =>
      btn.addEventListener('click', () => {
        directorySlug = btn.dataset.dslug;
        directoryPage = 1;
        paintDirectory();
      })
    );
    document.getElementById('dir-prev')?.addEventListener('click', () => {
      directoryPage = Math.max(1, directoryPage - 1);
      paintDirectory();
    });
    document.getElementById('dir-next')?.addEventListener('click', () => {
      directoryPage = Math.min(totalPages, directoryPage + 1);
      paintDirectory();
    });
  }

  function paintRoster() {
    const q = rosterSearch.trim().toLowerCase();
    const groups = ALL_WEBSITE_UNIVERSITIES_GROUPS.filter((g) => rosterRegion === 'all' || g.id === rosterRegion)
      .map((g) => ({
        ...g,
        universities: q
          ? g.universities.filter((u) => u.name.toLowerCase().includes(q) || u.location.toLowerCase().includes(q))
          : g.universities,
      }))
      .filter((g) => g.universities.length > 0);

    const visibleCount = groups.reduce((s, g) => s + g.universities.length, 0);

    rosterMount.innerHTML = `
      <div data-lantern-info="true" class="nos-card" style="padding:clamp(1.25rem,3vw,2rem)">
        <div class="dest-grid-2" style="border-bottom:1px dashed var(--nos-border);padding-bottom:1.75rem">
          <div>
            <p class="nos-kicker">[ REST OF WORLD // EXTENDED NETWORK ]</p>
            <h2 class="nos-section-title">Global Pathway Options Beyond Featured Destinations</h2>
            <p style="margin-top:0.5rem;font-size:0.875rem;color:var(--nos-text-secondary)">
              For students considering countries outside our primary featured corridors, our counselors compare study options worldwide.
            </p>
            <p class="font-mono" style="margin-top:0.85rem;font-size:0.75rem;color:var(--nos-accent);font-weight:600">${escapeHtml(REST_OF_WORLD_PATHS.join(' · '))}</p>
          </div>
          <div class="nos-card-dashed" style="padding:1.25rem">
            <h3 class="font-mono" style="font-size:0.75rem;font-weight:700;text-transform:uppercase">Counseling Included</h3>
            <ul style="margin-top:0.75rem;display:grid;gap:0.5rem;font-size:0.85rem;color:var(--nos-text-secondary)">
              ${REST_OF_WORLD_SERVICES.map((s) => `<li><span style="color:#D71921">✓</span> ${escapeHtml(s)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div style="margin-top:1.75rem">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1rem">
            <div>
              <h3 class="font-ndot" style="font-size:1.25rem">${TOTAL_ENLISTED_UNIVERSITIES} Complete University Roster</h3>
              <p class="font-mono tabular-nums" style="font-size:0.75rem;color:var(--nos-text-muted);margin-top:0.25rem">
                Showing ${visibleCount} of ${TOTAL_ENLISTED_UNIVERSITIES} universities
              </p>
            </div>
            <button type="button" id="roster-expand-btn" class="nos-btn nos-btn-sm nos-btn-secondary">
              ${expandRoster ? 'Compact Scroll' : 'Expand All Universities'}
            </button>
          </div>

          <div style="margin-top:1rem;display:flex;flex-direction:column;gap:0.75rem">
            <div class="dest-search-wrap">
              <input id="roster-search-input" type="search" value="${escapeHtml(rosterSearch)}" placeholder="Search all ${TOTAL_ENLISTED_UNIVERSITIES} universities..." class="nos-input dest-search-input" style="padding-left:1rem" />
            </div>
            <div class="dest-pill-group">
              <button type="button" data-rreg="all" class="dest-pill-btn ${rosterRegion === 'all' ? 'is-active' : ''}">All (${TOTAL_ENLISTED_UNIVERSITIES})</button>
              ${ALL_WEBSITE_UNIVERSITIES_GROUPS.map(
                (g) => `<button type="button" data-rreg="${g.id}" class="dest-pill-btn tabular-nums ${
                  rosterRegion === g.id ? 'is-red' : ''
                }">${escapeHtml(g.regionLabel)} (${g.universities.length})</button>`
              ).join('')}
            </div>
          </div>

          <div class="dest-roster-scroll ${expandRoster ? 'is-expanded' : ''}">
            ${
              groups.length === 0
                ? '<p class="font-mono" style="text-align:center;padding:2rem;color:var(--nos-text-muted)">No universities matched your search.</p>'
                : groups
                    .map(
                      (g) => `
                    <div style="margin-top:1.5rem">
                      <div style="display:flex;justify-content:space-between;border-bottom:1px dashed var(--nos-border);padding-bottom:0.5rem">
                        <h4 class="font-ndot">${escapeHtml(g.regionLabel)}</h4>
                        <span class="font-mono tabular-nums" style="font-size:0.75rem;color:var(--nos-accent)">${g.universities.length} Unis</span>
                      </div>
                      <div class="dest-grid-3" style="margin-top:0.85rem;gap:0.65rem">
                        ${g.universities
                          .map(
                            (u, idx) => `
                          <div class="nos-card-dashed" style="padding:0.65rem 0.85rem;display:flex;gap:0.6rem;align-items:flex-start">
                            <span class="font-mono tabular-nums" style="font-size:11px;color:var(--nos-accent);font-weight:600">${String(idx + 1).padStart(3, '0')}</span>
                            <div style="min-width:0">
                              <p style="font-size:0.78rem;font-weight:600">${escapeHtml(u.name)}</p>
                              <p style="font-size:0.7rem;color:var(--nos-text-muted)">${escapeHtml(u.location)}</p>
                            </div>
                          </div>`
                          )
                          .join('')}
                      </div>
                    </div>`
                    )
                    .join('')
            }
          </div>
        </div>
      </div>
    `;

    document.getElementById('roster-expand-btn').addEventListener('click', () => {
      expandRoster = !expandRoster;
      paintRoster();
    });
    document.getElementById('roster-search-input').addEventListener('input', (e) => {
      rosterSearch = e.target.value;
      const pos = e.target.selectionStart;
      paintRoster();
      const el = document.getElementById('roster-search-input');
      el.focus();
      el.setSelectionRange(pos, pos);
    });
    rosterMount.querySelectorAll('[data-rreg]').forEach((btn) =>
      btn.addEventListener('click', () => {
        rosterRegion = btn.dataset.rreg;
        paintRoster();
      })
    );
  }

  paintHero();
  paintComparator();
  paintCards();
  paintFlagship();
  paintDirectory();
  paintRoster();
}

initSiteShell();
initDestinations();
initEnhancements();