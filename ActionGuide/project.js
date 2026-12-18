const copy = document.querySelector('#copy');
const label = copy.querySelector('span');
const citation = document.querySelector('code');
let restoreLabel;

copy.hidden = false;
copy.addEventListener('click', async () => {
  clearTimeout(restoreLabel);
  try {
    await navigator.clipboard.writeText(citation.textContent);
    label.textContent = 'Copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    label.textContent = 'Selected for copying';
  }
  restoreLabel = setTimeout(() => { label.textContent = 'Copy'; }, 2500);
});
