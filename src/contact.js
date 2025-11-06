export default function loadContact() {
  const content = document.querySelector('#content');
  content.innerHTML = '';

  const section = document.createElement('section');
  section.classList.add('contact', 'fade-in');

  // Heading
  const heading = document.createElement('h2');
  heading.textContent = 'Contact Us';
  heading.style.fontFamily = "'Playfair Display', serif";
  heading.style.color = "var(--gold)";
  heading.style.marginBottom = "1rem";

  // Intro 
  const paragraph = document.createElement('p');
  paragraph.textContent =
    'We’d love to hear from you! Reach us via the details below or visit us in person for an unforgettable dining experience.';
  paragraph.style.color = "var(--muted)";
  paragraph.style.maxWidth = "800px";
  paragraph.style.margin = "0 auto 2rem auto";
  paragraph.style.lineHeight = "1.6";

  // Dom's info
  const contactInfo = document.createElement('div');
  contactInfo.style.textAlign = "center";
  contactInfo.style.color = "var(--muted)";
  contactInfo.innerHTML = `
    <p><strong>Phone:</strong> +27 75 334 7594</p>
    <p><strong>Email:</strong> kunakadominic.co.za</p>
    <p><strong>Address:</strong> 45 Flame Street, Sandton, Johannesburg</p>
  `;

  section.appendChild(heading);
  section.appendChild(paragraph);
  section.appendChild(contactInfo);
  content.appendChild(section);
}

