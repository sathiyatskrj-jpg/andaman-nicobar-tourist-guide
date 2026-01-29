
import React, { useState, useMemo } from 'react';
import InfoCard from '../components/InfoCard';
import { accommodation } from '../data/accommodation';
import { Accommodation } from '../types';

const AccommodationView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Govt' | 'Private'>('Govt');
  const [selectedIsland, setSelectedIsland] = useState<string>('All');

  const govtAccommodations = useMemo(() => accommodation.filter(a => a.type === 'Govt'), []);
  const privateAccommodations = useMemo(() => accommodation.filter(a => a.type === 'Private'), []);

  const uniqueIslands = useMemo(() => 
    ['All', ...new Set(privateAccommodations.map(a => a.island))]
  , [privateAccommodations]);

  const filteredPrivateAccommodations = useMemo(() => 
    selectedIsland === 'All' 
      ? privateAccommodations 
      : privateAccommodations.filter(a => a.island === selectedIsland)
  , [privateAccommodations, selectedIsland]);

  const renderGovtCardContent = (item: Accommodation) => (
    <>
      <p><strong className="text-slate-400">Department:</strong> {item.department}</p>
      {item.place && <p><strong className="text-slate-400">Place:</strong> {item.place}</p>}
      {item.phone && <p><strong className="text-slate-400">Phone (03192):</strong> {item.phone}</p>}
      <p className="mt-2 text-xs italic text-sky-300">
        <strong className="text-slate-400 not-italic">Booking:</strong> {item.booking}
      </p>
    </>
  );

  const renderPrivateCardContent = (item: Accommodation) => (
    <>
      <p><strong className="text-slate-400">Island:</strong> {item.island}</p>
      {item.address && <p><strong className="text-slate-400">Address:</strong> {item.address}</p>}
      {item.grade && item.grade !== 'N/A' && (
        <p><strong className="text-slate-400">Grade:</strong> 
          <span className="font-bold text-amber-400"> {item.grade}</span>
        </p>
      )}
    </>
  );

  return (
    <section>
      <div className="text-left mb-8">
        <h2 className="text-3xl font-bold text-cyan-300">Accommodation Guide</h2>
        <p className="mt-2 text-slate-400">Find Government and Private stays across the islands.</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-700 mb-6">
        <button 
          onClick={() => setActiveTab('Govt')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === 'Govt' 
            ? 'border-b-2 border-sky-400 text-sky-400' 
            : 'text-slate-400 hover:text-white'
          }`}
        >
          Government
        </button>
        <button 
          onClick={() => setActiveTab('Private')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === 'Private' 
            ? 'border-b-2 border-sky-400 text-sky-400' 
            : 'text-slate-400 hover:text-white'
          }`}
        >
          Private
        </button>
      </div>
      
      {/* Content */}
      <div>
        {activeTab === 'Govt' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {govtAccommodations.map((item, index) => (
              <InfoCard key={`govt-${index}`} image={`https://picsum.photos/seed/hotel${index}/400/300`} title={item.name}>
                {renderGovtCardContent(item)}
              </InfoCard>
            ))}
          </div>
        )}

        {activeTab === 'Private' && (
          <div>
            <div className="mb-6 max-w-xs">
              <label htmlFor="island-filter" className="block text-sm font-medium text-slate-300 mb-2">Filter by Island:</label>
              <select 
                id="island-filter"
                value={selectedIsland}
                onChange={(e) => setSelectedIsland(e.target.value)}
                className="w-full p-2 bg-slate-900/70 border border-slate-600 rounded-md text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {uniqueIslands.map(island => <option key={island} value={island}>{island}</option>)}
              </select>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPrivateAccommodations.map((item, index) => (
                <InfoCard key={`private-${index}`} image={`https://picsum.photos/seed/private${index}/400/300`} title={item.name}>
                  {renderPrivateCardContent(item)}
                </InfoCard>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AccommodationView;
