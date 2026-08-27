import React from 'react';
import { 
  Waves, 
  CookingPot, 
  Shirt, 
  Wifi, 
  Car, 
  Wind, 
  ShieldCheck, 
  Building
} from 'lucide-react';
import { propertyData } from '../data/propertyData';

export default function QuickHighlights() {
  const iconMap = {
    Waves: Waves,
    CookingPot: CookingPot,
    Shirt: Shirt,
    Wifi: Wifi,
    Car: Car,
    Wind: Wind,
    ShieldCheck: ShieldCheck,
    Building: Building
  };

  return (
    <section className="py-12 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Simple Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs uppercase font-bold text-amber-600 tracking-wider">
            Key Features
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
            Everything You Need for a Relaxing Stay
          </h2>
        </div>

        {/* 8 Clean Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {propertyData.keyHighlights.map((item, idx) => {
            const Icon = iconMap[item.icon] || Waves;
            return (
              <div 
                key={idx}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-amber-400 hover:bg-amber-50/30 transition-all text-center group"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-amber-600 mx-auto mb-2.5 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">
                  {item.title}
                </h3>
                <p className="text-[11px] text-slate-500 line-clamp-1">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
