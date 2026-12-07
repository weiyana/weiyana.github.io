const publications = document.querySelector('#research .publications');
const figureDialog = document.querySelector('#publication-figure');
const originalLink = figureDialog.querySelector('.figure-original');
const figureImage = new Image();
figureImage.className = 'figure-image';
figureDialog.querySelector('.figure-content').append(figureImage);

publications.addEventListener('click', (event) => {
  const link = event.target.closest('.paper-image-link');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey || typeof figureDialog.showModal !== 'function') {
    return;
  }

  event.preventDefault();
  figureImage.alt = link.querySelector('img').alt;
  figureImage.src = link.href;
  originalLink.href = link.href;
  figureDialog.showModal();
});

figureDialog.addEventListener('click', (event) => {
  if (event.target === figureDialog) {
    figureDialog.close();
  }
});
