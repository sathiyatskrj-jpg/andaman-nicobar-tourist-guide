
import React, { useState, useMemo } from 'react';
import { TourOperator } from '../types';
import { ArrowLeftIcon, MapIcon } from '../components/Icons';
import StarRating from '../components/StarRating';

interface TourOperatorDetailViewProps {
  operator: TourOperator;
  onBack: () => void;
  onRate: (name: string, rating: number) => void;
  onShowOnMap: (coords: { lat: number; lng: number }) => void;
}

const ContactLink: React.FC<{ fullContact: string }> = ({ fullContact }) => {
    const parts = useMemo(() => {
        const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/;
        const phoneRegex = /(\d{10,})/g;

        const emailMatch = fullContact.match(emailRegex);
        const email = emailMatch ? emailMatch[0] : null;

        const phoneMatches = fullContact.match(phoneRegex);
        const phones = phoneMatches ? [...new Set(phoneMatches)] : [];

        return { email, phones };
    }, [fullContact]);

    return (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {parts.email && (
                <a href={`mailto:${parts.email}`} className="text-sky-400 hover:text-sky-300 transition-colors text-sm break-all">
                    {parts.email}
                </a>
            )}
            {parts.phones.map((phone, index) => (
                <a key={index} href={`tel:${phone}`} className="text-sky-400 hover:text-sky-300 transition-colors text-sm">
                    {phone}
                </a>
            ))}
        </div>
    );
};


const TourOperatorDetailView: React.FC<TourOperatorDetailViewProps> = ({ operator, onBack, onRate, onShowOnMap }) => {
    const [ratedMessage, setRatedMessage] = useState<string>('');

    const handleRatingChange = (newRating: number) => {
        onRate(operator.name, newRating);
        setRatedMessage('Thank you for your rating!');
        setTimeout(() => setRatedMessage(''), 3000);
    };

    const getCategoryClass = (category: 'Gold' | 'Silver' | 'Bronze') => {
        switch (category) {
            case 'Gold': return 'bg-amber-400 text-slate-900';
            case 'Silver': return 'bg-slate-400 text-slate-900';
            case 'Bronze': return 'bg-orange-400 text-slate-900';
        }
    };

  return (
    <section>
      <div className="mb-6">
        <button onClick={onBack} className="flex items-center gap-2 text-sm text-sky-400 hover:text-sky-300 transition-colors">
          <ArrowLeftIcon className="w-4 h-4" />
          Back to Services
        </button>
      </div>

      <div className="bg-slate-800/60 border border-slate-700 rounded-lg overflow-hidden shadow-md">
        <img src={`https://picsum.photos/seed/op-${operator.name}/800/400`} alt={operator.name} className="w-full h-56 object-cover" />
        <div className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-cyan-300">{operator.name}</h2>
                    <p className="text-sm text-slate-400 mt-1">Owned by: {operator.owner}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-bold flex-shrink-0 ${getCategoryClass(operator.category)}`}>
                    {operator.category} Operator
                </div>
            </div>
          
          <div className="border-y border-slate-700 my-6 py-6 space-y-4">
                <div>
                    <h3 className="text-lg font-semibold text-sky-300 mb-3">Rate this Operator</h3>
                    {ratedMessage ? (
                         <div className="text-center text-sm text-green-400 p-2 rounded-md">{ratedMessage}</div>
                    ) : (
                        <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-900/50 p-4 rounded-lg">
                            <StarRating rating={operator.rating} onRatingChange={handleRatingChange} />
                            <div className="text-center sm:text-left">
                                <p className="text-sm text-slate-200">
                                    Average: <strong className="text-amber-400">{operator.rating.toFixed(2)}</strong> stars
                                </p>
                                <p className="text-xs text-slate-400">
                                    from {operator.reviewCount} reviews
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                <div>
                    <h4 className="font-semibold text-slate-300 mb-2">Services Provided</h4>
                    <p className="text-slate-400">{operator.services}</p>
                </div>
                
                <div>
                    <h4 className="font-semibold text-slate-300 mb-2">Contact Information</h4>
                    <ContactLink fullContact={operator.contact} />
                </div>

                <div>
                    <h4 className="font-semibold text-slate-300 mb-2">Address</h4>
                    <p className="text-slate-400 mb-3">{operator.address}</p>
                    <button onClick={() => onShowOnMap(operator.coords)} className="flex items-center gap-2 text-sm bg-sky-600/80 text-white px-3 py-1.5 rounded-md hover:bg-sky-600 transition-colors">
                        <MapIcon className="w-4 h-4"/>
                        Show on Vibe Map
                    </button>
                </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TourOperatorDetailView;