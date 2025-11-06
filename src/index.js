// Import page modules
import loadHome from './home';
import loadMenu from './menu';
import loadAbout from './about';
import loadContact from './contact';
import './style.css';

// Smooth transition function (fade out → load new → fade in)
function transitionContent(callback) {
  const content = document.querySelector('#content');
  content.classList.remove('fade-in');
  content.classList.add('fade-out');

  // Wait for fade-out to finish before switching
  setTimeout(() => {
    callback();
    content.classList.remove('fade-out');
    void content.offsetWidth; // force reflow
    content.classList.add('fade-in');
  }, 400); // 400ms matches fade-out duration
}

// Function to clear active button highlight
function setActive(button) {
  const buttons = document.querySelectorAll('.tabs button');
  buttons.forEach((btn) => btn.classList.remove('active'));
  button.classList.add('active');
}

// Function to create navigation tabs
function createTabs() {
  const tabs = document.createElement('div');
  tabs.classList.add('tabs');

  // Home Button
  const homeBtn = document.createElement('button');
  homeBtn.textContent = 'Home';
  homeBtn.addEventListener('click', () => {
    loadHome();
    setActive(homeBtn);
  });

  // Menu Button
  const menuBtn = document.createElement('button');
  menuBtn.textContent = 'Menu';
  menuBtn.addEventListener('click', () => {
    loadMenu();
    setActive(menuBtn);
  });

  // About Button
  const aboutBtn = document.createElement('button');
  aboutBtn.textContent = 'About';
  aboutBtn.addEventListener('click', () => {
    loadAbout();
    setActive(aboutBtn);
  });

  // Contact Button
  const contactBtn = document.createElement('button');
  contactBtn.textContent = 'Contact';
  contactBtn.addEventListener('click', () => {
    loadContact();
    setActive(contactBtn);
  });

  // Append buttons to navigation
  tabs.appendChild(homeBtn);
  tabs.appendChild(menuBtn);
  tabs.appendChild(aboutBtn);
  tabs.appendChild(contactBtn);

  // Insert tabs into the header
  const header = document.querySelector('header');
  header.appendChild(tabs);
}

// Function to initialize the website
function initializeWebsite() {
  createTabs();
  loadHome(); // Load the home page by default

  // Set "Home" button as active on load
  const firstButton = document.querySelector('.tabs button');
  firstButton.classList.add('active');
}

// Initialize when page loads
initializeWebsite();
