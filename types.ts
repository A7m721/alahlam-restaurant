export interface Meal {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  price: number;
  rating: number;
  category: string;
}

export interface CartItem {
  meal: Meal;
  qty: number;
}

export type Category = 'All' | 'Steak' | 'Sushi' | 'Burger' | 'Pasta' | 'Seafood' | 'Dessert' | 'Drinks';

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Delivered' | 'Preparing' | 'Cancelled';
  itemsCount: number;
}