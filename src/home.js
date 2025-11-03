export default function loadHome() {
  const content = document.getElementById('content');
  content.innerHTML = ''; // Clear previous content

  const homeSection = document.createElement('div');
  homeSection.innerHTML = `
    <h1>Dom's Restaurant</h1>
    <p>Experience fine dining with exquisite continental dishes, world-class service, and an elegant atmosphere.</p>
  `;
  content.appendChild(homeSection);
}

