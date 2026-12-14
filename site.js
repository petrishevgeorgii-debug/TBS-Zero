'use strict';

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
