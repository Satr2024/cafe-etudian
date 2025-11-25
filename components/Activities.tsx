
import React from 'react';
import { Activity } from '../types';
import Card from './Card';

const activitiesData: Activity[] = [
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-orange-500"><path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8Z"/><path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"/><path d="m2.1 2.1 6.4 6.4"/></svg>,
    title: 'Manger à prix abordable',
    description: 'Repas délicieux et accessibles'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-orange-500"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a6 6 0 0 1 6 6v2c0 2-2 4-4 4H8c-2 0-4-2-4-4V14a6 6 0 0 1 6-6z"/><path d="M7 22h10"/></svg>,
    title: 'Apporter ton repas',
    description: 'Espace convivial pour manger'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-orange-500"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><path d="M14 6h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4"/><path d="M14 14v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4"/><path d="M4 14h4a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2Z"/></svg>,
    title: 'Jeux de société',
    description: 'Baby-foot, Uno, Échecs, etc.'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-orange-500"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    title: 'Socialiser',
    description: 'Rencontre tes amis'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-orange-500"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,
    title: 'Bonne musique',
    description: 'Ambiance chaleureuse'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-orange-500"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>,
    title: 'Lieu accueillant',
    description: 'Géré par des élèves, pour des élèves'
  },
];

const ActivityCard: React.FC<{ activity: Activity }> = ({ activity }) => (
    <Card className="group text-center flex flex-col items-center justify-start h-full !p-6">
        <div className="bg-orange-100/70 p-4 rounded-full mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12">
            {activity.icon}
        </div>
        <h3 className="text-xl font-bold text-orange-800">{activity.title}</h3>
        <p className="text-gray-600 mt-1">{activity.description}</p>
    </Card>
);


const Activities: React.FC = () => {
  return (
    <section className="py-16 md:py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-orange-700 mb-4 flex items-center justify-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-600"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><path d="M14 6h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4"/><path d="M14 14v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4"/><path d="M4 14h4a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2Z"/></svg>
            Activités et ambiance 
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#dc2626" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v2"/><path d="M8 2c0 2.21 1.79 4 4 4h4a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H8a6 6 0 0 1-6-6v-4a2 2 0 0 1 2-2h2"/><path d="M4 12h4"/></svg>
        </h2>
        <p className="text-lg text-gray-600 mb-12">Au Café, tu peux :</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {activitiesData.map(activity => (
                <ActivityCard key={activity.title} activity={activity} />
            ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;
