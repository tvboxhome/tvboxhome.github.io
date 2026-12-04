(() => {
  const image = document.querySelector('[data-preview-image]');
  const caption = document.querySelector('[data-preview-caption]');
  const choices = [...document.querySelectorAll('[data-preview-src]')];
  let latest = 0;
  choices.forEach(button => button.addEventListener('click', () => {
    if (!image || button.getAttribute('aria-pressed') === 'true') return;
    const request = ++latest;
    const candidate = new Image();
    button.setAttribute('aria-busy', 'true');
    candidate.onload = () => {
      button.removeAttribute('aria-busy');
      if (request !== latest) return;
      image.src = button.dataset.previewSrc;
      image.alt = button.dataset.previewAlt;
      if (caption) caption.textContent = button.dataset.previewCaption;
      choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
    };
    candidate.onerror = () => {
      button.removeAttribute('aria-busy');
      if (request === latest && caption) caption.textContent = 'Изображение не загрузилось. Выберите другой экран.';
    };
    candidate.src = button.dataset.previewSrc;
  }));
  const menu = document.querySelector('.mobile-nav');
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
  menu?.addEventListener('keydown', event => {
    if (event.key === 'Escape') { menu.open = false; menu.querySelector('summary')?.focus(); }
  });
  // Existing count.js handles data-goatcounter-click attributes.
  // Do not register another handler or collect any new identifiers.
})();
