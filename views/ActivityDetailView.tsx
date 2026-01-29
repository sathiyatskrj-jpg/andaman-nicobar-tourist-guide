
import React from 'react';
import { Activity } from '../types';
import { ArrowLeftIcon, SparklesIcon, ClockIcon, TicketIcon, UsersIcon } from '../components/Icons';

interface ActivityDetailViewProps {
  activity: Activity;
  onBack: () => void;
  onPlan: (activity: Activity) => void;
}

const ActivityDetailView: React.FC<ActivityDetailViewProps> = ({ activity, onBack, onPlan }) => {
  return (
    <section>
      <div className="mb-6">
        <button onClick={onBack} className="flex items-center gap-2 text-sm text-sky-400 hover:text-sky-300 transition-colors">
          <ArrowLeftIcon className="w-4 h-4" />
          Back to Activities
        </button>
      </div>

      <div className="bg-slate-800/60 border border-slate-700 rounded-lg overflow-hidden shadow-md">
        <img src={activity.image} alt={activity.name} className="w-full h-64 object-cover" />
        <div className="p-6">
          <h2 className="text-3xl font-bold text-cyan-300 mb-2">{activity.name}</h2>
          
          <p className="text-md text-slate-400 mb-4">
            <span className="font-semibold">Location: </span> 
            <span className="text-sky-400">{activity.location}</span>
          </p>

          <p className="text-slate-300 leading-relaxed mb-6">
            {activity.description}
          </p>
          
          {/* --- Activity Details Section --- */}
          <div className="border-t border-slate-700 pt-6 space-y-6">
            <h3 className="text-xl font-bold text-sky-300">Activity Details</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-slate-300">
                {/* Timings */}
                {activity.timings && (
                    <div className="bg-slate-900/50 p-4 rounded-lg flex items-start gap-3">
                        <ClockIcon className="w-6 h-6 text-sky-400 mt-1 flex-shrink-0" />
                        <div>
                            <h4 className="font-semibold mb-1">Timings</h4>
                            <p className="text-sm">{activity.timings}</p>
                        </div>
                    </div>
                )}
                {/* Fare Chart */}
                {activity.fare ? (
                    <div className="bg-slate-900/50 p-4 rounded-lg flex items-start gap-3">
                        <TicketIcon className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                        <div>
                            <h4 className="font-semibold mb-2">Fare Chart (INR)</h4>
                            <ul className="space-y-1 text-sm">
                                {activity.fare.adult && <li className="flex justify-between"><span>Adult:</span> <strong>₹{activity.fare.adult}</strong></li>}
                                {activity.fare.child && <li className="flex justify-between"><span>Child:</span> <strong>₹{activity.fare.child}</strong></li>}
                                {activity.fare.couple && <li className="flex justify-between"><span>Couple:</span> <strong>₹{activity.fare.couple}</strong></li>}
                            </ul>
                        </div>
                    </div>
                ) : (
                    <div className="bg-slate-900/50 p-4 rounded-lg flex items-start gap-3">
                        <TicketIcon className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                         <div>
                            <h4 className="font-semibold mb-1">Fare</h4>
                            <p className="text-sm">Free Entry</p>
                        </div>
                    </div>
                )}
                {/* Agencies */}
                 {activity.agencies && (
                    <div className="bg-slate-900/50 p-4 rounded-lg flex items-start gap-3 md:col-span-2 lg:col-span-1">
                        <UsersIcon className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
                        <div>
                            <h4 className="font-semibold mb-2">Recommended Agencies</h4>
                            <ul className="space-y-1.5 text-sm list-disc list-inside">
                                {activity.agencies.map(agent => <li key={agent}>{agent}</li>)}
                            </ul>
                        </div>
                    </div>
                )}
            </div>
          </div>


          <div className="mt-8 border-t border-slate-700 pt-6">
             <button
                onClick={() => onPlan(activity)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-sky-600 text-white font-bold py-3 px-6 rounded-md hover:bg-sky-700 transition-colors duration-300"
                >
                <SparklesIcon className="w-5 h-5" />
                Plan This Activity with AI
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ActivityDetailView;