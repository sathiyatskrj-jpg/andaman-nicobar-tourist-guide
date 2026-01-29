
import React from 'react';
import { NavItem } from '../types';
import { HomeIcon, MapIcon, LifebuoyIcon, SparklesIcon, GlobeAltIcon, OfficeBuildingIcon } from './Icons';

interface SidebarProps {
  activeView: NavItem;
  setActiveView: (view: NavItem) => void;
}

const navItems: { id: NavItem, label: string, icon: React.FC<{className?: string}> }[] = [
    { id: 'Activities', label: 'Activities', icon: HomeIcon },
    { id: 'Transport', label: 'Transport', icon: MapIcon },
    { id: 'Services', label: 'Services', icon: LifebuoyIcon },
    { id: 'Accommodation', label: 'Accommodation', icon: OfficeBuildingIcon },
    { id: 'Vibe Map', label: 'Vibe Map', icon: GlobeAltIcon },
    { id: 'Planner', label: 'AI Planner', icon: SparklesIcon },
];

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-700 flex flex-col">
        <div className="flex items-center gap-3 p-4 border-b border-slate-700 h-[65px]">
            <img src="https://picsum.photos/seed/logo/64/64" alt="logo" className="w-8 h-8 rounded-full" />
            <span className="text-lg font-bold text-slate-200 whitespace-nowrap">Andaman Guide</span>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-2">
            {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                return (
                    <button
                        key={item.id}
                        onClick={() => setActiveView(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors
                            ${isActive 
                            ? 'bg-sky-500/20 text-sky-300' 
                            : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                            }`}
                    >
                        <Icon className="w-5 h-5" />
                        <span>{item.label}</span>
                    </button>
                )
            })}
        </nav>
    </aside>
  );
};

export default Sidebar;