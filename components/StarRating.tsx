
import React, { useState } from 'react';
import { StarIcon } from './Icons';

interface StarRatingProps {
  rating: number;
  onRatingChange: (rating: number) => void;
  totalStars?: number;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, onRatingChange, totalStars = 5 }) => {
  const [hoverRating, setHoverRating] = useState(0);

  const handleStarClick = (rate: number) => {
    onRatingChange(rate);
  };

  return (
    <div className="flex items-center">
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= (hoverRating || Math.round(rating));

        return (
          <button
            key={starValue}
            onClick={() => handleStarClick(starValue)}
            onMouseEnter={() => setHoverRating(starValue)}
            onMouseLeave={() => setHoverRating(0)}
            className={`cursor-pointer transition-colors duration-200 
              ${isFilled ? 'text-amber-400' : 'text-slate-600'}
              hover:text-amber-300
            `}
            aria-label={`Rate ${starValue} out of ${totalStars}`}
          >
            <StarIcon className="w-5 h-5" filled={isFilled} />
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;
