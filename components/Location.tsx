
import React from 'react';
import Card from './Card';

const Location: React.FC = () => {
  return (
    <section className="py-16 md:py-24 px-6 bg-orange-50/50">
      <div className="max-w-4xl mx-auto">
        <Card className="text-center candy-cane-border">
            <h2 className="text-4xl font-bold text-orange-700 mb-6 flex items-center justify-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg> 
                Où nous trouver ? 
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#15803d" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-green-700"><path d="M12 22v-9"/><path d="M5 13a7 7 0 0 1 14 0"/><path d="M12 13l-2-2.5"/><path d="M12 13l2-2.5"/><path d="M8 13l-1-1.5"/><path d="M16 13l1-1.5"/><path d="M12 2l-3 4h6l-3-4z"/><path d="M12 6l-4 5h8l-4-5z"/><path d="M12 11l-5 6h10l-5-6z"/></svg>
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
                Le Café-Étudiant se situe au <b className="text-orange-600">local H115</b>, dans le bâtiment principal de la grande école.
            </p>
            <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
                 <span className="bg-yellow-100 text-yellow-800 font-semibold py-2 px-4 rounded-full flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m4 6 8-4 8 4"/><path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2"/><path d="M14 22v-4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v4"/><path d="M18 5v17"/><path d="M6 5v17"/><path d="M12 5v17"/></svg>
                    École secondaire Antoine-De-Saint-Exupéry
                </span>
                <a 
                    href="https://maps.app.goo.gl/sWmSziwm5nZVurcc9" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-5 rounded-full flex items-center gap-2 shadow-lg transition-transform transform hover:scale-105"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                    Voir sur Google Maps
                </a>
            </div>
        </Card>
      </div>
    </section>
  );
};

export default Location;
