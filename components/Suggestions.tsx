
import React, { useState, useEffect } from 'react';
import Card from './Card';

interface Suggestion {
  id: number;
  name: string;
  message: string;
  date: string;
}

const initialSuggestions: Suggestion[] = [
  { id: 1, name: "Maxime", message: "Ce serait génial d'avoir des soirées Mario Kart le vendredi !", date: "Il y a 2 jours" },
  { id: 2, name: "Sarah L.", message: "Pourrait-on avoir du lait d'avoine pour le café ?", date: "Il y a 1 semaine" }
];

const Suggestions: React.FC = () => {
  const [suggestions, setSuggestions] = useState<Suggestion[]>(initialSuggestions);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Load from local storage on mount to persist user's own data
  useEffect(() => {
    const saved = localStorage.getItem('localSuggestions');
    if (saved) {
      setSuggestions([...JSON.parse(saved), ...initialSuggestions]);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Create new suggestion object for UI
    const newSuggestion: Suggestion = {
      id: Date.now(),
      name: formData.get('nom') as string,
      message: formData.get('message') as string,
      date: "À l'instant"
    };

    try {
        // 1. Send to Netlify (Backend preservation)
        await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(formData as any).toString(),
        });

        // 2. Update UI (Frontend display)
        const updatedList = [newSuggestion, ...suggestions];
        setSuggestions(updatedList);
        
        // 3. Save to Local Storage (Simulate persistence)
        // Note: For real global sharing, a database like Firebase is needed.
        // This saves it for the current user's browser.
        const userSubmissions = JSON.parse(localStorage.getItem('localSuggestions') || '[]');
        localStorage.setItem('localSuggestions', JSON.stringify([newSuggestion, ...userSubmissions]));

        setShowSuccess(true);
        form.reset();
        
        // Hide success message after 3 seconds
        setTimeout(() => setShowSuccess(false), 3000);

    } catch (error) {
        console.error("Erreur d'envoi", error);
        alert("Une erreur est survenue lors de l'envoi.");
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <Card className="candy-cane-border">
          <h2 className="text-4xl font-bold text-orange-700 mb-2 flex items-center justify-center gap-3 text-center">
            <span className="text-3xl">📬</span>
            Boîte à idées
            <span className="text-3xl">💡</span>
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Avez-vous une suggestion pour le café ? Dites-nous tout !
          </p>

          <form 
            name="suggestions" 
            method="POST" 
            data-netlify="true" 
            onSubmit={handleSubmit}
            className="mb-12 max-w-xl mx-auto relative"
          >
            <input type="hidden" name="form-name" value="suggestions" />
            
            <div className="mb-4">
               <label htmlFor="nom" className="block text-gray-700 font-medium mb-2">Votre nom :</label>
               <input
                  id="nom"
                  type="text"
                  name="nom"
                  required
                  placeholder="Votre nom"
                  className="w-full px-4 py-3 rounded-xl border-2 border-orange-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all"
                />
            </div>
            
            <div className="mb-6">
              <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Votre suggestion :</label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="Votre suggestion ici..."
                className="w-full px-4 py-3 rounded-xl border-2 border-orange-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all min-h-[120px]"
              ></textarea>
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full font-bold py-3 px-6 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 ${
                    isSubmitting 
                    ? 'bg-gray-400 cursor-not-allowed text-white' 
                    : 'bg-green-600 hover:bg-green-700 hover:scale-105 text-white'
                }`}
              >
                {isSubmitting ? 'Envoi en cours...' : (
                    <>Envoyer <span className="text-xl">📨</span></>
                )}
            </button>

            {showSuccess && (
                <div className="absolute top-0 left-0 w-full h-full bg-white/90 backdrop-blur-sm flex items-center justify-center rounded-xl border-2 border-green-500 animate-fade-in">
                    <p className="text-green-700 text-xl font-bold flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                        Merci pour votre idée !
                    </p>
                </div>
            )}
          </form>

          {/* List of Suggestions */}
          <div className="border-t-2 border-orange-100 pt-8">
            <h3 className="text-2xl font-bold text-orange-800 mb-6 text-center">Les idées de la communauté</h3>
            <div className="grid gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {suggestions.map((item) => (
                    <div key={item.id} className="bg-orange-50 p-4 rounded-xl border border-orange-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                            <span className="font-bold text-orange-900 flex items-center gap-2">
                                <div className="w-8 h-8 bg-orange-200 rounded-full flex items-center justify-center text-orange-700 text-sm">
                                    {item.name.charAt(0).toUpperCase()}
                                </div>
                                {item.name}
                            </span>
                            <span className="text-xs text-orange-400 font-medium">{item.date}</span>
                        </div>
                        <p className="text-gray-700 ml-10">{item.message}</p>
                    </div>
                ))}
            </div>
          </div>
        </Card>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #fff7ed;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #fdba74;
          border-radius: 20px;
        }
      `}</style>
    </section>
  );
};

export default Suggestions;
