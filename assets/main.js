document.querySelectorAll('.back-top').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

const certificateLightbox = document.createElement('dialog');
certificateLightbox.className = 'certificate-lightbox';
certificateLightbox.setAttribute('aria-labelledby', 'certificate-lightbox-title');
certificateLightbox.innerHTML = `
  <div class="certificate-lightbox-content">
    <div class="certificate-lightbox-header">
      <h2 id="certificate-lightbox-title"></h2>
      <button class="certificate-lightbox-close" type="button">Tutup</button>
    </div>
    <div class="certificate-lightbox-media"></div>
  </div>
`;
document.body.append(certificateLightbox);

const certificateLightboxTitle = certificateLightbox.querySelector('#certificate-lightbox-title');
const certificateLightboxMedia = certificateLightbox.querySelector('.certificate-lightbox-media');
let certificateLightboxTrigger;

certificateLightbox.querySelector('.certificate-lightbox-close').addEventListener('click', () => {
  certificateLightbox.close();
});

certificateLightbox.addEventListener('cancel', (event) => {
  event.preventDefault();
  certificateLightbox.close();
});

certificateLightbox.addEventListener('close', () => {
  certificateLightboxTrigger?.focus({ preventScroll: true });
});

document.querySelectorAll('a[data-lightbox]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const image = link.querySelector('img');

    certificateLightboxTrigger = link;
    certificateLightboxTitle.textContent = image?.alt || 'Sertifikat';
    certificateLightboxMedia.replaceChildren();

    const preview = document.createElement('img');
    preview.src = link.href;
    preview.alt = image?.alt || 'Sertifikat';
    certificateLightboxMedia.append(preview);
    certificateLightbox.showModal();
  });
});
