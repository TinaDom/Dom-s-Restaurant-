export default function loadMenu() {
  const content = document.getElementById('content');
  content.innerHTML = ''; // Clear previous content

  const menuSection = document.createElement('div');
  menuSection.innerHTML = `
    <h2>Our Menu</h2>
    <p>Fine dining continental dishes, daily specials, and more.</p>
    <ul>
      <li>Grilled Salmon - R2</li>
      <li>Steak au Poivre - R4</li>
    </ul>
  `;
  content.appendChild(menuSection);
}
