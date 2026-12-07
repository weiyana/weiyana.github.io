const siteHeader = document.querySelector('.site-header');

function updateHeaderOffset() {
  document.documentElement.style.setProperty('--site-header-offset', `${siteHeader.offsetHeight}px`);
}

updateHeaderOffset();
new ResizeObserver(updateHeaderOffset).observe(siteHeader);
