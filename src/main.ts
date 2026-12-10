import './styles/main.css';
import { profile } from './data/profile';
import { initEngine } from './wasm/engine';
import { setupMotion } from './utils/motion';
import { renderAtsCv } from './components/AtsCvPrint';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('Root #app element not found');
}

app.innerHTML = `
  <div class="scroll-progress" aria-hidden="true">
    <div id="scroll-progress-bar" class="scroll-progress-bar"></div>
  </div>

  <header class="site-header">
    <div class="container header-inner">
      <nav class="nav-links" aria-label="Primary Navigation">
        <a href="#about">About</a>
        <a href="#competencies">Competencies</a>
        <a href="#experience">Experience</a>
        <a href="#credentials">Credentials</a>
      </nav>
    </div>
  </header>

  <main id="top">
    <section class="hero">
      <div class="container">
        <div class="hero-layout" data-reveal>
          <div class="hero-content">
            <div class="status-pill">
              <span class="status-dot" aria-hidden="true"></span>
              <span>${profile.location} · ${profile.status}</span>
            </div>

            <h1 class="hero-name">${profile.name}</h1>

            <div class="credential-badges" aria-label="Professional Credentials">
              ${profile.credentials
                .map((cred) => `<span class="credential-badge">${cred}</span>`)
                .join('')}
            </div>

            <p class="hero-headline">${profile.headline}</p>
            <div class="print-contact-line" aria-hidden="true">
              <span>${profile.contact.email}</span>
              <span>linkedin.com/in/wildan-musyafa-hadzami-857b2b384</span>
              <span>${profile.location}</span>
            </div>
          </div>

          <img
            class="hero-avatar"
            src="${profile.avatar}"
            alt="${profile.name}"
            width="140"
            height="140"
          />
        </div>
      </div>
    </section>

    <section id="about" class="section">
      <div class="container">
        <div class="section-header" data-reveal>
          <h2 class="section-title">About &amp; Academic Dossier</h2>
          <span class="section-kicker">01 / Profile</span>
        </div>

        <div class="about-grid">
          <div class="bio-prose" data-reveal style="--reveal-delay: 80ms">
            ${profile.bio.map((paragraph) => `<p>${paragraph}</p>`).join('')}
          </div>

          <aside class="dossier-card" aria-label="Academic Summary" data-reveal style="--reveal-delay: 160ms">
            <h3 class="dossier-card-title">Academic &amp; Practice</h3>
            <div class="dossier-list">
              ${profile.academic
                .map(
                  (item) => `
                <div>
                  <div class="dossier-item-label">${item.label}</div>
                  <div class="dossier-item-value">${item.value}</div>
                  <div class="dossier-item-detail">${item.detail}</div>
                </div>
              `
                )
                .join('')}
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section id="competencies" class="section">
      <div class="container">
        <div class="section-header" data-reveal>
          <h2 class="section-title">Core Competencies</h2>
          <span class="section-kicker">02 / Capabilities</span>
        </div>

        <div class="competency-grid">
          ${profile.competencies
            .map(
              (pillar, index) => `
            <div class="competency-card" data-reveal style="--reveal-delay: ${60 + index * 110}ms">
              <h3 class="competency-title">${pillar.title}</h3>
              <div class="competency-tags">
                ${pillar.items
                  .map((skill) => `<span class="competency-tag">${skill}</span>`)
                  .join('')}
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <section id="experience" class="section">
      <div class="container">
        <div class="section-header" data-reveal>
          <h2 class="section-title">Experience</h2>
          <span class="section-kicker">03 / Ledger</span>
        </div>

        <div class="timeline">
          ${profile.experiences
            .map(
              (exp, index) => `
            <article class="timeline-item" data-reveal style="--reveal-delay: ${40 + index * 100}ms">
              <span class="timeline-dot ${exp.ongoing ? 'is-ongoing' : ''}" aria-hidden="true"></span>
              <div class="timeline-card">
                <div class="timeline-card-header">
                  <div class="company-logo-box">
                    <img
                      src="${exp.logo}"
                      alt="${exp.logoAlt}"
                      class="company-logo"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <div class="exp-meta-row">
                      <span class="exp-period">${exp.period}</span>
                      ${exp.ongoing ? `<span class="exp-ongoing">Ongoing</span>` : ''}
                    </div>
                    <h3 class="exp-company">${exp.company}</h3>
                    <div class="exp-role">${exp.role}</div>
                  </div>
                </div>
                <p class="exp-summary">${exp.summary}</p>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <section id="credentials" class="section">
      <div class="container">
        <div class="section-header" data-reveal>
          <h2 class="section-title">Credentials &amp; Publications</h2>
          <span class="section-kicker">04 / Accreditations</span>
        </div>

        <div class="credentials-grid">
          ${profile.certifications
            .map(
              (cert, index) => `
            <button
              type="button"
              class="cert-card cert-card-btn"
              data-cert-index="${index}"
              data-reveal
              style="--reveal-delay: ${60 + index * 110}ms"
            >
              <div>
                <div class="cert-code">${cert.code}</div>
                <div class="cert-name">${cert.name}</div>
                <div class="cert-level">${cert.level}</div>
                <div class="cert-issuer">${cert.issuer} · ${cert.issued}</div>
                <span class="cert-view-hint no-print">View Certificate ↗</span>
              </div>
              <span class="cert-status">${cert.status}</span>
            </button>
          `
            )
            .join('')}
        </div>

        ${
          profile.publications.length > 0
            ? `<div class="publications-note" data-reveal>Publications loaded: ${profile.publications.length}</div>`
            : ''
        }
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-meta">
        © ${new Date().getFullYear()} ${profile.name} · ${profile.location}
      </div>
    </div>
  </footer>

  <aside class="floating-pill no-print" aria-label="Contact and CV actions">
    <a
      href="mailto:${profile.contact.email}"
      class="pill-action"
      aria-label="Email via Gmail"
      title="Email: ${profile.contact.email}"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    </a>
    <a
      href="${profile.contact.linkedin}"
      target="_blank"
      rel="noopener noreferrer"
      class="pill-action"
      aria-label="LinkedIn"
      title="LinkedIn"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    </a>
    <a
      href="${profile.contact.instagram}"
      target="_blank"
      rel="noopener noreferrer"
      class="pill-action"
      aria-label="Instagram"
      title="Instagram"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    </a>
    <span class="pill-divider" aria-hidden="true"></span>
    <button
      type="button"
      id="download-cv-btn"
      class="pill-action"
      aria-label="Download CV"
      title="Download / Save CV"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    </button>
  </aside>

  <div
    id="cert-modal"
    class="cert-modal no-print"
    role="dialog"
    aria-modal="true"
    aria-labelledby="cert-modal-title"
    hidden
  >
    <div class="cert-modal-dialog">
      <div class="cert-modal-header">
        <div>
          <span id="cert-modal-code" class="cert-code"></span>
          <h3 id="cert-modal-title" class="cert-modal-title"></h3>
          <div id="cert-modal-meta" class="cert-modal-meta"></div>
        </div>
        <button
          type="button"
          id="cert-modal-close"
          class="cert-modal-close"
          aria-label="Close certificate preview"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
      <div class="cert-modal-body">
        <img id="cert-modal-img" src="" alt="" class="cert-modal-img" />
      </div>
    </div>
  </div>

  ${renderAtsCv(profile)}
`;

function revealAllForPrint(): void {
  document
    .querySelectorAll<HTMLElement>('[data-reveal]')
    .forEach((el) => el.classList.add('is-visible'));
}

window.addEventListener('beforeprint', revealAllForPrint);

document.querySelector('#download-cv-btn')?.addEventListener('click', () => {
  revealAllForPrint();
  window.print();
});

const certModal = document.querySelector<HTMLElement>('#cert-modal');
const certModalCode = document.querySelector<HTMLElement>('#cert-modal-code');
const certModalTitle = document.querySelector<HTMLElement>('#cert-modal-title');
const certModalMeta = document.querySelector<HTMLElement>('#cert-modal-meta');
const certModalImg = document.querySelector<HTMLImageElement>('#cert-modal-img');
const certModalClose = document.querySelector<HTMLButtonElement>('#cert-modal-close');
let lastFocusedCertBtn: HTMLButtonElement | null = null;

function openCertModal(index: number, trigger: HTMLButtonElement): void {
  const cert = profile.certifications[index];
  if (!cert || !certModal || !certModalCode || !certModalTitle || !certModalMeta || !certModalImg) {
    return;
  }
  lastFocusedCertBtn = trigger;
  certModalCode.textContent = `${cert.code} · ${cert.level}`;
  certModalTitle.textContent = cert.name;
  certModalMeta.textContent = `No. ${cert.certificateNo} · Valid ${cert.issued} – ${cert.validUntil}`;
  certModalImg.src = cert.image;
  certModalImg.alt = `${cert.name} (${cert.code}) certificate`;
  certModal.hidden = false;
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => {
    certModal.classList.add('is-open');
  });
  certModalClose?.focus();
}

function closeCertModal(): void {
  if (!certModal || certModal.hidden) return;
  certModal.classList.remove('is-open');
  certModal.hidden = true;
  document.body.style.overflow = '';
  lastFocusedCertBtn?.focus();
  lastFocusedCertBtn = null;
}

document.querySelectorAll<HTMLButtonElement>('.cert-card-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.certIndex);
    if (!Number.isNaN(idx)) {
      openCertModal(idx, btn);
    }
  });
});

certModalClose?.addEventListener('click', closeCertModal);

certModal?.addEventListener('click', (event) => {
  if (event.target === certModal) {
    closeCertModal();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeCertModal();
  }
});

initEngine().then((engine) => {
  const cleanup = setupMotion(engine);
  window.addEventListener('pagehide', cleanup, { once: true });
});
