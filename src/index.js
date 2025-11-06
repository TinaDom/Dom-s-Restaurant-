import loadHome from './home';
import loadMenu from './menu';
import loadAbout from './about';
import loadContact from './contact';
import './style.css';

function transitionContent(callback) {
  const content = document.querySelector('#content');
  content.classList.remove('fade-in');
  content.classList.add('fade-out');

  setTimeout(() => {
    callback();
    content.classList.remove('fade-out');
    void content.offsetWidth;
    content.classList.add('fade-in');
  }, 400);
}

function setActive(button) {
  const buttons = document.querySelectorAll('.tabs button');
  buttons.forEach((btn) => btn.classList.remove('active'));
  button.classList.add('active');
}

function createTabs() {
  const tabs = document.createElement('div');
  tabs.classList.add('tabs');

  const homeBtn = document.createElement('button');
  homeBtn.textContent = 'Home';
  homeBtn.addEventListener('click', () => { loadHome(); setActive(homeBtn); });

  const menuBtn = document.createElement('button');
  menuBtn.textContent = 'Menu';
  menuBtn.addEventListener('click', () => { loadMenu(); setActive(menuBtn); });

  const aboutBtn = document.createElement('button');
  aboutBtn.textContent = 'About';
  aboutBtn.addEventListener('click', () => { loadAbout(); setActive(aboutBtn); });

  const contactBtn = document.createElement('button');
  contactBtn.textContent = 'Contact';
  contactBtn.addEventListener('click', () => { loadContact(); setActive(contactBtn); });

  tabs.appendChild(homeBtn);
  tabs.appendChild(menuBtn);
  tabs.appendChild(aboutBtn);
  tabs.appendChild(contactBtn);

  document.querySelector('header').appendChild(tabs);
}

function initializeWebsite() {
  createTabs();
  loadHome();
  const firstButton = document.querySelector('.tabs button');
  firstButton.classList.add('active');
}

initializeWebsite();

