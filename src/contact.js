export default function loadContact() {
  const content = document.getElementById('content');
  content.innerHTML = ''; // Clear previous content

  const contactSection = document.createElement('div');
  contactSection.innerHTML = `
    <h2>Contact</h2>
    <p>Email: info@restaurant.com | Phone: +27 123 456 789</p>
  `;
  content.appendChild(contactSection);
}
