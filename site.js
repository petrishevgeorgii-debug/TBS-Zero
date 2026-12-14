'use strict';

// The portable preview lives beside dist. Once deployed, every release link is absolute.
if (location.protocol === 'file:') {
  for (const link of document.querySelectorAll('a[href^="https://github.com/"]')) {
    if (!link.href.includes(['GITHUB_OWNER','GITHUB_REPO'].join('/'))) continue;
    if (link.href.includes('/releases/download/')) link.href = '../dist/' + link.href.split('/').pop();
    else if (link.href.includes('/releases/tag/')) link.href = '../dist/';
    else link.href = document.documentElement.lang === 'ru' ? 'README.ru.md' : 'README.md';
  }
}

for (const link of document.querySelectorAll('.langs a')) {
  link.addEventListener('click', () => { link.hash = location.hash; });
}

const viewer = document.querySelector('dialog');
if (viewer && typeof viewer.showModal === 'function') {
  const links = Array.from(document.querySelectorAll('.gallery a'));
  const picture = viewer.querySelector('img');
  let current = 0;
  function show(index) {
    current = (index + links.length) % links.length;
    picture.src = links[current].href;
    picture.alt = links[current].querySelector('img').alt;
  }
  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
    event.preventDefault();
    show(index);
    viewer.showModal();
  }));
  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
    if (event.target === picture) show(current + 1);
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
}
