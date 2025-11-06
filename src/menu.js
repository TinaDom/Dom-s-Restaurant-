export default function loadMenu() {
  const content = document.getElementById('content');
  content.innerHTML = ''; // Clear previous content

  const menuSection = document.createElement('section');
  menuSection.classList.add('menu', 'fade-in');

  const title = document.createElement('h2');
  title.textContent = 'Our Signature Menu';
  menuSection.appendChild(title);

  const menuGrid = document.createElement('div');
  menuGrid.classList.add('menu-grid');
  const dishes = [
 {
      name: 'Grilled Ribeye Steak',
      price: 'R220',
      description: 'Juicy ribeye grilled to perfection, topped with roasted garlic butter and served with truffle mashed potatoes.',
      image: 'https://images.unsplash.com/photo-1604908811559-30e8a4f8d852?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Seared Norwegian Salmon',
      price: 'R185',
      description: 'Pan-seared salmon with a lemon-dill butter sauce, served with sautéed spinach and baby potatoes.',
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Wild Mushroom Risotto',
      price: 'R160',
      description: 'Creamy arborio rice with porcini mushrooms, parmesan, and a drizzle of white truffle oil.',
      image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Lamb Shank Tagine',
      price: 'R240',
      description: 'Slow-cooked lamb shank in Moroccan spices with apricots, almonds, and couscous.',
      image: 'https://images.unsplash.com/photo-1589308078055-83d7cbe6083a?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Smoked Duck Breast',
      price: 'R210',
      description: 'Tender duck breast with cherry glaze, served with roasted root vegetables.',
      image: 'https://images.unsplash.com/photo-1600628422011-b61a6b91b7e0?auto=format&fit=crop&w=800&q=80',
    },
    {
    name: 'Chocolate Lava Cake',
    price: 'R95',
    description: 'Decadent molten chocolate cake served with vanilla bean ice cream.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
  },
];

  dishes.forEach((dish) => {
    const card = document.createElement('div');
    card.classList.add('menu-item');

    const dishImg = document.createElement('img');
    dishImg.src = dish.image;
    dishImg.alt = dish.name;

    const dishName = document.createElement('h3');
    dishName.textContent = dish.name;

    const dishDesc = document.createElement('p');
    dishDesc.textContent = dish.description;

    const dishPrice = document.createElement('span');
    dishPrice.textContent = dish.price;

    card.appendChild(dishImg);
    card.appendChild(dishName);
    card.appendChild(dishDesc);
    card.appendChild(dishPrice);

    menuGrid.appendChild(card);
  });

  menuSection.appendChild(menuGrid);
  content.appendChild(menuSection);
}
