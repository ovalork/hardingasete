// Mobilmeny
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Lukk' : 'Meny';
  });
}

// Førespurnadsskjema: opnar e-postprogrammet med ferdig utfylt e-post.
// (Ei mellombels løysing – kan bytast til ei skjemateneste seinare.)
const form = document.querySelector('#forespurnad-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const lines = [
      ['Namn', d.get('namn')],
      ['Firma / organisasjon', d.get('firma')],
      ['E-post', d.get('epost')],
      ['Telefon', d.get('telefon')],
      ['Type arrangement', d.get('type')],
      ['Ønskt dato', d.get('dato')],
      ['Tal på deltakarar', d.get('deltakarar')],
      ['Overnatting', d.get('overnatting')],
      ['', ''],
      ['Melding', ''],
      [null, d.get('melding')],
    ];
    const body = lines
      .map(([k, v]) => (k === null ? v : k ? `${k}: ${v || '-'}` : ''))
      .join('\n');
    const subject = `Førespurnad: ${d.get('type')} – ${d.get('firma') || d.get('namn')}`;
    window.location.href =
      `mailto:post@hardingasete.no?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
