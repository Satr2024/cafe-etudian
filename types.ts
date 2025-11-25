
import { ReactElement } from 'react';

export interface MenuItem {
  name: string;
  description: string;
  tags: string[];
  price: string;
  category: 'Plats' | 'Boissons' | 'Desserts';
}

export interface Activity {
  icon: ReactElement;
  title: string;
  description: string;
}
