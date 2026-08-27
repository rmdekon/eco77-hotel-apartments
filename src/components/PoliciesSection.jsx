import React from 'react';
import { 
  Clock, 
  ShieldCheck, 
  Ban, 
  Dog, 
  VolumeX, 
  UserCheck 
} from 'lucide-react';
import { propertyData } from '../data/propertyData';

export default function PoliciesSection() {
  const iconMap = [Clock, ShieldCheck, Ban, VolumeX, Dog, UserCheck];

  return (
    <section id="policies" className="py-16 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs uppercase font-bold text-amber-600 tracking-wider">
            House Rules
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
            Property Policies
          </h2>
        </div>

        {/* 6 Clean Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {propertyData.policies.map((p, idx) => {
            const Icon = iconMap[idx] || ShieldCheck;
            return (
              <div key={idx} className="p-4 rounded-xl bg-white border border-slate-200 text-center space-y-1.5 shadow-sm">
                <Icon className="w-5 h-5 text-amber-600 mx-auto" />
                <h3 className="text-xs font-bold text-slate-900">{p.title}</h3>
                <p className="text-[11px] text-slate-500 leading-snug">{p.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
