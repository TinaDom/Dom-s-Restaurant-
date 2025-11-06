export default function loadAbout() {
  const content = document.querySelector('#content');
  content.innerHTML = '';

  const section = document.createElement('section');
  section.classList.add('about', 'fade-in');

  const heading = document.createElement('h2');
  heading.textContent = 'About Us';
  heading.style.fontFamily = "'Playfair Display', serif";
  heading.style.color = "var(--gold)";
  heading.style.marginBottom = "1rem";

  const paragraph = document.createElement('p');
  paragraph.textContent =
    'At our restaurant, we blend modern flavors with classic tradition. Every dish is prepared with passion, using locally sourced ingredients and a touch of fine dining elegance.';
  paragraph.style.color = "var(--muted)";
  paragraph.style.maxWidth = "800px";
  paragraph.style.margin = "0 auto";
  paragraph.style.lineHeight = "1.6";

  section.appendChild(heading);
  section.appendChild(paragraph);
  content.appendChild(section);
}
