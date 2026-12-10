import type { profile } from '../data/profile';

function formatDisplayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '');
}

export function renderAtsCv(data: typeof profile): string {
  const credentialsSuffix =
    data.credentials.length > 0 ? `, ${data.credentials.join(', ')}` : '';

  const experienceHtml = data.experiences
    .map((exp) => {
      const bullets =
        exp.highlights && exp.highlights.length > 0
          ? exp.highlights
          : [exp.summary];

      return `
        <div class="ats-entry">
          <div class="ats-entry-top">
            <span>${exp.company}</span>
            <span>${exp.period}</span>
          </div>
          <div class="ats-entry-sub">
            <span>${exp.role}</span>
          </div>
          <ul class="ats-bullets">
            ${bullets.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      `;
    })
    .join('');

  const academicHtml = data.academic
    .map(
      (item) => `
      <div class="ats-entry">
        <div class="ats-entry-top">
          <span>${item.value}</span>
          <span>${item.label}</span>
        </div>
        <div class="ats-entry-sub">
          <span>${item.detail}</span>
        </div>
      </div>
    `
    )
    .join('');

  const publicationsHtml =
    data.publications.length > 0
      ? `
      <section class="ats-section">
        <h2 class="ats-section-title">PUBLICATIONS</h2>
        <ul class="ats-bullets">
          ${data.publications
            .map(
              (pub) =>
                `<li><strong>${pub.title}</strong> (${pub.year}). <em>${pub.venue}</em>${pub.url ? ` — ${formatDisplayUrl(pub.url)}` : ''}.</li>`
            )
            .join('')}
        </ul>
      </section>
    `
      : '';

  const competenciesHtml = data.competencies
    .map(
      (pillar) =>
        `<li><strong>${pillar.title}:</strong> ${pillar.items.join(', ')}.</li>`
    )
    .join('');

  const certificationsSummary = data.certifications
    .map(
      (cert) =>
        `${cert.name} (${cert.code} — ${cert.level}, ${cert.issuer.split('—')[0].trim()}, Valid ${cert.issued}–${cert.validUntil})`
    )
    .join('; ');

  return `
    <article class="ats-cv" aria-hidden="true">
      <header class="ats-header">
        <h1 class="ats-name">${data.name.toUpperCase()}${credentialsSuffix}</h1>
        <div class="ats-contact">
          <span>${data.location}</span>
          <span>|</span>
          <a href="mailto:${data.contact.email}">${data.contact.email}</a>
          <span>|</span>
          <a href="${data.contact.linkedin}">${formatDisplayUrl(data.contact.linkedin)}</a>
          <span>|</span>
          <a href="${data.contact.website}">${formatDisplayUrl(data.contact.website)}</a>
        </div>
      </header>

      <section class="ats-section">
        <h2 class="ats-section-title">EXPERIENCE</h2>
        ${experienceHtml}
      </section>

      <section class="ats-section">
        <h2 class="ats-section-title">EDUCATION &amp; ORGANIZATION</h2>
        ${academicHtml}
      </section>

      ${publicationsHtml}

      <section class="ats-section">
        <h2 class="ats-section-title">SKILLS &amp; CERTIFICATIONS</h2>
        <ul class="ats-bullets">
          ${competenciesHtml}
          <li><strong>Certifications:</strong> ${certificationsSummary}.</li>
        </ul>
      </section>
    </article>
  `;
}
