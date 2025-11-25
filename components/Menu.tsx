
import React, { useState, useMemo } from 'react';
import { MenuItem } from '../types';
import Card from './Card';

const menuData: MenuItem[] = [
  {
    name: 'Grilled Cheese',
    description: '',
    tags: [],
    price: '2,75 $',
    category: 'Plats',
  },
  {
    name: 'Sandwich Poulet (Halal)',
    description: '',
    tags: [],
    price: '3,50 $',
    category: 'Plats',
  },
  {
    name: 'Pâtés Jamaïcains',
    description: 'Disponible en plusieurs saveurs',
    tags: ['Poulet', 'Bœuf', 'Légumes'],
    price: '2,75 $',
    category: 'Plats',
  },
  {
    name: 'Jus OASIS',
    description: 'Disponible en plusieurs saveurs',
    tags: ['Pomme', 'Tropical', 'Raisin'],
    price: '1,50 $',
    category: 'Boissons',
  },
  {
    name: 'Boisson Soja au Chocolat',
    description: '',
    tags: [],
    price: '1,75 $',
    category: 'Boissons',
  },
  {
    name: 'Biscuit',
    description: '',
    tags: ['Sucré'],
    price: '1,50 $',
    category: 'Desserts',
  },
  {
    name: 'Compote',
    description: '',
    tags: ['Sucré'],
    price: '1,10 $',
    category: 'Desserts',
  },
  {
    name: 'Sandwich à la crème glacée',
    description: '',
    tags: ['Sucré'],
    price: '1,75 $',
    category: 'Desserts',
  },
  {
    name: 'Croustille Plantain',
    description: '',
    tags: ['Salé'],
    price: '2,50 $',
    category: 'Desserts',
  },
];


const categories = [
  { name: 'Plats', icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8Z"/><path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"/><path d="m2.1 2.1 6.4 6.4"/></svg> },
  { name: 'Boissons', icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15.2 22H8.8a2 2 0 0 1-2-1.79L5 11h14l-1.81 9.21A2 2 0 0 1 15.2 22Z"/><path d="M6 11h12v-1a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3v1Z"/></svg> },
  { name: 'Desserts', icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="7" r="2"/><path d="M7.2 7.9 3 11v9h18v-9l-4.2-3.1"/><path d="M12 11v11"/><path d="M16 11.2V22"/><path d="m7 11 4.7-3.5c.6-.5 1.5-.5 2.1 0L17 11"/></svg> },
];

const getItemIcon = (name: string): string => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes('cheese') || lowerName.includes('fromage')) return '🧀';
  if (lowerName.includes('poulet') || lowerName.includes('sandwich')) return '🥪';
  if (lowerName.includes('pâté')) return '🥟';
  if (lowerName.includes('jus')) return '🧃';
  if (lowerName.includes('chocolat')) return '🍫';
  if (lowerName.includes('biscuit')) return '🍪';
  if (lowerName.includes('compote')) return '🍎';
  if (lowerName.includes('glacée') || lowerName.includes('ice cream')) return '🍦';
  if (lowerName.includes('plantain')) return '🍌';
  return '🍽️';
};

const MenuItemCard: React.FC<{ item: MenuItem }> = ({ item }) => (
  <Card className="flex flex-col h-full !p-6 relative overflow-hidden">
    {/* Decorative background circle */}
    <div className="absolute -right-4 -top-4 w-20 h-20 bg-orange-100 rounded-full opacity-50 z-0"></div>
    
    <div className="flex-grow relative z-10">
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-bold text-orange-800 pr-2">
           <span className="mr-2 text-2xl" role="img" aria-label="item icon">{getItemIcon(item.name)}</span>
           {item.name}
        </h3>
      </div>
      {item.description && <p className="text-gray-600 mt-1 pl-9">{item.description}</p>}
      <div className="mt-3 flex flex-wrap gap-2 pl-9">
        {item.tags.map(tag => (
          <span key={tag} className="bg-orange-100 text-orange-800 text-xs font-semibold px-2.5 py-1 rounded-full">{tag}</span>
        ))}
      </div>
    </div>
    <div className="mt-4 flex justify-end items-center relative z-10">
      <span className="text-xl font-bold text-orange-700 bg-orange-100 px-4 py-1 rounded-full shadow-sm">{item.price}</span>
    </div>
  </Card>
);

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'Plats' | 'Boissons' | 'Desserts'>('Plats');

  const filteredMenu = useMemo(() => {
    return menuData.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="py-16 md:py-24 px-6 bg-orange-50/50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-orange-700 mb-4 flex items-center justify-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-600"><path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8Z"/><path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"/><path d="m2.1 2.1 6.4 6.4"/></svg> 
            Menu du Café-Étudiant 
            <span className="text-3xl">🥨</span>
        </h2>
        <p className="text-lg text-gray-600 mb-10">Découvrez nos délicieuses options à prix abordable</p>

        <div className="flex justify-center gap-2 md:gap-4 mb-12">
          {categories.map(({ name, icon }) => (
            <button
              key={name}
              onClick={() => setActiveCategory(name as 'Plats' | 'Boissons' | 'Desserts')}
              className={`flex items-center gap-2 py-2 px-4 md:px-6 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 ${
                activeCategory === name
                  ? 'bg-orange-800 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-orange-100'
              }`}
            >
              {icon}
              {name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMenu.map(item => (
            <MenuItemCard key={item.name} item={item} />
          ))}
          {filteredMenu.length === 0 && (
            <p className="text-gray-500 md:col-span-2 lg:col-span-3">Aucun article dans cette catégorie pour le moment.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Menu;
