
import React, { useState, useMemo } from 'react';
import { services } from '../data/services';
import { Service, TourOperator } from '../types';
import InfoCard from '../components/InfoCard';
import { StarIcon } from '../components/Icons';

interface ServicesViewProps {
  operators: TourOperator[];
  onOperatorSelect: (operator: TourOperator) => void;
}

const ServicesView: React.FC<ServicesViewProps> = ({ operators, onOperatorSelect }) => {
  const [activeOperatorTab, setActiveOperatorTab] = useState<'Gold' | 'Silver' | 'Bronze'>('Gold');

  const helplines = services.filter(s => s.category === 'Helpline');
  const banks = services.filter(s => s.category === 'Bank/ATM');
  
  const goldOperators = useMemo(() => operators.filter(op => op.category === 'Gold'), [operators]);
  const silverOperators = useMemo(() => operators.filter(op => op.category === 'Silver'), [operators]);
  const bronzeOperators = useMemo(() => operators.filter(op => op.category === 'Bronze'), [operators]);

  const renderServiceSection = (title: string, data: Service[], seed: string) => (
    <div className="mt-12">
      <h3 className="text-2xl font-semibold mb-4 text-sky-400">{title}</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((service, index) => (
          <InfoCard key={`${seed}-${index}`} image={`https://picsum.photos/seed/${seed}${index}/400/300`} title={service.name}>
            <p><strong className="text-slate-400">Contact:</strong> {service.contact}</p>
            <p className="mt-1">{service.details}</p>
          </InfoCard>
        ))}
      </div>
    </div>
  );

  const getCategoryClass = (category: 'Gold' | 'Silver' | 'Bronze') => {
    switch (category) {
        case 'Gold': return 'bg-amber-400';
        case 'Silver': return 'bg-slate-400';
        case 'Bronze': return 'bg-orange-400';
    }
  };

  const renderOperatorCardContent = (operator: TourOperator) => (
    <>
      <div className={`absolute top-3 right-3 px-2 py-0.5 rounded-full text-xs font-bold text-slate-900 ${getCategoryClass(operator.category)}`}>
        {operator.category}
      </div>
      <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-1 text-amber-400">
            <StarIcon className="w-5 h-5" filled />
            <span className="font-bold text-slate-200">{operator.rating.toFixed(1)}</span>
          </div>
          <span className="text-xs text-slate-400 mt-0.5">({operator.reviewCount} reviews)</span>
      </div>
      <p className="line-clamp-1"><strong className="text-slate-400">Owner:</strong> {operator.owner}</p>
      <p className="line-clamp-2"><strong className="text-slate-400">Address:</strong> {operator.address}</p>
      <p className="mt-2 text-sky-400 text-sm font-semibold">View Details & Rate →</p>
    </>
  );

  const operatorsToShow = activeOperatorTab === 'Gold' 
    ? goldOperators 
    : activeOperatorTab === 'Silver' 
    ? silverOperators 
    : bronzeOperators;

  return (
    <section>
       <div className="text-left mb-8">
        <h2 className="text-3xl font-bold text-cyan-300">Essential Services</h2>
        <p className="mt-2 text-slate-400">Find guides, emergency contacts, and banking services.</p>
      </div>
      
      {/* --- Tour Operators Section --- */}
      <div>
        <h3 className="text-2xl font-semibold mb-4 text-sky-400">Local Guide Operators</h3>
        <div className="flex border-b border-slate-700 mb-6">
          <button 
            onClick={() => setActiveOperatorTab('Gold')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeOperatorTab === 'Gold' 
              ? 'border-b-2 border-amber-400 text-amber-400' 
              : 'text-slate-400 hover:text-white'
            }`}
          >
            Gold Operators
          </button>
          <button 
            onClick={() => setActiveOperatorTab('Silver')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeOperatorTab === 'Silver' 
              ? 'border-b-2 border-slate-400 text-slate-400' 
              : 'text-slate-400 hover:text-white'
            }`}
          >
            Silver Operators
          </button>
          <button 
            onClick={() => setActiveOperatorTab('Bronze')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeOperatorTab === 'Bronze' 
              ? 'border-b-2 border-orange-400 text-orange-400' 
              : 'text-slate-400 hover:text-white'
            }`}
          >
            Bronze Operators
          </button>
        </div>
        
        {operatorsToShow.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {operatorsToShow.map((operator, index) => (
              <div key={operator.name + index} onClick={() => onOperatorSelect(operator)} className="cursor-pointer">
                <InfoCard image={`https://picsum.photos/seed/op${index}/400/300`} title={operator.name}>
                  {renderOperatorCardContent(operator)}
                </InfoCard>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 px-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <p className="text-slate-400">There are currently no {activeOperatorTab} operators listed.</p>
          </div>
        )}
      </div>

      {renderServiceSection('Emergency Helplines', helplines, 'helpline')}
      {renderServiceSection('Banks & ATMs', banks, 'bank')}
    </section>
  );
};

export default ServicesView;