
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-[#d94a0d] to-[#f97316] text-white py-12 px-6 text-center">
      <div className="inline-block bg-white/20 p-4 rounded-full mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-coffee"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a6 6 0 0 1 6 6v2c0 2-2 4-4 4H8c-2 0-4-2-4-4V14a6 6 0 0 1 6-6z"/><path d="M7 22h10"/></svg>
      </div>
      <p className="font-semibold mb-2">
        © 2025 Café-Étudiant — École secondaire Antoine-De-Saint-Exupéry
      </p>
      <p className="text-orange-200">
        L'Entre-2 • Un lieu pour les élèves, par les élèves
      </p>
    </footer>
  );
};

export default Footer;
