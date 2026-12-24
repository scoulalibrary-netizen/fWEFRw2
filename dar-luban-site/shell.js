export const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

const pages = [
  { id: 'home', label: 'Home', url: './index.html' },
  { id: 'story', label: 'Our Story', url: './story.html', detail: 'The Omani traditions that inspire Dar Luban.' },
  { id: 'products', label: 'Our Products', url: './products.html', detail: 'Discover our four signature Luban varieties.' },
  { id: 'contact', label: 'Contact Us', url: './contact.html', detail: 'Ask about the collection or place an order.' },
];

const symbols = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  external: '<path d="M6 18 18 6M7 6h11v11"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01" stroke-width="2.5"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  chat: '<path d="M20 11.5a8 8 0 0 1-8 8H4l1.3-3.5A8 8 0 1 1 20 11.5Z"/><path d="M8.5 11.5h.01m3.5 0h.01m3.5 0h.01" stroke-width="2"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  flip: '<path d="M20 10a8 8 0 0 0-14-4L3 9m0-5v5h5m-4 5a8 8 0 0 0 14 4l3-3m0 5v-5h-5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m4 17 5-4 3 3 4-5 4 6"/>',
};

const igUrl = 'https://www.instagram.com/yallah_njerbo?hvrq=OGRjdTF5d2hvemZ4';
const igAttrs = `href="${igUrl}" target="_blank" rel="noopener noreferrer"`;
const brand = '<a class="brand" href="./index.html" aria-label="Dar Luban, home"><img src="./assets/emblem.svg" alt="" width="42" height="42" onerror="this.hidden=true"><span><strong>DAR LUBAN</strong><small>THE ESSENCE OF OMAN</small></span></a>';
const current = document.body.dataset.page;
const navigation = pages.map(({ id, url, label }) => `<a href="${url}"${id === current ? ' aria-current="page"' : ''}>${label}</a>`).join('');

document.body.insertAdjacentHTML('afterbegin', `<svg class="sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${Object.entries(symbols).map(([id, markup]) => `<symbol id="${id}" viewBox="0 0 24 24">${markup}</symbol>`).join('')}</svg><a class="skip" href="#content">Skip to content</a>`);
document.querySelector('#site-header').innerHTML = `<div class="wrap header-inner">
  ${brand}<nav class="desktop-nav" aria-label="Main navigation">${navigation}</nav>
  <a class="header-social icon-button" data-instagram ${igAttrs} aria-label="Dar Luban on Instagram">${icon('instagram')}</a>
  <button id="menu-toggle" class="menu-toggle icon-button" type="button" aria-controls="mobile-menu" aria-expanded="false" aria-label="Open navigation menu">${icon('menu')}</button>
</div>`;
document.querySelector('#site-footer').innerHTML = `<div class="wrap">
  <div class="footer-top">${brand}<nav aria-label="Footer navigation">${navigation}</nav>
  <div class="footer-contact"><a data-instagram ${igAttrs}>${icon('instagram')} Instagram</a><a data-email data-email-text>Email</a></div></div>
  <div class="footer-bottom"><span>© ${new Date().getFullYear()} Dar Luban. All rights reserved.</span><span>ROOTED IN OMAN</span></div>
</div>`;
document.body.insertAdjacentHTML('beforeend', `
  <dialog id="mobile-menu" class="mobile-menu" aria-labelledby="menu-title">
    <div class="drawer-head"><p id="menu-title" class="eyebrow">DAR LUBAN</p><button class="icon-button dialog-close" type="button" aria-label="Close navigation menu" autofocus>${icon('close')}</button></div>
    <nav aria-label="Mobile navigation">${navigation}</nav>
    <a class="drawer-social" data-instagram ${igAttrs}>${icon('instagram')} Find us on Instagram ${icon('external')}</a>
  </dialog>
  <button id="widget-toggle" class="widget-toggle icon-button" type="button" aria-expanded="false" aria-controls="contact-panel" aria-label="Open quick contact">${icon('chat')}</button>
  <dialog id="contact-panel" class="widget" aria-labelledby="widget-title">
    <div class="widget-head"><div><p class="eyebrow">DAR LUBAN</p><h2 id="widget-title">How can we help you?</h2></div><button class="icon-button dialog-close" type="button" aria-label="Close quick contact" autofocus>${icon('close')}</button></div>
    <a data-instagram-dm ${igAttrs}>${icon('instagram')}<span><strong>Instagram</strong><small>Order or message us directly.</small></span>${icon('external')}</a>
    <a data-email>${icon('email')}<span><strong>Email</strong><small>Contact us for questions and inquiries.</small></span>${icon('arrow')}</a>
  </dialog>`);

const guide = document.querySelector('#home-guide');
if (guide) guide.innerHTML = pages.slice(1).map(({ url, label, detail }, i) => `<a class="guide-card" href="${url}"><span class="eyebrow">0${i + 1} / EXPLORE</span><h3>${label}</h3><p>${detail}</p>${icon('arrow')}</a>`).join('');

function wireDialog(id, triggerId) {
  const panel = document.getElementById(id);
  const trigger = document.getElementById(triggerId);
  trigger.addEventListener('click', () => {
    panel.showModal();
    trigger.setAttribute('aria-expanded', 'true');
  });
  panel.querySelector('.dialog-close').addEventListener('click', () => panel.close());
  panel.addEventListener('click', (event) => {
    if (event.target !== panel) return;
    const rect = panel.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) panel.close();
  });
  panel.addEventListener('close', () => {
    trigger.setAttribute('aria-expanded', 'false');
    trigger.focus();
  });
  return panel;
}

const drawer = wireDialog('mobile-menu', 'menu-toggle');
wireDialog('contact-panel', 'widget-toggle');
matchMedia('(min-width: 751px)').addEventListener('change', (event) => {
  if (event.matches && drawer.open) drawer.close();
});
