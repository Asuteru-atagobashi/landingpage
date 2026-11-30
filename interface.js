const hero = document.querySelector('.hero-photo');
const caption = document.querySelector('#photo-caption');
const controls = document.querySelector('.switches');
const photos = [
  ['street', '愛宕橋周辺の街並み'],
  ['living', '洋室とバルコニーに面した窓'],
  ['view', 'バルコニーからの眺め']
];
controls.hidden = false;
Array.from(controls.children).forEach((button, index) => {
  button.addEventListener('click', () => {
    const [name, label] = photos[index];
    hero.srcset = 'assets/' + name + '-640a.webp 640w, assets/' + name + '-1280a.webp 1280w';
    hero.src = 'assets/' + name + '-1280a.webp';
    hero.alt = label;
    caption.textContent = label;
    for (const item of controls.children) item.setAttribute('aria-pressed', String(item === button));
  });
});
const menu = document.querySelector('.menu');
menu.addEventListener('click', event => {
  if (event.target.closest('a')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
