
import React from 'react';
import Card from './Card';

const About: React.FC = () => {
  return (
    <section className="py-16 md:py-24 px-6">
      <div className="max-w-4xl mx-auto relative">
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 z-10">
             <svg width="80" height="60" viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40 C 10 30, 10 10, 50 40 C 90 10, 90 30, 70 40 L 50 55 L 30 40" fill="#ef4444" />
                <path d="M50 40 L 40 70 L 50 60 L 60 70 L 50 40" fill="#dc2626" />
                <circle cx="50" cy="40" r="5" fill="#fca5a5" />
             </svg>
        </div>
        <Card className="text-center candy-cane-border pt-12">
            <h2 className="text-4xl font-bold text-orange-700 mb-6 flex items-center justify-center gap-3">
                <span role="img" aria-label="gift" className="text-3xl">🎁</span>
                C'est quoi le Café-Étudiant ?
                <span role="img" aria-label="gift" className="text-3xl">🎁</span>
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                Le Café-L'Entre-2, aussi appelé Café-Étudiant, est un projet <b className="text-orange-600">géré par des élèves, pour des élèves</b> à l'école secondaire Antoine-De-Saint-Exupéry.
            </p>
            <p className="mt-4 text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                C'est un lieu chaleureux où les étudiants peuvent se détendre, manger, jouer et socialiser dans une ambiance conviviale.
            </p>
        </Card>
      </div>
    </section>
  );
};

export default About;
