export default function loadMenu() {
  const content = document.getElementById('content');
  content.innerHTML = ''; // clear previous content

  const menuSection = document.createElement('section');
  menuSection.classList.add('menu', 'fade-in');

  const title = document.createElement('h2');
  title.textContent = 'Our Menu';
  menuSection.appendChild(title);

  const menuGrid = document.createElement('div');
  menuGrid.classList.add('menu-grid');

  const dishes = [
    { name: 'Grilled Ribeye Steak', price: 'R220', description: 'Served with roasted garlic butter and truffle mash.' },
    { name: 'Seared Salmon', price: 'R185', description: 'Pan-seared Norwegian salmon with lemon-dill sauce.' },
    { name: 'Wild Mushroom Risotto', price: 'R160', description: 'Creamy arborio rice with porcini mushrooms and parmesan.' },
  ];

  dishes.forEach(dish => {
    const card = document.createElement('div');
    card.classList.add('menu-item');

    const dishName = document.createElement('h3');
    dishName.textContent = dish.name;

    const dishDesc = document.createElement('p');
    dishDesc.textContent = dish.description;

    const dishPrice = document.createElement('span');
    dishPrice.textContent = dish.price;

    card.appendChild(dishName);
    card.appendChild(dishDesc);
    card.appendChild(dishPrice);

    menuGrid.appendChild(card);
  });

  menuSection.appendChild(menuGrid);
  content.appendChild(menuSection);
}

