(() => {
  const main = document.querySelector('main');
  const viewer = document.createElement('dialog');
  if (!main || typeof viewer.showModal !== 'function') return;

  viewer.className = 'site-dialog product-viewer';
  viewer.setAttribute('aria-labelledby', 'product-viewer-title');
  viewer.innerHTML = `
    <div class="site-dialog-header">
      <h2 id="product-viewer-title"></h2>
      <div class="product-viewer-actions">
        <button class="site-dialog-button" type="button" aria-pressed="false" data-photo-zoom>Zoom in</button>
        <form method="dialog"><button class="site-dialog-button" autofocus>Close</button></form>
      </div>
    </div>
    <div class="site-dialog-content product-viewer-content" role="region" aria-label="Product photo" tabindex="0">
      <img alt="">
    </div>`;
  document.body.append(viewer);

  const title = viewer.querySelector('h2');
  const content = viewer.querySelector('.product-viewer-content');
  const image = content.querySelector('img');
  const zoom = viewer.querySelector('[data-photo-zoom]');
  let trigger;

  function setZoom(on) {
    content.classList.toggle('is-zoomed', on);
    zoom.setAttribute('aria-pressed', String(on));
    zoom.textContent = on ? 'Fit photo' : 'Zoom in';
    content.scrollTo({
      left: on ? (image.naturalWidth - content.clientWidth) / 2 : 0,
      top: 0,
    });
  }

  image.addEventListener('load', () => {
    zoom.disabled = false;
  });
  zoom.addEventListener('click', () => setZoom(!content.classList.contains('is-zoomed')));
  main.addEventListener('click', event => {
    const link = event.target.closest('a.product-photo-frame');
    if (!link || event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const caption = link.closest('figure')?.querySelector('figcaption');
    if (!caption) return;
    event.preventDefault();
    trigger = link;
    title.textContent = caption.firstChild.textContent.trim();
    image.alt = title.textContent;
    content.dataset.productPhoto = link.closest('[data-product-photo]').dataset.productPhoto;
    zoom.disabled = true;
    setZoom(false);
    image.src = link.href;
    viewer.showModal();
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    image.removeAttribute('src');
    trigger?.focus();
  });
})();
