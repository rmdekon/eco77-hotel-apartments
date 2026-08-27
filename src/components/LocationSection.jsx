import React from 'react';
import { 
  MapPin, 
  Plane, 
  ShoppingBag, 
  Utensils, 
  Landmark, 
  TreePine, 
  Flag, 
  Navigation,
  ExternalLink
} from 'lucide-react';
import { propertyData } from '../data/propertyData';

export default function LocationSection() {
  const iconMap = {
    Plane: Plane,
    ShoppingBag: ShoppingBag,
    Utensils: Utensils,
    Landmark: Landmark,
    TreePine: TreePine,
    Flag: Flag,
  };

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Eco77 Hotel Apartments, Ashale Botwe, Nmai Dzorn Adjiringano Road, Accra, Ghana')}`;

  return (
    <section id="location" className="py-16 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs uppercase font-bold text-amber-600 tracking-wider">
            Location & Proximity
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
            Strategic Location in Accra
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            <strong>{propertyData.address}</strong>
          </p>
        </div>

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Address & Google Maps button */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-amber-600 font-bold text-xs uppercase">
              <MapPin className="w-4 h-4" />
              <span>Property Address</span>
            </div>
            
            <h3 className="text-lg font-bold text-slate-900">
              {propertyData.address}
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              Quiet residential setting with swift access to East Legon, Adjiringano restaurants, and Kotoka International Airport (10 km).
            </p>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full gold-btn-outline py-2.5 rounded-xl text-xs font-bold uppercase flex items-center justify-center gap-2"
            >
              <Navigation className="w-4 h-4" />
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Distances Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {propertyData.landmarks.map((l, idx) => {
              const Icon = iconMap[l.icon] || Landmark;
              return (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-white border border-slate-200 text-amber-600">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{l.name}</h4>
                      <span className="text-[11px] text-slate-500">{l.time}</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                    {l.distance}
                  </span>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
