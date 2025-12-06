import { Meal } from './types';

export const FOOD_MENU: Meal[] = [
  // --- Signature Items (Existing) ---
  {
    id: '1',
    title: 'Signature Steak',
    subtitle: "Chef Ahmed's Special Sauce",
    price: 210,
    rating: 5.0,
    category: 'Steak',
    image: 'https://images.unsplash.com/photo-1546241072-48010ad2862c?q=80&w=800'
  },
  {
    id: '2',
    title: 'Golden Sushi',
    subtitle: 'Fresh Salmon & Gold Leaf',
    price: 150,
    rating: 4.8,
    category: 'Sushi',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800'
  },
  {
    id: '3',
    title: 'Royal Burger',
    subtitle: 'Double Wagyu Beef',
    price: 85,
    rating: 4.7,
    category: 'Burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800'
  },
  {
    id: '4',
    title: 'Truffle Pasta',
    subtitle: 'Creamy Italian Sauce',
    price: 110,
    rating: 4.9,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=800'
  },

  // --- Steak ---
  {
    id: '5',
    title: 'Ribeye Perfection',
    subtitle: 'Char-grilled with Herbs',
    price: 245,
    rating: 4.9,
    category: 'Steak',
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800'
  },
  {
    id: '6',
    title: 'Tomahawk Feast',
    subtitle: 'For the true meat lover (1kg)',
    price: 320,
    rating: 5.0,
    category: 'Steak',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800'
  },

  // --- Burger ---
  {
    id: '7',
    title: 'Mushroom Swiss',
    subtitle: 'Melted cheese & sautéed mushrooms',
    price: 95,
    rating: 4.6,
    category: 'Burger',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800'
  },
  {
    id: '8',
    title: 'Spicy Chicken Zinger',
    subtitle: 'Crispy fried chicken & spicy mayo',
    price: 75,
    rating: 4.5,
    category: 'Burger',
    image: 'https://images.unsplash.com/photo-1615297928064-24977384d0f9?q=80&w=800'
  },

  // --- Pasta ---
  {
    id: '9',
    title: 'Seafood Marinara',
    subtitle: 'Fresh catch in tomato sauce',
    price: 135,
    rating: 4.8,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=800'
  },
  {
    id: '10',
    title: 'Pesto Penne',
    subtitle: 'Basil, Pine Nuts & Parmesan',
    price: 105,
    rating: 4.4,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=800'
  },

  // --- Sushi ---
  {
    id: '11',
    title: 'Dragon Roll',
    subtitle: 'Eel, Avocado & Cucumber',
    price: 165,
    rating: 4.9,
    category: 'Sushi',
    image: 'https://images.unsplash.com/photo-1617196019294-dc44dfacb18d?q=80&w=800'
  },
  {
    id: '12',
    title: 'Sashimi Platter',
    subtitle: 'Assorted Premium Raw Fish',
    price: 180,
    rating: 4.7,
    category: 'Sushi',
    image: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?q=80&w=800'
  },

  // --- Seafood ---
  {
    id: '13',
    title: 'Grilled Lobster',
    subtitle: 'Butter & Garlic Glaze',
    price: 350,
    rating: 5.0,
    category: 'Seafood',
    image: 'https://images.unsplash.com/photo-1553163147-622ab57be1c7?q=80&w=800'
  },
  {
    id: '14',
    title: 'Lemon Butter Salmon',
    subtitle: 'Pan-seared perfection',
    price: 190,
    rating: 4.6,
    category: 'Seafood',
    image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?q=80&w=800'
  },

  // --- Dessert ---
  {
    id: '15',
    title: 'Chocolate Lava Cake',
    subtitle: 'Molten center with vanilla ice cream',
    price: 65,
    rating: 4.8,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800'
  },
  {
    id: '16',
    title: 'Classic Tiramisu',
    subtitle: 'Espresso soaked ladyfingers',
    price: 55,
    rating: 4.5,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1571875213294-816d3f87b878?q=80&w=800'
  },

  // --- Drinks ---
  {
    id: '17',
    title: 'Blue Lagoon Mojito',
    subtitle: 'Refreshing Citrus & Mint',
    price: 45,
    rating: 4.3,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: '18',
    title: 'Berry Smoothie',
    subtitle: 'Mixed forest berries',
    price: 50,
    rating: 4.4,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1623595119912-7f0513b610ba?q=80&w=800'
  }
];

export const CATEGORIES: string[] = ["All", "Steak", "Burger", "Pasta", "Sushi", "Seafood", "Dessert", "Drinks"];