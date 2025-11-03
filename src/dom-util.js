export function clearContent() {
  const content = document.getElementById('content');
  content.innerHTML = '';
}

export function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

export function fadeIn(element) {
    element.style.opacity = 0;
    element.style.transition = 'opacity 0.5s ease';
    requestAnimationFrame(() => {
        element.style.opacity = 1;
    });
}