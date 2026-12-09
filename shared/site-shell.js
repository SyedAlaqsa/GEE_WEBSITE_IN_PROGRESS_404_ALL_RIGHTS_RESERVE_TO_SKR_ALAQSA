//Renders the Nothing OS Navbar, Footer, WhatsApp Advisor, Dot-Matrix World Radar `<canvas>`, Scroll Progress Bar, Scroll Reveal, Spotlight Hover, Animated Counters, and the **Moveable Rope-Tied Vintage Lantern** with proximity detection (`logo`, `pictures`, `information`).//

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const THEME_STORAGE_KEY = 'gex_nothing_lantern_on';
const POS_STORAGE_KEY = 'gex_nothing_lantern_pos';

function getStoredLanternOn() {
  try {
    const val = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (val === 'false') return false;
    if (val === 'true') return true;
  } catch {
    // ignore
  }
  return true;
}

function getStoredLanternPos() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const fallback = w < 640
    ? { x: Math.max(72, w - 58), y: 118 }
    : { x: Math.max(120, w - 110), y: 132 };
  try {
    const raw = window.localStorage.getItem(POS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (Number.isFinite(parsed.x) && Number.isFinite(parsed.y)) {
      return {
        x: Math.max(40, Math.min(w - 40, parsed.x)),
        y: Math.max(92, Math.min(h - 66, parsed.y)),
      };
    }
  } catch {
    // ignore
  }
  return fallback;
}

function getNavLinks(basePath) {
  const p = (sub) => (basePath === '.' ? `./pages/${sub}/index.html` : `../${sub}/index.html`);
  const home = basePath === '.' ? './index.html' : '../../index.html';
  return [
    { id: 'home', label: 'Home', href: home },
    { id: 'destinations', label: 'Destinations', href: p('destinations') },
    { id: 'services', label: 'Services', href: p('services') },
    { id: 'scholarships', label: 'Scholarships', href: p('scholarships') },
    { id: 'partners', label: 'Partners', href: p('partners') },
    { id: 'stories', label: 'Stories', href: p('stories') },
    { id: 'about', label: 'About Us', href: p('about') },
    { id: 'contact', label: 'Contact', href: p('contact') },
  ];
}

function getEmblemSvg() {
  return `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%" aria-hidden="true">
      <circle cx="32" cy="32" r="27" stroke="currentColor" stroke-width="2" stroke-dasharray="3 4" opacity="0.6" />
      <path d="M32 10L51 17L32 24L13 17L32 10Z" fill="currentColor" />
      <path d="M48 18V26" stroke="#D71921" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="48" cy="28" r="2.2" fill="#D71921" />
      <circle cx="32" cy="36" r="10.5" stroke="currentColor" stroke-width="2" />
      <line x1="32" y1="25.5" x2="32" y2="46.5" stroke="currentColor" stroke-width="1.5" />
      <line x1="21.5" y1="36" x2="42.5" y2="36" stroke="currentColor" stroke-width="1.5" />
      <ellipse cx="32" cy="36" rx="5" ry="10.5" stroke="currentColor" stroke-width="1.4" />
      <rect x="20" y="50" width="24" height="4.5" rx="2.25" fill="#D71921" />
    </svg>
  `;
}

