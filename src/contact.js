export default function loadContact() {
  const content = document.querySelector('#content');
  content.innerHTML = '';

  const section = document.createElement('section');
  section.classList.add('contact', 'fade-in');

  const heading = document.createElement('h2');
  heading.textContent = 'Contact Us';

  const paragraph = document.createElement('p');
  paragraph.textContent =
    'We’d love to hear from you! Reach us via the details below or visit us in person for an unforgettable dining experience.';

  const contactInfo = document.createElement('div');
  contactInfo.innerHTML = `
    <p><strong>Phone:</strong> +27 82 456 7890</p>
    <p><strong>Email:</strong> info@smokeandspice.co.za</p>
    <p><strong>Address:</strong> 45 Flame Street, Sandton, Johannesburg</p>
  `;

  section.appendChild(heading);
  section.appendChild(paragraph);
  section.appendChild(contactInfo);
  content.appendChild(section);
}

