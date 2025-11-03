export default function loadAbout() {
  const content = document.getElementById('content');
  content.innerHTML = ''; // Clear previous content

  const aboutSection = document.createElement('div');
  aboutSection.innerHTML = `
    <h2>About Us</h2>
    <p>Dom's Restaurant offers a fine dining experience with exquisite continental dishes and exceptional service.</p>
  `;
  content.appendChild(aboutSection);
}