function renderBackgroundRadar() {
  const bg = document.createElement('div');
  bg.className = 'nos-radar-bg';
  bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<canvas id="nos-radar-canvas" class="nos-radar-canvas"></canvas>';
  document.body.prepend(bg);

  const canvas = document.getElementById('nos-radar-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const HUBS = [
    { label: 'CANADA', bx: 0.21, by: 0.31, ox: 0, oy: -16, accent: false },
    { label: 'UK', bx: 0.455, by: 0.28, ox: -20, oy: -14, accent: true },
    { label: 'NL', bx: 0.495, by: 0.305, ox: 16, oy: -16, accent: false },
    { label: 'DE', bx: 0.535, by: 0.355, ox: 14, oy: 16, accent: false },
    { label: 'MY', bx: 0.745, by: 0.585, ox: -12, oy: 18, accent: true },
    { label: 'KR', bx: 0.825, by: 0.36, ox: 12, oy: -15, accent: false },
    { label: 'AU', bx: 0.845, by: 0.755, ox: 0, oy: 18, accent: false },
  ];

  const ROUTES = [
    { f: 4, t: 1, c: -0.24, d: 11, o: 0.0, red: true },
    { f: 4, t: 3, c: -0.21, d: 10.5, o: 0.32, red: false },
    { f: 4, t: 6, c: 0.22, d: 8.5, o: 0.58, red: false },
    { f: 1, t: 0, c: -0.26, d: 9.5, o: 0.18, red: true },
    { f: 4, t: 5, c: -0.22, d: 9.0, o: 0.72, red: false },
    { f: 2, t: 0, c: -0.22, d: 10.0, o: 0.45, red: false },
    { f: 3, t: 5, c: -0.25, d: 11.5, o: 0.85, red: true },
  ];

  const POLYS = [
    [[0.08, 0.21], [0.18, 0.17], [0.29, 0.19], [0.33, 0.28], [0.29, 0.38], [0.24, 0.46], [0.21, 0.52], [0.16, 0.44], [0.12, 0.34]],
    [[0.24, 0.54], [0.31, 0.56], [0.36, 0.64], [0.33, 0.76], [0.28, 0.88], [0.24, 0.77], [0.22, 0.62]],
    [[0.44, 0.22], [0.52, 0.19], [0.59, 0.23], [0.6, 0.34], [0.54, 0.4], [0.46, 0.39], [0.44, 0.31]],
    [[0.45, 0.43], [0.55, 0.43], [0.61, 0.52], [0.58, 0.68], [0.52, 0.79], [0.47, 0.67], [0.43, 0.53]],
    [[0.6, 0.2], [0.74, 0.18], [0.88, 0.23], [0.91, 0.34], [0.84, 0.45], [0.77, 0.59], [0.68, 0.56], [0.61, 0.44]],
    [[0.78, 0.69], [0.89, 0.68], [0.92, 0.78], [0.85, 0.84], [0.77, 0.79]],
  ];

  function inPoly(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i];
      const [xj, yj] = poly[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi) {
        inside = !inside;
      }
    }
    return inside;
  }

  const dots = [];
  for (let gx = 0.06; gx <= 0.94; gx += 0.015) {
    for (let gy = 0.14; gy <= 0.9; gy += 0.022) {
      if (POLYS.some((p) => inPoly(gx, gy, p))) dots.push([gx, gy]);
    }
  }

  let width = 0;
  let height = 0;
  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const draw = (ts) => {
    const t = ts * 0.001;
    const dark = document.documentElement.dataset.theme === 'dark';
    const compact = width < 768;
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = dark ? 'rgba(244,244,242,0.14)' : 'rgba(17,17,17,0.14)';
    const rDot = compact ? 0.7 : 0.9;
    for (const [dx, dy] of dots) {
      ctx.beginPath();
      ctx.arc(dx * width, dy * height, rDot, 0, Math.PI * 2);
      ctx.fill();
    }

    const pos = HUBS.map((h) => ({
      x: (compact ? 0.05 + h.bx * 0.9 : h.bx) * width,
      y: (compact ? 0.1 + h.by * 0.8 : h.by) * height,
      h,
    }));

    for (const rt of ROUTES) {
      const a = pos[rt.f];
      const b = pos[rt.t];
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      const cx = mx - (b.y - a.y) * rt.c;
      const cy = my + (b.x - a.x) * rt.c;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(cx, cy, b.x, b.y);
      ctx.setLineDash([2, 6]);
      ctx.lineDashOffset = -t * 14;
      ctx.lineWidth = 1;
      ctx.strokeStyle = rt.red
        ? 'rgba(215,25,33,0.36)'
        : dark ? 'rgba(244,244,242,0.16)' : 'rgba(17,17,17,0.18)';
      ctx.stroke();
      ctx.restore();

      const p = ((t / rt.d) + rt.o) % 1;
      const inv = 1 - p;
      const px = inv * inv * a.x + 2 * inv * p * cx + p * p * b.x;
      const py = inv * inv * a.y + 2 * inv * p * cy + p * p * b.y;
      ctx.beginPath();
      ctx.arc(px, py, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = rt.red ? '#D71921' : dark ? '#F4F4F2' : '#111111';
      ctx.fill();
    }

    ctx.save();
    ctx.font = `${compact ? 9 : 10}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const item of pos) {
      ctx.beginPath();
      ctx.arc(item.x, item.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = item.h.accent ? '#D71921' : dark ? '#F4F4F2' : '#111111';
      ctx.fill();

      const lx = item.x + item.h.ox;
      const ly = item.y + item.h.oy;
      const wBox = ctx.measureText(item.h.label).width + 12;
      ctx.fillStyle = dark ? 'rgba(15,15,15,0.85)' : 'rgba(255,255,255,0.88)';
      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(17,17,17,0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(lx - wBox / 2, ly - 8, wBox, 16, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = dark ? '#E5E5E0' : '#111111';
      ctx.fillText(item.h.label, lx, ly + 0.5);
    }
    ctx.restore();
  };

  if (reduced) {
    draw(0);
  } else {
    const loop = (ts) => {
      if (!document.hidden) draw(ts);
      window.requestAnimationFrame(loop);
    };
    window.requestAnimationFrame(loop);
  }
}

export function initSiteShell() {
  const pageId = document.body.dataset.page || 'home';
  const basePath = document.body.dataset.basePath || '.';
  const links = getNavLinks(basePath);
  const contactHref = links.find((l) => l.id === 'contact')?.href || './pages/contact/index.html';
  const adminHref = basePath === '.' ? './pages/admin/index.html' : '../admin/index.html';
  const homeHref = links[0].href;

  let isLanternOn = getStoredLanternOn();
  const applyTheme = () => {
    const theme = isLanternOn ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, String(isLanternOn));
    } catch {
      // ignore
    }
  };
  applyTheme();

  renderBackgroundRadar();

  // Header Injection
  const headerMount = document.getElementById('site-header-mount');
  if (headerMount) {
    headerMount.outerHTML = `
      <header class="nos-header" id="site-header">
        <div class="nos-container nos-header-inner">
          <a href="${homeHref}" data-main-logo="true" class="nos-brand-link" aria-label="Global Education Expert Home">
            <span class="nos-logo-emblem">${getEmblemSvg()}</span>
            <span class="nos-logo-wordmark">Global Education Expert</span>
          </a>

          <nav aria-label="Primary Navigation" class="nos-desktop-nav">
            ${links
              .map(
                (l) => `
                <a href="${l.href}" class="nos-nav-link ${l.id === pageId ? 'is-active' : ''}" ${
                  l.id === pageId ? 'aria-current="page"' : ''
                }>
                  ${l.id === pageId ? '<span class="nos-red-dot" aria-hidden="true"></span>' : ''}
                  <span>${escapeHtml(l.label)}</span>
                </a>`
              )
              .join('')}
          </nav>

          <div class="nos-header-actions">
            <a href="${contactHref}" class="nos-btn nos-btn-sm nos-btn-red nos-nav-cta">Book Session</a>
            <button type="button" id="nos-mobile-toggle" class="nos-mobile-btn" aria-label="Open navigation menu" aria-expanded="false">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
          </div>

          <div id="lantern-top-anchor" class="nos-lantern-anchor" aria-hidden="true" title="Lantern Rope Anchor">
            <span id="lantern-anchor-pin" class="nos-lantern-anchor-pin"></span>
          </div>
        </div>

        <div id="nos-mobile-drawer" class="nos-mobile-drawer" hidden>
          <nav aria-label="Mobile Navigation" class="nos-mobile-nav-list">
            ${links
              .map(
                (l) => `
                <a href="${l.href}" class="nos-mobile-link ${l.id === pageId ? 'is-active' : ''}">
                  <span>${escapeHtml(l.label)}</span>
                  ${l.id === pageId ? '<span style="display:inline-flex;align-items:center;gap:6px;"><span class="nos-red-dot"></span>ACTIVE</span>' : ''}
                </a>`
              )
              .join('')}
            <a href="${contactHref}" class="nos-btn nos-btn-red" style="margin-top:0.4rem;width:100%">Book Free Consultation</a>
          </nav>
        </div>
      </header>
      <div id="nos-scroll-progress" class="nos-scroll-progress" aria-hidden="true">
        <div id="nos-scroll-fill" class="nos-scroll-fill"></div>
      </div>
    `;
  }

  // Mobile Menu Logic
  const mobileBtn = document.getElementById('nos-mobile-toggle');
  const mobileDrawer = document.getElementById('nos-mobile-drawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const open = mobileDrawer.hasAttribute('hidden');
      if (open) {
        mobileDrawer.removeAttribute('hidden');
        mobileBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileDrawer.setAttribute('hidden', '');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Scroll Progress Bar
  const progressWrap = document.getElementById('nos-scroll-progress');
  const progressFill = document.getElementById('nos-scroll-fill');
  if (progressWrap && progressFill) {
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progressWrap.classList.toggle('is-visible', ratio > 0.01);
      progressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
  }

  // Footer Injection
  const footerMount = document.getElementById('site-footer-mount');
  if (footerMount) {
    const year = Math.max(2027, new Date().getFullYear());
    footerMount.outerHTML = `
      <footer class="nos-footer">
        <div class="nos-container nos-pad">
          <div class="nos-footer-grid">
            <div>
              <div class="nos-logo-emblem nos-logo-emblem--footer">${getEmblemSvg()}</div>
              <p class="font-ndot" style="margin-top:1rem;font-size:1.1rem;color:var(--nos-text)">Global Education Expert</p>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:var(--nos-text-muted)">
                Study abroad consultancy helping international students secure university admissions, merit scholarships, and student visas worldwide.
              </p>
              <div style="margin-top:1rem;display:flex;flex-wrap:wrap;gap:1rem;font-family:var(--font-mono);font-size:0.75rem;text-transform:uppercase;color:var(--nos-text)">
                <a href="https://www.facebook.com/GlobalEduExp" target="_blank" rel="noopener noreferrer">Facebook</a>
                <a href="https://www.youtube.com/@GlobalEduExp" target="_blank" rel="noopener noreferrer">YouTube</a>
                <a href="https://www.instagram.com/globaleduexp/" target="_blank" rel="noopener noreferrer">Instagram</a>
              </div>
            </div>

            <div>
              <h3 class="font-mono" style="font-size:0.75rem;font-weight:600;text-transform:uppercase;color:var(--nos-text)">[ Quick Links ]</h3>
              <ul class="nos-footer-links">
                ${links.map((l) => `<li><a href="${l.href}">${escapeHtml(l.label)}</a></li>`).join('')}
              </ul>
            </div>

            <div>
              <h3 class="font-mono" style="font-size:0.75rem;font-weight:600;text-transform:uppercase;color:var(--nos-text)">[ Chittagong &amp; Dhaka ]</h3>
              <div style="margin-top:1rem;font-size:0.875rem;display:flex;flex-direction:column;gap:0.25rem">
                <p>House 11, Road 1</p>
                <p>Nasirabad Housing Society</p>
                <p>Chattogram</p>
                <p class="font-mono" style="margin-top:0.5rem;font-size:0.75rem;color:var(--nos-text-muted)">Chittagong &amp; Dhaka Line:</p>
                <p><a href="tel:+8801717149453" class="font-mono" style="font-size:0.78rem;font-weight:600;color:var(--nos-text)">+880 1717149453</a></p>
                <p><a href="mailto:info.globaleduexp@gmail.com" class="font-mono" style="font-size:0.75rem">info.globaleduexp@gmail.com</a></p>
              </div>
            </div>

            <div>
              <h3 class="font-mono" style="font-size:0.75rem;font-weight:600;text-transform:uppercase;color:var(--nos-text)">[ Khulna Office &amp; Hours ]</h3>
              <div style="margin-top:1rem;font-size:0.875rem;display:flex;flex-direction:column;gap:0.25rem">
                <p>6th Floor, United Tower</p>
                <p>KDA Avenue (Shib Bari Mor)</p>
                <p>Khulna 9100, Bangladesh</p>
                <p style="margin-top:0.5rem"><a href="tel:+8801686395927" class="font-mono" style="font-size:0.78rem;font-weight:600;color:var(--nos-text)">+880 1686395927</a></p>
                <p style="margin-top:0.5rem;font-size:0.75rem;color:var(--nos-text-muted)">Office: Sat–Thu, 10:00 AM – 6:30 PM</p>
                <p style="font-size:0.75rem;color:var(--nos-text-muted)">Online: Sun–Sat, 10:00 AM – 6:30 PM</p>
                <div style="margin-top:0.75rem;display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center">
                  <a href="${contactHref}" class="font-mono" style="font-size:0.75rem;font-weight:600;color:var(--nos-accent);text-transform:uppercase">Book Consultation</a>
                  <button type="button" id="footer-lantern-btn" class="nos-btn nos-btn-sm nos-btn-secondary" style="min-height:28px;padding:0.2rem 0.7rem;font-size:11px">
                    Lantern: ${isLanternOn ? 'ON (Dark)' : 'OFF (Light)'}
                  </button>
                </div>
                <p style="margin-top:0.4rem">
                  <a href="${adminHref}" class="font-mono" style="font-size:0.75rem;color:var(--nos-text-muted);text-decoration:underline">Consultant Admin Portal</a>
                </p>
              </div>
            </div>
          </div>

          <div class="nos-footer-bottom">
            <p>&copy; ${year} GLOBAL EDUCATION EXPERT // NOTHING OS EDITION</p>
            <p>Transparent university admissions &amp; student visa guidance.</p>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/8801717149453?text=Hello%20Global%20Education%20Expert%2C%20I%20would%20like%20to%20inquire%20about%20study%20abroad%20admissions."
        target="_blank"
        rel="noopener noreferrer"
        class="nos-whatsapp-fab"
        aria-label="Chat with Global Education Expert on WhatsApp"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D71921" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <span class="nos-whatsapp-label">WhatsApp Advisor</span>
      </a>
    `;
  }

  // Mount Moveable Rope-Tied Vintage Lantern
  mountVintageLantern(
    () => isLanternOn,
    (next) => {
      isLanternOn = next;
      applyTheme();
      const footerBtn = document.getElementById('footer-lantern-btn');
      if (footerBtn) {
        footerBtn.textContent = `Lantern: ${isLanternOn ? 'ON (Dark)' : 'OFF (Light)'}`;
      }
      const pin = document.getElementById('lantern-anchor-pin');
      if (pin) {
        pin.style.background = isLanternOn ? 'var(--nos-lantern-warm)' : '#6E6E6A';
      }
    }
  );
}

function mountVintageLantern(getLanternOn, setLanternOn) {
  const root = document.createElement('div');
  root.className = 'nos-lantern-root';
  root.setAttribute('data-lantern-root', 'true');
  root.innerHTML = `
    <div id="nos-lantern-cone" class="nos-lantern-cone" aria-hidden="true"></div>
    <svg id="nos-lantern-rope-svg" class="nos-lantern-rope-svg" aria-hidden="true">
      <path id="nos-rope-shadow" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="4.5" stroke-linecap="round" />
      <path id="nos-rope-core" fill="none" stroke="#857054" stroke-width="2.6" stroke-linecap="round" />
      <path id="nos-rope-dash" fill="none" stroke="rgba(255,224,170,0.35)" stroke-width="1.2" stroke-dasharray="3 4" stroke-linecap="round" />
      <circle id="nos-rope-knot" r="3.2" fill="#B89058" stroke="#1F1A14" stroke-width="1" />
    </svg>
    <div
      id="nos-vintage-lantern"
      class="nos-lantern-handle"
      role="switch"
      tabindex="0"
      aria-checked="true"
      aria-label="Moveable vintage lantern: drag near pictures, info, or main logo; click to toggle Dark and Light mode."
    >
      <div id="nos-lantern-halo" class="nos-lantern-halo" aria-hidden="true"></div>
      <div id="nos-lantern-svg-wrap"></div>
      <div class="nos-lantern-readout">
        <span id="nos-lantern-dot" class="nos-lantern-readout-dot"></span>
        <span id="nos-lantern-label">ON · DARK</span>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  const lanternEl = document.getElementById('nos-vintage-lantern');
  const coneEl = document.getElementById('nos-lantern-cone');
  const haloEl = document.getElementById('nos-lantern-halo');
  const svgWrap = document.getElementById('nos-lantern-svg-wrap');
  const dotEl = document.getElementById('nos-lantern-dot');
  const labelEl = document.getElementById('nos-lantern-label');
  const ropeShadow = document.getElementById('nos-rope-shadow');
  const ropeCore = document.getElementById('nos-rope-core');
  const ropeDash = document.getElementById('nos-rope-dash');
  const ropeKnot = document.getElementById('nos-rope-knot');

  let pos = getStoredLanternPos();
  let tilt = 0;
  let nearPic = false;
  let touchLogo = false;

  const drawLanternSvg = (on) => {
    svgWrap.innerHTML = `
      <svg width="66" height="96" viewBox="0 0 66 96" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 10px 18px rgba(0,0,0,0.45))">
        <defs>
          <linearGradient id="lMetal" x1="12" y1="8" x2="54" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${on ? '#6A5B47' : '#3C3C3A'}" />
            <stop offset="50%" stop-color="${on ? '#3C3227' : '#242423'}" />
            <stop offset="100%" stop-color="${on ? '#221C16' : '#141414'}" />
          </linearGradient>
          <linearGradient id="lBrass" x1="18" y1="14" x2="48" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#E6B972" />
            <stop offset="55%" stop-color="#B8833D" />
            <stop offset="100%" stop-color="#7C5321" />
          </linearGradient>
          <radialGradient id="lGlassLit" cx="50%" cy="54%" r="55%">
            <stop offset="0%" stop-color="#FFFBEB" />
            <stop offset="35%" stop-color="#FDE68A" stop-opacity="0.92" />
            <stop offset="72%" stop-color="#F59E0B" stop-opacity="0.52" />
            <stop offset="100%" stop-color="#78350F" stop-opacity="0.18" />
          </radialGradient>
          <radialGradient id="lGlassOff" cx="45%" cy="45%" r="60%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.55)" />
            <stop offset="70%" stop-color="rgba(200,205,210,0.32)" />
            <stop offset="100%" stop-color="rgba(120,125,130,0.45)" />
          </radialGradient>
        </defs>
        <path d="M27 9 C27 4, 39 4, 39 9" stroke="url(#lBrass)" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="33" cy="11" r="2.6" fill="url(#lBrass)" />
        <path d="M24 21 C14 26, 13 36, 15 48" stroke="url(#lBrass)" stroke-width="1.6" stroke-linecap="round" />
        <path d="M42 21 C52 26, 53 36, 51 48" stroke="url(#lBrass)" stroke-width="1.6" stroke-linecap="round" />
        <path d="M23 19 C23 14, 43 14, 43 19 L46 25 H20 L23 19 Z" fill="url(#lMetal)" stroke="url(#lBrass)" stroke-width="1.2" />
        <circle cx="28" cy="21" r="1" fill="${on ? '#FBBF24' : '#737373'}" />
        <circle cx="33" cy="21" r="1" fill="${on ? '#FBBF24' : '#737373'}" />
        <circle cx="38" cy="21" r="1" fill="${on ? '#FBBF24' : '#737373'}" />
        <rect x="19" y="25" width="28" height="5" rx="2" fill="url(#lBrass)" />
        <path d="M22 30 C14 39, 14 58, 22 68 H44 C52 58, 52 39, 44 30 Z" fill="${on ? 'url(#lGlassLit)' : 'url(#lGlassOff)'}" stroke="${on ? 'rgba(253,224,130,0.85)' : 'rgba(90,90,90,0.55)'}" stroke-width="1.3" />
        <path d="M22 35 C18 42, 18 54, 22 62" stroke="rgba(255,255,255,0.45)" stroke-width="1.6" stroke-linecap="round" />
        <line x1="33" y1="30" x2="33" y2="68" stroke="url(#lMetal)" stroke-width="1.1" opacity="0.55" />
        <path d="M17 48 H49" stroke="url(#lBrass)" stroke-width="1.1" opacity="0.7" />
        <rect x="28" y="61" width="10" height="6" rx="1.2" fill="url(#lBrass)" />
        ${
          on
            ? '<g class="animate-lantern-flame"><path d="M33 41 C37 47, 38 55, 33 60 C28 55, 29 47, 33 41 Z" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.2" /><ellipse cx="33" cy="53" rx="2.4" ry="4.5" fill="#FFFFFF" /></g>'
            : '<path d="M33 56 V61" stroke="#262626" stroke-width="2" stroke-linecap="round" />'
        }
        <rect x="17" y="68" width="32" height="6" rx="2" fill="url(#lMetal)" stroke="url(#lBrass)" stroke-width="1.1" />
        <path d="M15 74 H51 L48 84 H18 L15 74 Z" fill="url(#lMetal)" stroke="url(#lBrass)" stroke-width="1.2" />
        <circle cx="49" cy="79" r="2.8" fill="${on ? '#D71921' : '#525252'}" stroke="#E6B972" stroke-width="1" />
        <rect x="19" y="84" width="28" height="4" rx="1.5" fill="url(#lBrass)" />
      </svg>
    `;
  };

  const updateVisuals = () => {
    const on = getLanternOn();
    lanternEl.style.left = `${pos.x}px`;
    lanternEl.style.top = `${pos.y}px`;
    lanternEl.style.transform = `translate(-50%, -50%) rotate(${tilt.toFixed(1)}deg)`;
    lanternEl.setAttribute('aria-checked', String(on));

    const anchorEl = document.getElementById('lantern-top-anchor');
    const aRect = anchorEl ? anchorEl.getBoundingClientRect() : null;
    const ax = aRect ? aRect.left + aRect.width / 2 : Math.max(80, window.innerWidth - 110);
    const ay = aRect ? aRect.bottom : 64;
    const ex = pos.x;
    const ey = pos.y - 44;
    const dx = ex - ax;
    const dy = ey - ay;
    const dist = Math.hypot(dx, dy);
    const slack = Math.max(12, Math.min(54, 48 - dist * 0.04));
    const cx = ax + dx * 0.5 - Math.max(-28, Math.min(28, dx * 0.08));
    const cy = ay + dy * 0.5 + slack;
    const dPath = `M ${ax.toFixed(1)} ${ay.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
    ropeShadow.setAttribute('d', dPath);
    ropeCore.setAttribute('d', dPath);
    ropeCore.setAttribute('stroke', on ? '#A8865A' : '#75624B');
    ropeDash.setAttribute('d', dPath);
    ropeKnot.setAttribute('cx', ex.toFixed(1));
    ropeKnot.setAttribute('cy', ey.toFixed(1));

    const radius = Math.round(380 * (touchLogo ? 1.35 : nearPic ? 1.25 : 1));
    if (on) {
      coneEl.style.opacity = '1';
      coneEl.style.background = `radial-gradient(${radius}px circle at ${pos.x}px ${pos.y}px, rgba(255,194,92,${
        nearPic || touchLogo ? 0.28 : 0.19
      }), rgba(255,145,45,0.08) 42%, transparent 74%)`;
      haloEl.style.opacity = '1';
      const hSize = nearPic || touchLogo ? '148px' : '112px';
      haloEl.style.width = hSize;
      haloEl.style.height = hSize;
      haloEl.style.background = `radial-gradient(circle, rgba(255,198,96,${
        nearPic || touchLogo ? 0.62 : 0.42
      }) 0%, rgba(255,140,40,0.16) 52%, transparent 72%)`;
    } else {
      coneEl.style.opacity = '0';
      haloEl.style.opacity = '0';
    }

    dotEl.style.backgroundColor = on ? '#D71921' : '#82827C';
    dotEl.style.boxShadow = on ? '0 0 8px #D71921' : 'none';
    labelEl.textContent = touchLogo
      ? 'LOGO LIT'
      : nearPic
        ? 'PHOTO GLOW'
        : on
          ? 'ON · DARK'
          : 'OFF · LIGHT';
  };

  const rectDist = (r, px, py) => {
    const cx = Math.max(r.left, Math.min(px, r.right));
    const cy = Math.max(r.top, Math.min(py, r.bottom));
    return Math.hypot(px - cx, py - cy);
  };

  const scanProximity = () => {
    const on = getLanternOn();
    const lRect = lanternEl.getBoundingClientRect();
    const lx = lRect.left + lRect.width / 2;
    const ly = lRect.top + lRect.height * 0.52;

    const logoEl = document.querySelector('[data-main-logo="true"]');
    let isTouch = false;
    if (logoEl) {
      const lr = logoEl.getBoundingClientRect();
      isTouch = !(
        lRect.right + 18 < lr.left ||
        lRect.left - 18 > lr.right ||
        lRect.bottom + 18 < lr.top ||
        lRect.top - 18 > lr.bottom
      );
      if (isTouch && on) logoEl.setAttribute('data-lantern-logo-glow', 'true');
      else logoEl.removeAttribute('data-lantern-logo-glow');
    }
    touchLogo = isTouch && on;

    if (!on) {
      document.querySelectorAll('[data-lantern-near="true"]').forEach((e) => e.removeAttribute('data-lantern-near'));
      document.querySelectorAll('[data-lantern-lit="true"]').forEach((e) => e.removeAttribute('data-lantern-lit'));
      nearPic = false;
      updateVisuals();
      return;
    }

    let foundPic = false;
    document.querySelectorAll('[data-lantern-picture="true"], main img').forEach((el) => {
      if (el.closest('[data-lantern-root="true"]')) return;
      const r = el.getBoundingClientRect();
      if (r.width < 36 || r.height < 36 || r.bottom < 0 || r.top > window.innerHeight) {
        el.removeAttribute('data-lantern-near');
        return;
      }
      if (rectDist(r, lx, ly) <= 215) {
        foundPic = true;
        el.setAttribute('data-lantern-near', 'true');
      } else {
        el.removeAttribute('data-lantern-near');
      }
    });
    nearPic = foundPic;

    document.querySelectorAll('[data-lantern-info="true"]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0 || r.bottom < 0 || r.top > window.innerHeight) {
        el.removeAttribute('data-lantern-lit');
        return;
      }
      if (rectDist(r, lx, ly) <= 265) el.setAttribute('data-lantern-lit', 'true');
      else el.removeAttribute('data-lantern-lit');
    });

    updateVisuals();
  };

  drawLanternSvg(getLanternOn());
  scanProximity();

  let rafScan = 0;
  const scheduleScan = () => {
    if (!rafScan) {
      rafScan = window.requestAnimationFrame(() => {
        rafScan = 0;
        scanProximity();
      });
    }
  };

  window.addEventListener('scroll', scheduleScan, { passive: true });
  window.addEventListener('resize', () => {
    pos = {
      x: Math.max(40, Math.min(window.innerWidth - 40, pos.x)),
      y: Math.max(92, Math.min(window.innerHeight - 66, pos.y)),
    };
    scheduleScan();
  });

  const footerBtn = document.getElementById('footer-lantern-btn');
  if (footerBtn) {
    footerBtn.addEventListener('click', () => {
      const next = !getLanternOn();
      setLanternOn(next);
      drawLanternSvg(next);
      scheduleScan();
    });
  }

  let drag = { active: false, sx: 0, sy: 0, px: 0, py: 0, lx: 0, dist: 0 };

  lanternEl.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    lanternEl.setPointerCapture(e.pointerId);
    lanternEl.classList.add('is-dragging');
    drag = {
      active: true,
      sx: e.clientX,
      sy: e.clientY,
      px: pos.x,
      py: pos.y,
      lx: e.clientX,
      dist: 0,
    };
  });

  lanternEl.addEventListener('pointermove', (e) => {
    if (!drag.active) return;
    const dx = e.clientX - drag.sx;
    const dy = e.clientY - drag.sy;
    drag.dist = Math.hypot(dx, dy);
    const stepX = e.clientX - drag.lx;
    drag.lx = e.clientX;
    tilt = Math.max(-22, Math.min(22, -stepX * 1.4));
    pos = {
      x: Math.max(38, Math.min(window.innerWidth - 38, drag.px + dx)),
      y: Math.max(92, Math.min(window.innerHeight - 66, drag.py + dy)),
    };
    scheduleScan();
  });

  const endDrag = (e) => {
    if (!drag.active) return;
    const moved = drag.dist;
    drag.active = false;
    tilt = 0;
    lanternEl.classList.remove('is-dragging');
    if (lanternEl.hasPointerCapture(e.pointerId)) {
      lanternEl.releasePointerCapture(e.pointerId);
    }
    try {
      window.localStorage.setItem(POS_STORAGE_KEY, JSON.stringify(pos));
    } catch {
      // ignore
    }
    if (moved < 6) {
      const next = !getLanternOn();
      setLanternOn(next);
      drawLanternSvg(next);
    }
    scheduleScan();
  };

  lanternEl.addEventListener('pointerup', endDrag);
  lanternEl.addEventListener('pointercancel', endDrag);
  lanternEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const next = !getLanternOn();
      setLanternOn(next);
      drawLanternSvg(next);
      scheduleScan();
    }
  });
}

export function initEnhancements() {
  // Spotlight pointer tracking
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${(e.clientX - r.left).toFixed(1)}px`);
      card.style.setProperty('--spot-y', `${(e.clientY - r.top).toFixed(1)}px`);
    });
  });

  // Scroll Reveal observer
  const reveals = document.querySelectorAll('.reveal');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible');
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
    reveals.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.94) el.classList.add('is-visible');
      else obs.observe(el);
    });
  }

  // Animated Counters
  document.querySelectorAll('.counter[data-value]').forEach((el) => {
    const raw = el.dataset.value || '';
    const m = raw.match(/^([^\d.-]*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (!m) return;
    const [, prefix, numPart, suffix] = m;
    const target = Number.parseFloat(numPart.replace(/,/g, ''));
    const hasComma = numPart.includes(',');
    const dec = numPart.includes('.') ? numPart.split('.')[1].length : 0;

    if (reduced || !Number.isFinite(target)) {
      el.textContent = raw;
      return;
    }

    const animate = () => {
      let start = null;
      const step = (ts) => {
        if (!start) start = ts;
        const p = Math.min(1, (ts - start) / 1400);
        const eased = 1 - Math.pow(1 - p, 3);
        const cur = target * eased;
        const fixed = dec > 0 ? cur.toFixed(dec) : Math.round(cur).toString();
        const fmt = hasComma ? fixed.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : fixed;
        el.textContent = `${prefix}${fmt}${suffix}`;
        if (p < 1) window.requestAnimationFrame(step);
        else el.textContent = raw;
      };
      window.requestAnimationFrame(step);
    };

    const r = el.getBoundingClientRect();
    if (el.dataset.immediate === 'true' || r.top < window.innerHeight * 0.95) {
      animate();
    } else {
      const cObs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            animate();
            cObs.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      cObs.observe(el);
    }
  });
}