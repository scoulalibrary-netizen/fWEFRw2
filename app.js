import { contact, products, unconfirmed } from './content.js?v=20261224-3';
import { icon } from './shell.js?v=20261224-3';

const grid = document.querySelector('#product-grid');
if (grid) products.forEach((product, index) => {
  const card = document.createElement('article');
  const number = String(index + 1).padStart(2, '0');
  card.className = 'product';
  card.innerHTML = `
    <div class="product-inner">
      <div class="product-face product-front">
        <div class="product-art">
          <img width="1500" height="1500" decoding="async" loading="${index < 2 ? 'eager' : 'lazy'}">
          <span class="photo-fallback" hidden>${icon('image')} Photo unavailable</span>
          <span class="product-index" aria-hidden="true">${number} / ${String(products.length).padStart(2, '0')}</span>
        </div>
        <div class="product-caption"><div><h2></h2><p class="card-rating" aria-label="5 out of 5 stars (sample review rating)"><span class="stars" aria-hidden="true">★★★★★</span> <small>Sample rating · 5.0</small></p><p class="flip-hint" aria-hidden="true"><span>Tap for details</span><span>Hover for details</span></p></div><span class="flip-icon" aria-hidden="true">${icon('flip')}</span></div>
      </div>
      <div class="product-face product-back" id="product-details-${index}" aria-hidden="true">
        <p class="eyebrow">Collection / ${number}</p><h2></h2>
        <dl><div><dt>Type / variety</dt><dd></dd></div><div><dt>Description</dt><dd></dd></div><div><dt>Aroma / scent profile</dt><dd></dd></div><div><dt>Main aromatic characteristics</dt><dd></dd></div></dl>
      </div>
    </div>
    <button class="product-toggle" type="button" aria-expanded="false" aria-controls="product-details-${index}"></button>`;
  const front = card.querySelector('.product-front');
  const back = card.querySelector('.product-back');
  const button = card.querySelector('button');
  const art = card.querySelector('.product-art');
  const image = art.querySelector('img');
  image.alt = product.alt;
  image.addEventListener('error', () => {
    image.hidden = true;
    art.querySelector('.photo-fallback').hidden = false;
  }, { once: true });
  image.src = `./assets/product-images/${product.photo}`;
  for (const heading of card.querySelectorAll('h2')) heading.textContent = product.name;
  const values = [product.type || unconfirmed, product.description || unconfirmed, product.aroma || unconfirmed, product.notes || unconfirmed];
  card.querySelectorAll('dd').forEach((field, i) => { field.textContent = values[i]; });

  function setFlipped(flipped) {
    card.classList.toggle('is-flipped', flipped);
    front.setAttribute('aria-hidden', String(flipped));
    back.setAttribute('aria-hidden', String(!flipped));
    button.setAttribute('aria-expanded', String(flipped));
    button.setAttribute('aria-label', `${flipped ? 'Hide' : 'Show'} details for ${product.name}`);
  }
  setFlipped(false);
  card.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') setFlipped(true); });
  card.addEventListener('pointerleave', (event) => { if (event.pointerType === 'mouse') setFlipped(false); });
  let pressedWith = '';
  button.addEventListener('pointerdown', (event) => { pressedWith = event.pointerType; });
  button.addEventListener('pointercancel', () => { pressedWith = ''; });
  button.addEventListener('keydown', () => { pressedWith = ''; });
  button.addEventListener('click', () => {
    pressedWith = '';
    setFlipped(button.getAttribute('aria-expanded') === 'false');
  });
  button.addEventListener('keydown', (event) => { if (event.key === 'Escape') setFlipped(false); });
  grid.append(card);
});

for (const link of document.querySelectorAll('[data-instagram]')) {
  link.href = contact.instagram;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
}
for (const link of document.querySelectorAll('[data-instagram-dm]')) {
  link.href = contact.instagramDm;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
}
for (const link of document.querySelectorAll('[data-email]')) {
  link.href = `mailto:${contact.email}`;
  if (link.hasAttribute('data-email-text') && contact.email) link.textContent = contact.email;
}
for (const note of document.querySelectorAll('[data-email-preview]')) note.hidden = Boolean(contact.email);

const reviewsContainer = document.querySelector('#reviews-grid');
if (reviewsContainer) {
  products.forEach((product) => {
    const group = document.createElement('section');
    group.className = 'review-group';
    const cards = (product.reviews || []).map((review) => `
      <article class="review-card">
        <div class="review-top">
          <span class="stars" aria-label="${review.rating} out of 5 stars">${'★'.repeat(review.rating)}</span>
          <span class="review-badge">Sample Review</span>
        </div>
        <p class="review-text">“${review.text}”</p>
        <p class="review-author"><strong>${review.author}</strong> <span>· ${review.city}</span></p>
      </article>`).join('');
    group.innerHTML = `<h3 class="review-product-title">${product.name}</h3><div class="review-pair">${cards}</div>`;
    reviewsContainer.append(group);
  });
}

const form = document.querySelector('#message-form');
const status = document.querySelector('#form-status');
form?.addEventListener('input', (event) => {
  event.target.setCustomValidity?.('');
  status.textContent = '';
});
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  for (const field of [form.elements.name, form.elements.message]) {
    if (!field.value.trim()) {
      field.setCustomValidity('Please fill out this field.');
      field.reportValidity();
      return;
    }
  }
  const data = new FormData(form);
  const subject = `Dar Luban — ${data.get('reason')}`;
  const body = `Name: ${data.get('name').trim()}\r\nEmail: ${data.get('email')}\r\n\r\n${data.get('message').trim()}`;
  status.textContent = contact.email
    ? 'Your draft is ready to open in your email app. Review it and send it there; nothing has been sent from this site.'
    : 'Your draft has no recipient because the brand email hasn’t been confirmed. You can contact us on Instagram instead.';
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
