import React from 'react';

interface TestimonialCardProps {
  name: string;
  rating: number;
  comment: string;
  date: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ 
  name, 
  rating, 
  comment, 
  date 
}) => {
  return (
    <div className="bg-white p-6 border-3 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition hover:-translate-y-2">
      <div className="flex items-center mb-4">
        <div 
          className="w-16 h-16 border-3 border-black bg-gray-200 mr-4 flex items-center justify-center rounded-full"
          aria-hidden="true"
        >
          <i className="fas fa-user text-2xl text-gray-600"></i>
        </div>
        <div>
          <h4 className="font-bold text-xl">{name}</h4>
          <div className="flex text-yellow-500" aria-label={`Rating: ${rating} out of 5`}>
            {[...Array(5)].map((_, i) => {
              if (i < Math.floor(rating)) {
                return (
                  <i 
                    key={i} 
                    className="fas fa-star"
                    aria-hidden="true"
                  />
                );
              } else if (i === Math.floor(rating) && rating % 1 !== 0) {
                return (
                  <i 
                    key={i} 
                    className="fas fa-star-half-alt"
                    aria-hidden="true"
                  />
                );
              } else {
                return (
                  <i 
                    key={i} 
                    className="far fa-star"
                    aria-hidden="true"
                  />
                );
              }
            })}
            <span className="sr-only">{rating} stars</span>
          </div>
        </div>
      </div>
      <blockquote className="mb-4 italic">
        "{comment}"
      </blockquote>
      <div className="text-sm text-gray-600" aria-label={`Review date: ${date}`}>
        {date}
      </div>
    </div>
  );
};

export default TestimonialCard;