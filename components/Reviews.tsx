
import React, { useState, useEffect } from 'react';
import Card from './Card';

interface Review {
    id: number;
    name: string;
    rating: number;
    comment: string;
    date: string;
}

const initialReviews: Review[] = [
    { id: 1, name: "Julie Tremblay", rating: 5, comment: "L'ambiance est incroyable, j'adore y passer mes pauses !", date: "Il y a 3 jours" },
    { id: 2, name: "Thomas B.", rating: 4, comment: "Les grilled cheese sont super bons, mais il y a souvent la queue !", date: "Il y a 1 semaine" },
    { id: 3, name: "Anonyme", rating: 5, comment: "Le meilleur endroit de l'école ❤️", date: "Il y a 2 semaines" }
];

const Reviews: React.FC = () => {
  const [rating, setRating] = useState(5);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('localReviews');
    if (saved) {
      setReviews([...JSON.parse(saved), ...initialReviews]);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const newReview: Review = {
        id: Date.now(),
        name: formData.get('name') as string,
        rating: parseInt(formData.get('rating') as string),
        comment: formData.get('comment') as string,
        date: "À l'instant"
    };

    try {
        // 1. Send to Netlify (Backend preservation)
        await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(formData as any).toString(),
        });

        // 2. Update UI
        const updatedReviews = [newReview, ...reviews];
        setReviews(updatedReviews);

        // 3. Local Storage
        const userReviews = JSON.parse(localStorage.getItem('localReviews') || '[]');
        localStorage.setItem('localReviews', JSON.stringify([newReview, ...userReviews]));

        setShowSuccess(true);
        form.reset();
        setRating(5);
        
        setTimeout(() => setShowSuccess(false), 3000);

    } catch (error) {
        console.error("Erreur d'envoi", error);
        alert("Erreur lors de l'envoi de l'avis.");
    } finally {
        setIsSubmitting(false);
    }
  };

  const renderStars = (count: number) => {
      return "★".repeat(count) + "☆".repeat(5 - count);
  };

  return (
    <section className="py-16 px-6 bg-orange-50/30">
      <div className="max-w-4xl mx-auto">
        <Card className="candy-cane-border">
          <h2 className="text-4xl font-bold text-orange-700 mb-8 flex items-center justify-center gap-3 text-center">
            <span className="text-3xl">⭐</span>
            Avis des étudiants
            <span className="text-3xl">⭐</span>
          </h2>
          
          <form 
            name="reviews" 
            method="POST" 
            data-netlify="true" 
            onSubmit={handleSubmit}
            className="mb-12 bg-orange-50 p-6 md:p-8 rounded-2xl border border-orange-100 shadow-inner relative"
          >
            <input type="hidden" name="form-name" value="reviews" />
            
            <h3 className="text-2xl font-bold text-orange-800 mb-6 text-center">Laissez votre avis</h3>
            
            <div className="flex flex-col md:flex-row gap-6 mb-6">
                <div className="flex-1">
                    <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Votre nom</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Ex: Alex"
                        className="w-full px-4 py-3 rounded-xl border border-orange-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all bg-white"
                        required
                    />
                </div>
                <div className="flex-1">
                    <label className="block text-gray-700 font-medium mb-2">Votre note</label>
                    <input type="hidden" name="rating" value={rating} />
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-orange-200">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                onClick={() => setRating(star)}
                                className={`text-3xl transition-transform hover:scale-110 focus:outline-none ${rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                                title={`${star} étoile${star > 1 ? 's' : ''}`}
                            >
                                ★
                            </button>
                        ))}
                    </div>
                </div>
            </div>
            
            <div className="mb-6">
                <label htmlFor="comment" className="block text-gray-700 font-medium mb-2">Votre commentaire</label>
                <textarea
                    id="comment"
                    name="comment"
                    placeholder="Qu'avez-vous pensé de l'ambiance, de la nourriture... ?"
                    className="w-full px-4 py-3 rounded-xl border border-orange-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all h-32 resize-none bg-white"
                    required
                />
            </div>

            <div className="text-center">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2 mx-auto ${
                        isSubmitting
                        ? 'bg-gray-400 cursor-not-allowed text-white'
                        : 'bg-orange-600 hover:bg-orange-700 text-white'
                    }`}
                >
                     {isSubmitting ? 'Publication...' : (
                        <>Publier l'avis <span className="text-xl">📢</span></>
                     )}
                </button>
            </div>

            {showSuccess && (
                <div className="absolute top-0 left-0 w-full h-full bg-white/95 backdrop-blur-sm flex items-center justify-center rounded-2xl border-2 border-orange-500 animate-fade-in z-20">
                    <div className="text-center">
                        <div className="text-5xl mb-2">⭐</div>
                        <p className="text-orange-800 text-xl font-bold">Merci pour votre avis !</p>
                    </div>
                </div>
            )}
          </form>

          {/* List of Reviews */}
          <div className="space-y-6">
             {reviews.map((review) => (
                 <div key={review.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
                    <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-400 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                                {review.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800">{review.name}</h4>
                                <div className="text-yellow-400 text-sm tracking-wide">
                                    {renderStars(review.rating)}
                                </div>
                            </div>
                        </div>
                        <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full">{review.date}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed italic">
                        "{review.comment}"
                    </p>
                 </div>
             ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Reviews;
