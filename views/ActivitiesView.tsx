
import React from 'react';
import InfoCard from '../components/InfoCard';
import NewsItemCard from '../components/NewsItemCard';
import { activities } from '../data/activities';
import { whatsNew } from '../data/whatsNew';
import { Activity } from '../types';

interface ActivitiesViewProps {
  onActivitySelect: (activity: Activity) => void;
}

const ActivitiesView: React.FC<ActivitiesViewProps> = ({ onActivitySelect }) => {
  return (
    <section>
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-sky-400 mb-4">What's New & Alerts</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {whatsNew.map((item) => (
            <NewsItemCard key={item.title} item={item} />
          ))}
        </div>
      </div>

      <div className="text-left mb-8">
        <h2 className="text-3xl font-bold text-cyan-300">Top Activities</h2>
        <p className="mt-2 text-slate-400">Discover the best experiences the islands have to offer.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activities.map((activity, index) => (
          <div key={index} onClick={() => onActivitySelect(activity)} className="cursor-pointer">
            <InfoCard image={activity.image} title={activity.name}>
              <p className="line-clamp-3">{activity.description}</p>
              <div className="mt-3 space-y-1 text-sm">
                <p className="text-sky-400 font-semibold">
                    <span className="font-normal text-slate-400">Location:</span> {activity.location}
                </p>
                {activity.fare && activity.fare.adult ? (
                    <p className="text-amber-400 font-semibold">
                        <span className="font-normal text-slate-400">Starts from:</span> ₹{activity.fare.adult}
                        <span className="font-normal text-slate-400"> / adult</span>
                    </p>
                ) : (
                     <p className="text-green-400 font-semibold">
                        <span className="font-normal text-slate-400">Fare:</span> Free Entry
                    </p>
                )}
              </div>
            </InfoCard>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ActivitiesView;