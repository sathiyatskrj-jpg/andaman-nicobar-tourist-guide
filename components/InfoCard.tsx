
import React from 'react';

interface InfoCardProps {
  image: string;
  title: string;
  children: React.ReactNode;
}

const InfoCard: React.FC<InfoCardProps> = ({ image, title, children }) => {
  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-lg overflow-hidden shadow-md hover:border-sky-500/50 transition-all duration-300 ease-in-out group">
      <div className="overflow-hidden">
        <img className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" src={image} alt={title} />
      </div>
      <div className="p-5">
        <h3 className="font-bold text-lg mb-2 text-sky-300">{title}</h3>
        <div className="text-slate-300 text-sm space-y-2">
            {children}
        </div>
      </div>
    </div>
  );
};

export default InfoCard;
