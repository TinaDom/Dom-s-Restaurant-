import loadHome from './home';
import loadMenu from './menu';
import loadAbout from './about';
import loadContact from './contact';
import './style.css';

function createTabs() {
  const tabs = document.createElement('div');
  tabs.classList.add('tabs');

  const homeBtn = document.createElement('button');
  homeBtn.textContent = 'Home';
  homeBtn.addEventListener('click', loadHome);

  const menuBtn = document.createElement('button');
  menuBtn.textContent = 'Menu';
  menuBtn.addEventListener('click', loadMenu);

  const aboutBtn = document.createElement('button');
  aboutBtn.textContent = 'About';
  aboutBtn.addEventListener('click', loadAbout);

  const contactBtn = document.createElement('button');
  contactBtn.textContent = 'Contact';
  contactBtn.addEventListener('click', loadContact);

  tabs.appendChild(homeBtn);
  tabs.appendChild(menuBtn);
  tabs.appendChild(aboutBtn);
  tabs.appendChild(contactBtn);

  document.body.insertBefore(tabs, document.getElementById('content'));
}

function initializeWebsite() {
  createTabs();
  loadHome(); // Load Home by default
}

initializeWebsite();

