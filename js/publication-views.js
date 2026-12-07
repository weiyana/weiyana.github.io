const publicationControls = document.querySelector('.publication-controls');
const publicationViewButtons = publicationControls.querySelectorAll('button');
const publicationYearLabels = document.querySelectorAll('#publication-list .publication-year');

publicationControls.addEventListener('click', (event) => {
  const selectedView = event.target.closest('button[data-view]');
  if (!selectedView) {
    return;
  }

  for (const button of publicationViewButtons) {
    button.setAttribute('aria-pressed', String(button === selectedView));
  }
  for (const label of publicationYearLabels) {
    label.hidden = selectedView.dataset.view !== 'date';
  }
});

publicationControls.hidden = false;
