import {
  auth,
  checkAdminRole,
  CONSULTATION_STATUSES,
  deleteConsultationRecord,
  googleAuthProvider,
  onAuthStateChanged,
  sanitizeCsvCell,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  subscribeConsultations,
  updateConsultationRecord,
} from '../../shared/firebase-client.js';
import { escapeHtml, initEnhancements, initSiteShell } from '../../shared/site-shell.js';

const STATUS_LABELS = {
  pending: 'Pending Review',
  scheduled: 'Scheduled',
  completed: 'Completed',
  archived: 'Archived',
  New: 'New',
  Contacted: 'Contacted',
  'Application Submitted': 'Application Submitted',
  'Visa Approved': 'Visa Approved',
};

function renderAdminPortal() {
  const root = document.getElementById('admin-root');
  let currentUser = null;
  let authReady = false;
  let isAdmin = false;
  let authError = '';
  let records = [];
  let loading = false;
  let dataError = '';
  let statusFilter = 'all';
  let searchQuery = '';
  let selectedId = null;
  let pendingDeleteId = null;
  let saveMsg = '';
  let unsubSnapshot = null;

  onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    authReady = true;
    authError = '';
    if (unsubSnapshot) {
      unsubSnapshot();
      unsubSnapshot = null;
    }

    if (!user) {
      isAdmin = false;
      records = [];
      paint();
      return;
    }

    isAdmin = await checkAdminRole(user);
    if (!isAdmin) {
      records = [];
      paint();
      return;
    }

    loading = true;
    paint();
    unsubSnapshot = subscribeConsultations(
      (items) => {
        records = items;
        loading = false;
        dataError = '';
        paint();
      },
      (err) => {
        loading = false;
        dataError = err?.message || 'Unable to load bookings.';
        paint();
      }
    );
  });

  function getFiltered() {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((r) => {
      const sOk = statusFilter === 'all' || r.status === statusFilter;
      const qOk =
        !q ||
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.destination.toLowerCase().includes(q) ||
        r.degreeLevel.toLowerCase().includes(q);
      return sOk && qOk;
    });
  }

  function exportCsv() {
    const rowsData = getFiltered();
    const headers = [
      'Reference ID', 'Full Name', 'Email', 'Phone', 'Destination',
      'Degree Level', 'Preferred Date & Time', 'Status', 'Message', 'Admin Notes', 'Submitted At',
    ];
    const rows = rowsData.map((r) =>
      [
        r.id, r.fullName, r.email, r.phone, r.destination,
        r.degreeLevel, r.preferredDateTime, r.status, r.message,
        r.adminNotes, r.createdAt ? r.createdAt.toISOString() : '',
      ]
        .map(sanitizeCsvCell)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `consultations-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function paint() {
    if (!authReady) {
      root.innerHTML = `<div class="font-mono" style="padding:4rem;text-align:center;color:var(--nos-text-muted)">[ VERIFYING COUNSELOR SESSION... ]</div>`;
      return;
    }

    if (!currentUser) {
      root.innerHTML = `
        <div data-lantern-info="true" class="nos-card adm-auth-card">
          <p class="nos-kicker">[ RESTRICTED PORTAL ]</p>
          <h1 class="nos-section-title" style="margin-top:0.5rem">Consultant Admin Portal</h1>
          <p style="margin-top:0.65rem;font-size:0.875rem;color:var(--nos-text-secondary)">
            Sign in with your verified Global Education Expert administrator email or Google account.
          </p>
          ${authError ? `<p role="alert" style="margin-top:1rem;padding:0.65rem;border-radius:0.75rem;border:1px solid #D71921;background:var(--nos-accent-soft);color:#D71921;font-size:0.78rem">${escapeHtml(authError)}</p>` : ''}
          <form id="adm-login-form" style="margin-top:1.25rem;display:flex;flex-direction:column;gap:0.85rem;text-align:left">
            <div>
              <label for="adm-email" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Administrator Email</label>
              <input id="adm-email" type="email" required placeholder="azfar.mazumder@gmail.com" class="nos-input" style="margin-top:0.35rem" />
            </div>
            <div>
              <label for="adm-pw" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Password</label>
              <input id="adm-pw" type="password" required minlength="6" placeholder="Enter password" class="nos-input" style="margin-top:0.35rem" />
            </div>
            <button type="submit" class="nos-btn nos-btn-red" style="width:100%">Sign In with Email</button>
          </form>
          <button type="button" id="adm-google-btn" class="nos-btn nos-btn-secondary" style="width:100%;margin-top:0.75rem">
            Sign in with Google
          </button>
        </div>
      `;

      document.getElementById('adm-login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('adm-email').value.trim();
        const pw = document.getElementById('adm-pw').value;
        try {
          await signInWithEmailAndPassword(auth, email, pw);
        } catch {
          authError = 'Invalid administrator email or password.';
          paint();
        }
      });

      document.getElementById('adm-google-btn').addEventListener('click', async () => {
        try {
          await signInWithPopup(auth, googleAuthProvider);
        } catch (err) {
          authError = err?.message || 'Unable to complete Google sign-in.';
          paint();
        }
      });
      return;
    }

    if (!isAdmin) {
      root.innerHTML = `
        <div class="nos-card adm-auth-card">
          <h1 class="font-ndot" style="font-size:1.25rem">Restricted Counselor Access</h1>
          <p style="margin-top:0.65rem;font-size:0.875rem;color:var(--nos-text-secondary)">
            Signed in as <strong>${escapeHtml(currentUser.email)}</strong>. Consultation booking records are restricted to verified consultancy administrators.
          </p>
          <button type="button" id="adm-signout" class="nos-btn nos-btn-secondary" style="margin-top:1.5rem">Sign Out</button>
        </div>
      `;
      document.getElementById('adm-signout').addEventListener('click', () => signOut(auth));
      return;
    }

    const filtered = getFiltered();
    const sel = records.find((r) => r.id === selectedId) || null;
    const total = records.length;
    const pending = records.filter((r) => r.status === 'pending').length;
    const scheduled = records.filter((r) => r.status === 'scheduled').length;
    const completed = records.filter((r) => r.status === 'completed').length;

    root.innerHTML = `
      <div class="adm-head">
        <div>
          <p class="nos-kicker">[ CONSULTANT ADMIN PORTAL ]</p>
          <h1 class="nos-page-title">Consultation Bookings &amp; Inquiries</h1>
          <p class="font-mono" style="font-size:0.75rem;color:var(--nos-text-muted);margin-top:0.35rem">Signed in as ${escapeHtml(currentUser.email)}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.65rem">
          <button type="button" id="adm-export-btn" class="nos-btn nos-btn-sm nos-btn-secondary" ${filtered.length === 0 ? 'disabled' : ''}>Download CSV</button>
          <button type="button" id="adm-signout-btn" class="nos-btn nos-btn-sm nos-btn-secondary">Sign Out</button>
        </div>
      </div>

      <div data-lantern-info="true" class="nos-card adm-kpi-strip">
        <div class="adm-kpi-cell"><p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted)">TOTAL</p><p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem">${total}</p></div>
        <div class="adm-kpi-cell"><p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted)">PENDING</p><p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem;color:var(--nos-accent)">${pending}</p></div>
        <div class="adm-kpi-cell"><p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted)">SCHEDULED</p><p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem">${scheduled}</p></div>
        <div class="adm-kpi-cell"><p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted)">COMPLETED</p><p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem">${completed}</p></div>
      </div>

      <div class="adm-toolbar">
        <div class="adm-pill-group">
          <button type="button" data-adm-st="all" class="adm-pill-btn ${statusFilter === 'all' ? 'is-active' : ''}">All Bookings</button>
          ${CONSULTATION_STATUSES.map(
            (st) => `<button type="button" data-adm-st="${st}" class="adm-pill-btn ${statusFilter === st ? 'is-active' : ''}">${escapeHtml(STATUS_LABELS[st] || st)}</button>`
          ).join('')}
        </div>
        <div style="width:100%;max-width:18rem">
          <input id="adm-search" type="search" value="${escapeHtml(searchQuery)}" placeholder="Search name, email, destination..." class="nos-input" style="border-radius:9999px" />
        </div>
      </div>

      ${dataError ? `<div style="margin-top:1rem;padding:0.85rem;border-radius:0.85rem;border:1px solid #D71921;background:var(--nos-accent-soft);color:#D71921;font-size:0.85rem">${escapeHtml(dataError)}</div>` : ''}

      <div class="adm-split">
        <div class="nos-card adm-table-col" style="overflow:hidden">
          ${
            loading
              ? '<div class="font-mono" style="padding:2.5rem;text-align:center;color:var(--nos-text-muted)">Loading consultation records...</div>'
              : filtered.length === 0
                ? '<div class="font-mono" style="padding:2.5rem;text-align:center;color:var(--nos-text-muted)">No consultation bookings match your filter.</div>'
                : `<div class="adm-table-wrap">
                    <table class="adm-table">
                      <thead><tr><th>Student</th><th>Destination</th><th>Status</th><th style="text-align:right">Submitted</th></tr></thead>
                      <tbody>
                        ${filtered
                          .map(
                            (r) => `
                          <tr data-sel-id="${escapeHtml(r.id)}" class="${r.id === selectedId ? 'is-selected' : ''}">
                            <td><p style="font-weight:700">${escapeHtml(r.fullName)}</p><p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted)">${escapeHtml(r.email)}</p></td>
                            <td style="font-size:0.78rem"><p style="font-weight:600">${escapeHtml(r.destination)}</p><p style="color:var(--nos-text-muted)">${escapeHtml(r.degreeLevel)}</p></td>
                            <td class="font-mono" style="font-size:0.75rem;font-weight:700;color:var(--nos-accent)">${escapeHtml(STATUS_LABELS[r.status] || r.status)}</td>
                            <td class="font-mono tabular-nums" style="text-align:right;font-size:0.75rem;color:var(--nos-text-muted)">${r.createdAt ? r.createdAt.toLocaleDateString() : 'Pending'}</td>
                          </tr>`
                          )
                          .join('')}
                      </tbody>
                    </table>
                  </div>`
          }
        </div>

        <div data-lantern-info="true" class="nos-card adm-inspector-col" style="padding:1.5rem">
          ${
            sel
              ? `<div>
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;border-bottom:1px dashed var(--nos-border);padding-bottom:1rem">
                    <div>
                      <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted)">Ref: ${escapeHtml(sel.id)}</p>
                      <h2 class="font-ndot" style="margin-top:0.25rem;font-size:1.15rem">${escapeHtml(sel.fullName)}</h2>
                    </div>
                    ${
                      pendingDeleteId === sel.id
                        ? `<div style="display:flex;gap:0.4rem">
                            <button type="button" id="adm-del-confirm" class="nos-btn nos-btn-sm nos-btn-red">Confirm</button>
                            <button type="button" id="adm-del-cancel" class="nos-btn nos-btn-sm nos-btn-secondary">Cancel</button>
                          </div>`
                        : `<button type="button" id="adm-del-req" class="nos-btn nos-btn-sm nos-btn-secondary" style="color:var(--nos-accent)">Delete</button>`
                    }
                  </div>
                  <dl style="margin-top:1rem;display:flex;flex-direction:column;gap:0.75rem;font-size:0.84rem">
                    <div><dt class="font-mono" style="font-size:0.7rem;color:var(--nos-text-muted)">EMAIL &amp; PHONE</dt><dd>${escapeHtml(sel.email)} · ${escapeHtml(sel.phone)}</dd></div>
                    <div><dt class="font-mono" style="font-size:0.7rem;color:var(--nos-text-muted)">DESTINATION &amp; LEVEL</dt><dd>${escapeHtml(sel.destination)} · ${escapeHtml(sel.degreeLevel)}</dd></div>
                    <div><dt class="font-mono" style="font-size:0.7rem;color:var(--nos-text-muted)">PREFERRED DATE &amp; TIME</dt><dd class="font-mono tabular-nums" style="color:var(--nos-accent)">${escapeHtml(sel.preferredDateTime)}</dd></div>
                    <div><dt class="font-mono" style="font-size:0.7rem;color:var(--nos-text-muted)">STUDENT MESSAGE</dt><dd class="nos-card-dashed" style="margin-top:0.3rem;padding:0.75rem;font-size:0.78rem;color:var(--nos-text-secondary)">${escapeHtml(sel.message || 'No additional notes provided.')}</dd></div>
                  </dl>
                  <div style="margin-top:1.25rem;padding-top:1rem;border-top:1px dashed var(--nos-border);display:flex;flex-direction:column;gap:0.85rem">
                    <div>
                      <label for="adm-draft-st" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Counseling Status</label>
                      <select id="adm-draft-st" class="nos-select" style="margin-top:0.35rem">
                        ${CONSULTATION_STATUSES.map(
                          (st) => `<option value="${st}" ${st === sel.status ? 'selected' : ''}>${escapeHtml(STATUS_LABELS[st] || st)}</option>`
                        ).join('')}
                      </select>
                    </div>
                    <div>
                      <label for="adm-draft-notes" class="font-mono" style="font-size:0.72rem;font-weight:600;text-transform:uppercase">Counselor Notes</label>
                      <textarea id="adm-draft-notes" rows="3" maxlength="1000" class="nos-textarea" style="margin-top:0.35rem">${escapeHtml(sel.adminNotes)}</textarea>
                    </div>
                    <div style="display:flex;justify-content:space-between;align-items:center">
                      <span class="font-mono" style="font-size:0.75rem;font-weight:700;color:var(--nos-accent)">${escapeHtml(saveMsg)}</span>
                      <button type="button" id="adm-save-btn" class="nos-btn nos-btn-sm nos-btn-red">Save Changes</button>
                    </div>
                  </div>
                </div>`
              : '<div class="font-mono" style="padding:3rem 1rem;text-align:center;font-size:0.78rem;color:var(--nos-text-muted)">SELECT A CONSULTATION RECORD TO INSPECT OR UPDATE.</div>'
          }
        </div>
      </div>
    `;

    document.getElementById('adm-signout-btn').addEventListener('click', () => signOut(auth));
    document.getElementById('adm-export-btn').addEventListener('click', exportCsv);
    document.getElementById('adm-search').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      const pos = e.target.selectionStart;
      paint();
      const el = document.getElementById('adm-search');
      el.focus();
      el.setSelectionRange(pos, pos);
    });

    root.querySelectorAll('[data-adm-st]').forEach((btn) =>
      btn.addEventListener('click', () => {
        statusFilter = btn.dataset.admSt;
        paint();
      })
    );

    root.querySelectorAll('[data-sel-id]').forEach((row) =>
      row.addEventListener('click', () => {
        selectedId = row.dataset.selId;
        pendingDeleteId = null;
        saveMsg = '';
        paint();
      })
    );

    document.getElementById('adm-save-btn')?.addEventListener('click', async () => {
      const btn = document.getElementById('adm-save-btn');
      btn.disabled = true;
      btn.textContent = 'Saving...';
      try {
        await updateConsultationRecord(
          sel.id,
          document.getElementById('adm-draft-st').value,
          document.getElementById('adm-draft-notes').value
        );
        saveMsg = 'Saved';
        paint();
      } catch {
        saveMsg = 'Update failed';
        paint();
      }
    });

    document.getElementById('adm-del-req')?.addEventListener('click', () => {
      pendingDeleteId = sel.id;
      paint();
    });
    document.getElementById('adm-del-cancel')?.addEventListener('click', () => {
      pendingDeleteId = null;
      paint();
    });
    document.getElementById('adm-del-confirm')?.addEventListener('click', async () => {
      await deleteConsultationRecord(sel.id);
      selectedId = null;
      pendingDeleteId = null;
      paint();
    });
  }

  paint();
}

initSiteShell();
renderAdminPortal();
initEnhancements();