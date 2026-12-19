// Tautan tetap berfungsi tanpa JavaScript.
document.querySelectorAll('.hero-texture span').forEach((line) => {
  const direction = Math.random() < 0.5 ? 'left' : 'right';
  const duration = 24 + Math.random() * 24;
  const delay = -Math.random() * duration;

  line.classList.add(`drift-${direction}`);
  line.style.setProperty('--hero-duration', `${duration.toFixed(1)}s`);
  line.style.setProperty('--hero-delay', `${delay.toFixed(1)}s`);
});

document.querySelectorAll('.back-top').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.querySelector('.navigation a')?.focus({ preventScroll: true });
  });
});

const lightbox = document.createElement('dialog');
lightbox.className = 'image-lightbox';
lightbox.setAttribute('aria-labelledby', 'lightbox-title');
lightbox.innerHTML = `
  <div class="lightbox-content">
    <div class="lightbox-header">
      <h2 id="lightbox-title"></h2>
      <button class="lightbox-close" type="button">Tutup</button>
    </div>
    <div class="lightbox-media"></div>
    <p class="lightbox-message" hidden></p>
    <a class="lightbox-document-link" target="_blank" rel="noopener noreferrer" hidden>Buka dokumen di tab baru</a>
  </div>
`;
document.body.append(lightbox);

const lightboxTitle = lightbox.querySelector('#lightbox-title');
const lightboxMedia = lightbox.querySelector('.lightbox-media');
const lightboxMessage = lightbox.querySelector('.lightbox-message');
const documentLink = lightbox.querySelector('.lightbox-document-link');
let lightboxTrigger;

function openLightbox(source, title, trigger) {
  const filePath = new URL(source, window.location.href).pathname;
  const isPdf = /\.pdf$/i.test(filePath);
  const isDocument = /\.(pdf|docx?|odt|pptx?|xlsx?)$/i.test(filePath);

  lightboxTrigger = trigger;
  lightboxTitle.textContent = title;
  lightboxMedia.replaceChildren();
  lightboxMessage.hidden = true;
  documentLink.hidden = true;

  if (isPdf) {
    const frame = document.createElement('iframe');
    frame.src = source;
    frame.title = title;
    lightboxMedia.append(frame);
  } else if (isDocument) {
    lightboxMessage.textContent = 'Pratinjau dokumen ini tidak tersedia di browser. Buka dokumen di tab baru untuk melihatnya.';
    lightboxMessage.hidden = false;
  } else {
    const image = document.createElement('img');
    image.src = source;
    image.alt = title;
    lightboxMedia.append(image);
  }

  if (isDocument) {
    documentLink.href = source;
    documentLink.hidden = false;
  }

  lightbox.showModal();
}

lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  event.preventDefault();
  lightbox.close();
});
lightbox.addEventListener('cancel', (event) => {
  event.preventDefault();
  lightbox.close();
});
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('close', () => {
  lightboxTrigger?.focus({ preventScroll: true });
});

document.querySelectorAll('a[data-lightbox]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const image = link.querySelector('img');
    openLightbox(link.href, image?.alt || link.getAttribute('aria-label') || 'Pratinjau', link);
  });
});

document.querySelectorAll('img:not(a img)').forEach((image) => {
  image.setAttribute('role', 'button');
  image.tabIndex = 0;
  image.setAttribute('aria-label', image.alt ? `Perbesar gambar: ${image.alt}` : 'Perbesar gambar');

  const showImage = () => openLightbox(image.currentSrc || image.src, image.alt || 'Pratinjau gambar', image);
  image.addEventListener('click', showImage);
  image.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    showImage();
  });
});
