
import React from 'react';
import InfoCard from '../components/InfoCard';
import { transportRoutes } from '../data/transport';

const TransportView: React.FC = () => {
  const ferries = transportRoutes.filter(r => r.type === 'Ferry');
  const buses = transportRoutes.filter(r => r.type === 'Bus');

  return (
    <section>
      <div className="text-left mb-8">
        <h2 className="text-3xl font-bold text-cyan-300">Transportation Guide</h2>
        <p className="mt-2 text-slate-400">Navigate the islands with ease using local ferries and buses.</p>
      </div>
      
      <div>
        <h3 className="text-2xl font-semibold mb-4 text-sky-400">Ferry Services</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {ferries.map((route, index) => (
            <InfoCard key={`ferry-${index}`} image={`https://picsum.photos/seed/ferry${index}/400/300`} title={route.name}>
              <p><strong className="text-slate-400">Route:</strong> {route.route}</p>
              <p><strong className="text-slate-400">Timings:</strong> {route.timings}</p>
              <p><strong className="text-slate-400">Frequency:</strong> {route.frequency}</p>
              {route.notes && <p className="mt-2 text-xs italic text-slate-400">{route.notes}</p>}
            </InfoCard>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-2xl font-semibold mb-4 text-sky-400">Bus Services</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {buses.map((route, index) => (
            <InfoCard key={`bus-${index}`} image={`https://picsum.photos/seed/bus${index}/400/300`} title={route.name}>
              <p><strong className="text-slate-400">Route:</strong> {route.route}</p>
              <p><strong className="text-slate-400">Timings:</strong> {route.timings}</p>
              <p><strong className="text-slate-400">Frequency:</strong> {route.frequency}</p>
              {route.notes && <p className="mt-2 text-xs italic text-slate-400">{route.notes}</p>}
            </InfoCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TransportView;
