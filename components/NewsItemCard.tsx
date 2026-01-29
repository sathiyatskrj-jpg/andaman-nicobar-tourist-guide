
import React from 'react';
import { NewsItem } from '../types';
import { MegaphoneIcon, ExclamationTriangleIcon, InformationCircleIcon } from './Icons';

interface NewsItemCardProps {
  item: NewsItem;
}

const NewsItemCard: React.FC<NewsItemCardProps> = ({ item }) => {
  const getIconAndColor = () => {
    switch (item.type) {
      case 'Alert':
        return { Icon: ExclamationTriangleIcon, color: 'text-red-400' };
      case 'Update':
        return { Icon: MegaphoneIcon, color: 'text-sky-400' };
      case 'Info':
        return { Icon: InformationCircleIcon, color: 'text-green-400' };
      default:
        return { Icon: InformationCircleIcon, color: 'text-slate-400' };
    }
  };

  const { Icon, color } = getIconAndColor();

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 flex flex-col gap-2 h-full">
      <div className="flex items-center gap-3">
        <Icon className={`w-6 h-6 flex-shrink-0 ${color}`} />
        <h3 className={`font-bold text-base ${color}`}>{item.title}</h3>
      </div>
      <p className="text-xs text-slate-500 font-medium">{item.date}</p>
      <p className="text-sm text-slate-300 leading-relaxed">{item.content}</p>
    </div>
  );
};

export default NewsItemCard;
