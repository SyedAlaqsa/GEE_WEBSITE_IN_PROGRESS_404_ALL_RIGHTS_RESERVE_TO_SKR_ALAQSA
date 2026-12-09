import {
  combinePreferredDateAndTime,
  CONSULTATION_EMAIL,
  COUNSELING_TIME_SLOTS,
  DEGREE_LEVELS,
  extractIsoDateFromPreferred,
  extractTimeFromPreferred,
  formatIsoDateToSlash,
  STUDY_DESTINATIONS,
  submitConsultation,
  validateConsultationForm,
} from '../../shared/firebase-client.js';
import { escapeHtml, initEnhancements, initSiteShell } from '../../shared/site-shell.js';

function renderContact() {
  const formState = {
    fullName: '',
    email: '',
    phone: '',
    destination: STUDY_DESTINATIONS[0],
    degreeLevel: 'Undergraduate',
    preferredDateTime: '',
    message: '',
  };

  let confirmed = null;

  const heroMount = document.getElementById('cnt-hero-mount');
  const bodyMount = document.getElementById('cnt-body-mount');

  heroMount.innerHTML = `
    <p class="nos-kicker">[ CONSULTATION // BOOKING DESK ]</p>
    <h1 class="nos-page-title">Book your free 1-on-1 study abroad consultation.</h1>
    <p class="nos-lead">
      Share your preferred destination, degree level, and available date. A regional education counselor will review your inquiry and reply within 24–48 hours.
    </p>
    <div class="cnt-kpi-grid">
      <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="48h" data-immediate="true">48h</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">MAX RESPONSE</p>
      </div>
      <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem;color:var(--nos-accent)"><span class="counter" data-value="98%" data-immediate="true">98%</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">VISA APPROVAL</p>
      </div>
      <div data-lantern-info="true" class="nos-card cnt-kpi-span-2" style="padding:1rem 1.25rem">
        <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="576" data-immediate="true">576</span></p>
        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">PARTNER UNIVERSITIES</p>
      </div>
    </div>
  `;

  function updatePreview() {
    const tEl = document.getElementById('cnt-prev-title');
    const dEl = document.getElementById('cnt-prev-dest');
    const lEl = document.getElementById('cnt-prev-lvl');
    const sEl = document.getElementById('cnt-prev-slot');
    if (tEl) tEl.textContent = formState.fullName.trim() ? `Brief for ${formState.fullName.trim()}` : 'Your Consultation Summary';
    if (dEl) dEl.textContent = formState.destination;
    if (lEl) lEl.textContent = formState.degreeLevel;
    if (sEl) sEl.textContent = formState.preferredDateTime.trim() || 'Select date & time';
  }

  function paintBody() {
    const allowedLevels = DEGREE_LEVELS.filter(
      (l) =>
        formState.destination === 'Malaysia' ||
        formState.destination === 'Undecided / Need Guidance' ||
        l === 'Undergraduate' ||
        l === 'Masters'
    );

    if (!allowedLevels.includes(formState.degreeLevel)) {
      formState.degreeLevel = 'Undergraduate';
    }

    bodyMount.innerHTML = `
      <div class="cnt-split">
        <aside class="cnt-aside" style="display:flex;flex-direction:column;gap:1.5rem">
          <div data-lantern-info="true" class="nos-card-dashed" style="padding:1.5rem">
            <p class="nos-kicker">[ LIVE SESSION PREVIEW ]</p>
            <h2 id="cnt-prev-title" style="margin-top:0.35rem;font-weight:700;font-size:1rem">Your Consultation Summary</h2>
            <dl style="margin-top:1rem;padding-top:0.85rem;border-top:1px dashed var(--nos-border);display:flex;flex-direction:column;gap:0.6rem;font-size:0.78rem">
              <div style="display:flex;justify-content:space-between;gap:0.5rem">
                <dt class="font-mono" style="color:var(--nos-text-muted)">DESTINATION</dt>
                <dd id="cnt-prev-dest" style="font-weight:600;color:var(--nos-accent);text-align:right">${escapeHtml(formState.destination)}</dd>
              </div>
              <div style="display:flex;justify-content:space-between;gap:0.5rem">
                <dt class="font-mono" style="color:var(--nos-text-muted)">DEGREE TRACK</dt>
                <dd id="cnt-prev-lvl" style="font-weight:600;text-align:right">${escapeHtml(formState.degreeLevel)}</dd>
              </div>
              <div style="display:flex;justify-content:space-between;gap:0.5rem">
                <dt class="font-mono" style="color:var(--nos-text-muted)">SLOT</dt>
                <dd id="cnt-prev-slot" class="font-mono tabular-nums" style="color:var(--nos-text-secondary);text-align:right">${escapeHtml(formState.preferredDateTime || 'Select date & time')}</dd>
              </div>
            </dl>
          </div>

          <div data-lantern-info="true" class="nos-card" style="padding:1.5rem">
            <h2 class="font-ndot" style="font-size:1.1rem">Direct Advisory Channels</h2>
            <p style="margin-top:0.5rem;font-size:0.85rem;color:var(--nos-text-secondary)">
              Consultations via Google Meet, Zoom, WhatsApp Video, or in person by appointment.
            </p>
            <dl style="margin-top:1.25rem;display:flex;flex-direction:column;gap:1rem;font-size:0.82rem">
              <div>
                <dt class="font-mono" style="font-weight:700;text-transform:uppercase">Email</dt>
                <dd><a href="mailto:${CONSULTATION_EMAIL}" class="font-mono" style="color:var(--nos-accent)">${CONSULTATION_EMAIL}</a></dd>
              </div>
              <div>
                <dt class="font-mono" style="font-weight:700;text-transform:uppercase">Phone &amp; WhatsApp</dt>
                <dd class="font-mono" style="color:var(--nos-text-secondary)">
                  <p>Chittagong: +880 1717149453</p>
                  <p>Dhaka: +880 1717149453</p>
                  <p>Khulna: +880 1686395927</p>
                </dd>
              </div>
              <div>
                <dt class="font-mono" style="font-weight:700;text-transform:uppercase">Offices</dt>
                <dd style="color:var(--nos-text-secondary)">
                  <p><strong>Chittagong:</strong> House 11, Road 1, Nasirabad Housing Society</p>
                  <p style="margin-top:0.35rem"><strong>Khulna:</strong> 6th Floor, United Tower, KDA Avenue</p>
                </dd>
              </div>
              <div>
                <dt class="font-mono" style="font-weight:700;text-transform:uppercase">Counseling Hours</dt>
                <dd style="color:var(--nos-text-secondary)">
                  <p>Office: Sat – Thu, 10:00 AM – 6:30 PM</p>
                  <p>Online: Sun – Sat, 10:00 AM – 6:30 PM</p>
                </dd>
              </div>
            </dl>
          </div>
        </aside>

        <div class="cnt-form-col">
          ${
            confirmed
              ? `<div data-lantern-info="true" class="nos-card" style="padding:clamp(1.5rem,3vw,2.25rem)">
                  <h2 class="font-ndot" style="font-size:1.4rem;color:var(--nos-accent)">Consultation Request Confirmed</h2>
                  <p style="margin-top:0.65rem;font-size:0.9rem;line-height:1.65;color:var(--nos-text-secondary)">
                    Thank you, <strong style="color:var(--nos-text)">${escapeHtml(confirmed.fullName)}</strong>. Your consultation for
                    <strong style="color:var(--nos-accent)">${escapeHtml(confirmed.destination)}</strong> (${escapeHtml(confirmed.degreeLevel)}) on
                    <strong style="color:var(--nos-text)">${escapeHtml(confirmed.preferredDateTime)}</strong> has been securely saved and routed to
                    <a href="mailto:${CONSULTATION_EMAIL}" class="font-mono" style="color:var(--nos-accent)">${CONSULTATION_EMAIL}</a>.
                  </p>
                  <div class="nos-card-dashed" style="margin-top:1.25rem;padding:0.9rem 1rem">
                    <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted)">BOOKING REFERENCE ID</p>
                    <p class="font-mono tabular-nums" style="font-weight:700;margin-top:0.2rem">${escapeHtml(confirmed.id)}</p>
                  </div>
                  <div style="margin-top:1.5rem;display:flex;flex-wrap:wrap;gap:0.75rem">
                    <a href="mailto:${CONSULTATION_EMAIL}?subject=${encodeURIComponent(
                      `Consultation Booking (${confirmed.id}): ${confirmed.fullName}`
                    )}" class="nos-btn nos-btn-red">Send Email Copy</a>
                    <button type="button" id="cnt-reset-btn" class="nos-btn nos-btn-secondary">Submit Another Request</button>
                  </div>
                </div>`
              : `<form id="cnt-form" novalidate data-lantern-info="true" class="nos-card" style="padding:clamp(1.25rem,3vw,2rem)">
                  <h2 class="font-ndot" style="font-size:1.3rem">Consultation Request Form</h2>
                  <p style="margin-top:0.35rem;font-size:0.875rem;color:var(--nos-text-secondary)">
                    Fields marked with * are required so an advisor can prepare relevant university options.
                  </p>

                  <div id="cnt-submit-err" role="alert" style="margin-top:1rem;padding:0.75rem 1rem;border-radius:0.85rem;border:1px solid #D71921;background:var(--nos-accent-soft);color:#D71921;font-size:0.85rem" hidden></div>

                  <div class="sr-only" aria-hidden="true">
                    <input id="cnt-hp" type="text" tabindex="-1" autocomplete="off" />
                  </div>

                  <div class="cnt-form-grid">
                    <div>
                      <label for="f-name" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Full Name *</label>
                      <input id="f-name" type="text" required maxlength="100" value="${escapeHtml(formState.fullName)}" placeholder="e.g., Nadia Rahman" class="nos-input" style="margin-top:0.35rem" />
                      <p id="err-fullName" class="cnt-err" hidden></p>
                    </div>

                    <div>
                      <label for="f-email" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Email Address *</label>
                      <input id="f-email" type="email" required maxlength="120" value="${escapeHtml(formState.email)}" placeholder="you@example.com" class="nos-input" style="margin-top:0.35rem" />
                      <p id="err-email" class="cnt-err" hidden></p>
                    </div>

                    <div>
                      <label for="f-phone" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Phone / WhatsApp *</label>
                      <input id="f-phone" type="tel" required maxlength="30" value="${escapeHtml(formState.phone)}" placeholder="+880 1717149453" class="nos-input" style="margin-top:0.35rem" />
                      <p id="err-phone" class="cnt-err" hidden></p>
                    </div>

                    <div>
                      <label for="f-dt" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Preferred Date &amp; Time *</label>
                      <input id="f-dt" type="text" required maxlength="80" value="${escapeHtml(formState.preferredDateTime)}" placeholder="01/01/2026, 12:00 PM" class="nos-input tabular-nums" style="margin-top:0.35rem" />
                      <div class="cnt-dt-pair">
                        <input id="f-date-pick" type="date" aria-label="Pick consultation date" value="${extractIsoDateFromPreferred(formState.preferredDateTime)}" class="nos-input" />
                        <select id="f-time-pick" aria-label="Pick consultation time" class="nos-select">
                          <option value="">Select time slot</option>
                          ${COUNSELING_TIME_SLOTS.map(
                            (s) => `<option value="${s}" ${extractTimeFromPreferred(formState.preferredDateTime) === s ? 'selected' : ''}>${s}</option>`
                          ).join('')}
                        </select>
                      </div>
                      <p id="err-preferredDateTime" class="cnt-err" hidden></p>
                    </div>

                    <div>
                      <label for="f-dest" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Study Destination *</label>
                      <select id="f-dest" class="nos-select" style="margin-top:0.35rem">
                        ${STUDY_DESTINATIONS.map(
                          (d) => `<option value="${escapeHtml(d)}" ${d === formState.destination ? 'selected' : ''}>${escapeHtml(d)}</option>`
                        ).join('')}
                      </select>
                      <p id="err-destination" class="cnt-err" hidden></p>
                    </div>

                    <div>
                      <label for="f-lvl" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Degree Level *</label>
                      <select id="f-lvl" class="nos-select" style="margin-top:0.35rem">
                        ${allowedLevels
                          .map((l) => `<option value="${l}" ${l === formState.degreeLevel ? 'selected' : ''}>${l}</option>`)
                          .join('')}
                      </select>
                      <p id="err-degreeLevel" class="cnt-err" hidden></p>
                    </div>
                  </div>

                  <div style="margin-top:1.25rem">
                    <label for="f-msg" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Academic Background &amp; Questions (Optional)</label>
                    <textarea id="f-msg" rows="4" maxlength="1500" placeholder="Share GPA, target intake, preferred field, or scholarship questions..." class="nos-textarea" style="margin-top:0.35rem">${escapeHtml(formState.message)}</textarea>
                    <p id="err-message" class="cnt-err" hidden></p>
                  </div>

                  <div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px dashed var(--nos-border);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem">
                    <p class="font-mono" style="font-size:0.75rem;color:var(--nos-text-muted)">
                      Routed to <a href="mailto:${CONSULTATION_EMAIL}" style="color:var(--nos-accent)">${CONSULTATION_EMAIL}</a>
                    </p>
                    <button type="submit" id="cnt-submit-btn" class="nos-btn nos-btn-red">Confirm Booking</button>
                  </div>
                </form>`
          }
        </div>
      </div>
    `;

    if (confirmed) {
      document.getElementById('cnt-reset-btn').addEventListener('click', () => {
        confirmed = null;
        paintBody();
      });
      return;
    }

    document.getElementById('f-name').addEventListener('input', (e) => {
      formState.fullName = e.target.value;
      updatePreview();
    });
    document.getElementById('f-email').addEventListener('input', (e) => {
      formState.email = e.target.value;
    });
    document.getElementById('f-phone').addEventListener('input', (e) => {
      formState.phone = e.target.value;
    });
    document.getElementById('f-dt').addEventListener('input', (e) => {
      formState.preferredDateTime = e.target.value;
      updatePreview();
    });
    document.getElementById('f-date-pick').addEventListener('change', (e) => {
      const slash = formatIsoDateToSlash(e.target.value);
      if (!slash) return;
      const curTime = extractTimeFromPreferred(formState.preferredDateTime) || '12:00 PM';
      formState.preferredDateTime = combinePreferredDateAndTime(slash, curTime);
      document.getElementById('f-dt').value = formState.preferredDateTime;
      updatePreview();
    });
    document.getElementById('f-time-pick').addEventListener('change', (e) => {
      if (!e.target.value) return;
      const iso = extractIsoDateFromPreferred(formState.preferredDateTime);
      const slash = formatIsoDateToSlash(iso);
      formState.preferredDateTime = combinePreferredDateAndTime(slash, e.target.value);
      document.getElementById('f-dt').value = formState.preferredDateTime;
      updatePreview();
    });
    document.getElementById('f-dest').addEventListener('change', (e) => {
      formState.destination = e.target.value;
      paintBody();
    });
    document.getElementById('f-lvl').addEventListener('change', (e) => {
      formState.degreeLevel = e.target.value;
      updatePreview();
    });
    document.getElementById('f-msg').addEventListener('input', (e) => {
      formState.message = e.target.value;
    });

    document.getElementById('cnt-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errBanner = document.getElementById('cnt-submit-err');
      errBanner.setAttribute('hidden', '');

      ['fullName', 'email', 'phone', 'preferredDateTime', 'destination', 'degreeLevel', 'message'].forEach((k) => {
        const el = document.getElementById(`err-${k}`);
        if (el) el.setAttribute('hidden', '');
      });

      const checked = validateConsultationForm(formState);
      if (!checked.ok) {
        Object.entries(checked.errors).forEach(([k, msg]) => {
          const el = document.getElementById(`err-${k}`);
          if (el) {
            el.textContent = msg;
            el.removeAttribute('hidden');
          }
        });
        return;
      }

      const btn = document.getElementById('cnt-submit-btn');
      btn.disabled = true;
      btn.textContent = 'Submitting...';

      try {
        const res = await submitConsultation(checked.data, {
          honeypot: document.getElementById('cnt-hp').value,
        });
        confirmed = { id: res.id, ...checked.data };
        formState.fullName = '';
        formState.email = '';
        formState.phone = '';
        formState.preferredDateTime = '';
        formState.message = '';
        paintBody();
      } catch (err) {
        errBanner.textContent =
          err instanceof Error ? err.message : 'Unable to save your booking right now.';
        errBanner.removeAttribute('hidden');
        btn.disabled = false;
        btn.textContent = 'Confirm Booking';
      }
    });
  }

  paintBody();
}

initSiteShell();
renderContact();
initEnhancements();