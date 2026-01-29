
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ActivitiesView from './views/ActivitiesView';
import TransportView from './views/TransportView';
import ServicesView from './views/ServicesView';
import AccommodationView from './views/AccommodationView';
import PlannerView from './views/PlannerView';
import VibeMapView from './views/VibeMapView';
import ActivityDetailView from './views/ActivityDetailView';
import TourOperatorDetailView from './views/TourOperatorDetailView';
import { NavItem, Activity, TourOperator } from './types';
import { HomeIcon, MapIcon, LifebuoyIcon, SparklesIcon, GlobeAltIcon, OfficeBuildingIcon } from './components/Icons';
import { tourOperators as initialTourOperators } from './data/tourOperators';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<NavItem>('Activities');
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [selectedOperator, setSelectedOperator] = useState<TourOperator | null>(null);
  const [plannerInitialPrompt, setPlannerInitialPrompt] = useState<string>('');
  const [mapFocusCoords, setMapFocusCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [operators, setOperators] = useState<TourOperator[]>(initialTourOperators);

  // When view changes, clear selections
  useEffect(() => {
    setSelectedActivity(null);
    setSelectedOperator(null);
  }, [activeView]);

  const handleSelectActivity = (activity: Activity) => {
    setSelectedActivity(activity);
  };
  
  const handleSelectOperator = (operator: TourOperator) => {
    setSelectedOperator(operator);
  };

  const handleBackToList = () => {
    setSelectedActivity(null);
    setSelectedOperator(null);
  };
  
  const handleRateOperator = (name: string, newRating: number) => {
    setOperators(prevOperators => 
      prevOperators.map(op => {
        if (op.name === name) {
          const totalRating = op.rating * op.reviewCount;
          const newReviewCount = op.reviewCount + 1;
          const newAverageRating = (totalRating + newRating) / newReviewCount;
          return { ...op, rating: newAverageRating, reviewCount: newReviewCount };
        }
        return op;
      })
    );
  };
  
  const handleShowOnMap = (coords: { lat: number; lng: number }) => {
    setMapFocusCoords(coords);
    setActiveView('Vibe Map');
    setSelectedOperator(null);
  };

  const handlePlanActivity = (activity: Activity) => {
    setPlannerInitialPrompt(`Create a detailed one-day plan for "${activity.name}" at ${activity.location}. Include travel tips from Port Blair, best times to visit, and nearby food suggestions.`);
    setActiveView('Planner');
    setSelectedActivity(null);
  };

  const renderView = () => {
    if (activeView === 'Activities' && selectedActivity) {
      return <ActivityDetailView activity={selectedActivity} onBack={handleBackToList} onPlan={handlePlanActivity} />;
    }
    
    if (activeView === 'Services' && selectedOperator) {
      return <TourOperatorDetailView operator={selectedOperator} onBack={handleBackToList} onRate={handleRateOperator} onShowOnMap={handleShowOnMap} />;
    }

    switch (activeView) {
      case 'Activities':
        return <ActivitiesView onActivitySelect={handleSelectActivity} />;
      case 'Transport':
        return <TransportView />;
      case 'Services':
        return <ServicesView operators={operators} onOperatorSelect={handleSelectOperator} />;
      case 'Accommodation':
        return <AccommodationView />;
      case 'Vibe Map':
        return <VibeMapView initialCenter={mapFocusCoords} onCenterHandled={() => setMapFocusCoords(null)} />;
      case 'Planner':
        return <PlannerView initialPrompt={plannerInitialPrompt} onPromptHandled={() => setPlannerInitialPrompt('')} />;
      default:
        return <ActivitiesView onActivitySelect={handleSelectActivity} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat z-0 opacity-10" 
        style={{ backgroundImage: "url('https://picsum.photos/seed/andaman/1920/1080')" }}
      ></div>
      <div className="fixed inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/95 to-[#0f172a] z-0"></div>

      <div className="relative z-10 flex h-screen">
        {/* Sidebar for Desktop */}
        <div className="hidden sm:flex">
          <Sidebar activeView={activeView} setActiveView={setActiveView} />
        </div>

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700 p-4 h-[65px] flex items-center">
              <h1 className="text-xl font-bold text-slate-200">Andaman Explorer</h1>
          </header>
          <div className="flex-1 overflow-y-auto p-4 sm:p-8">
            {renderView()}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navbar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-slate-900/80 backdrop-blur-sm border-t border-slate-700 z-50">
        <div className="grid grid-cols-6 justify-around items-center h-16">
          <button onClick={() => setActiveView('Activities')} className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${activeView === 'Activities' ? 'text-sky-400' : 'text-slate-400 hover:text-sky-300'}`}>
            <HomeIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Activities</span>
          </button>
          <button onClick={() => setActiveView('Transport')} className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${activeView === 'Transport' ? 'text-sky-400' : 'text-slate-400 hover:text-sky-300'}`}>
            <MapIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Transport</span>
          </button>
          <button onClick={() => setActiveView('Services')} className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${activeView === 'Services' ? 'text-sky-400' : 'text-slate-400 hover:text-sky-300'}`}>
            <LifebuoyIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Services</span>
          </button>
           <button onClick={() => setActiveView('Accommodation')} className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${activeView === 'Accommodation' ? 'text-sky-400' : 'text-slate-400 hover:text-sky-300'}`}>
            <OfficeBuildingIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Hotels</span>
          </button>
           <button onClick={() => setActiveView('Vibe Map')} className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${activeView === 'Vibe Map' ? 'text-sky-400' : 'text-slate-400 hover:text-sky-300'}`}>
            <GlobeAltIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Vibe Map</span>
          </button>
          <button onClick={() => setActiveView('Planner')} className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${activeView === 'Planner' ? 'text-sky-400' : 'text-slate-400 hover:text-sky-300'}`}>
            <SparklesIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Planner</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;