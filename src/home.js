import HeroImage from './Interior-hero-landscape (1).jpg';
import loadMenu from './menu';
import loadContact from './contact';

export default function loadHome() {
  const content = document.querySelector('#content');
  content.innerHTML = '';

  const hero = document.createElement('section');
  hero.classList.add('hero', 'fade-in');
  hero.style.backgroundImage = `url(${HeroImage})`;

  const overlay = document.createElement('div');
  overlay.classList.add('hero-overlay');

  const heroContent = document.createElement('div');
  heroContent.classList.add('hero-content');

  const h1 = document.createElement('h1');
  h1.textContent = 'Welcome to Smoke & Spice';

  const p = document.createElement('p');
  p.textContent =
    'Fine dining meets bold flavor — experience culinary artistry with every bite.';

  const ctas = document.createElement('div');
  ctas.classList.add('hero-ctas');

  const btn1 = document.createElement('button');
  btn1.classList.add('btn');
  btn1.textContent = 'View Menu';
  btn1.addEventListener('click', () => {
    loadMenu();
    setActiveTab('Menu');
  });

  const btn2 = document.createElement('button');
  btn2.classList.add('btn', 'btn-outline');
  btn2.textContent = 'Book a Table';
  btn2.addEventListener('click', () => {
    loadContact();
    setActiveTab('Contact');
  });

  ctas.appendChild(btn1);
  ctas.appendChild(btn2);

  heroContent.appendChild(h1);
  heroContent.appendChild(p);
  heroContent.appendChild(ctas);

  overlay.appendChild(heroContent);
  hero.appendChild(overlay);
  content.appendChild(hero);
}


function setActiveTab(tabName) {
  const buttons = document.querySelectorAll('.tabs button');
  buttons.forEach((btn) => {
    btn.classList.toggle('active', btn.textContent === tabName);
  });
}

