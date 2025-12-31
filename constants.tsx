
import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Pizza
  {
    id: 'p1',
    name: 'Margherita',
    description: 'San Marzano tomatoes, buffalo mozzarella, fresh basil, extra virgin olive oil.',
    price: 55,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p2',
    name: 'Quattro Formaggi',
    description: 'Mozzarella, gorgonzola, parmigiano reggiano, and fontina cheese.',
    price: 65,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p3',
    name: 'Diavola',
    description: 'Spicy salami, San Marzano tomato sauce, mozzarella, and chili oil.',
    price: 70,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&q=80&w=800'
  },
  // Pasta - FIXED IMAGES
  {
    id: 'pa1',
    name: 'Spaghetti Carbonara',
    description: 'Authentic Roman style with guanciale, pecorino romano, egg yolk, and black pepper.',
    price: 68,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'pa2',
    name: 'Fettuccine Alfredo',
    description: 'Handmade fettuccine tossed in a rich butter and parmigiano reggiano sauce.',
    price: 72,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'pa3',
    name: 'Lasagna Bolognese',
    description: 'Traditional slow-cooked beef ragu, béchamel, and silky pasta layers.',
    price: 75,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&q=80&w=800'
  },
  // Seafood
  {
    id: 's1',
    name: 'Grilled Sea Bass',
    description: 'Mediterranean sea bass served with roasted baby potatoes and lemon-caper butter.',
    price: 120,
    category: 'Seafood',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's2',
    name: 'Shrimp Risotto',
    description: 'Carnaroli rice with tiger prawns, saffron, and a hint of lime.',
    price: 110,
    category: 'Seafood',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=800'
  },
  // Desserts
  {
    id: 'd1',
    name: 'Tiramisu',
    description: 'Savoiardi soaked in espresso, layered with creamy mascarpone and cocoa.',
    price: 45,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd2',
    name: 'Panna Cotta',
    description: 'Vanilla bean panna cotta with fresh wild berry coulis.',
    price: 42,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800'
  }
];

export const RESTAURANT_INFO = {
  name: 'Bella Vista Dubai',
  address: 'Level 42, Marina View Tower, Business Bay, Dubai, UAE',
  phone: '+971 4 555 1234',
  email: 'reservations@bellavistadubai.com',
  hours: {
    weekdays: '12:00 PM - 11:30 PM',
    weekends: '12:00 PM - 01:00 AM'
  }
};
