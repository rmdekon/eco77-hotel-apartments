import React, { useState } from 'react';
import { 
  Bed, 
  Bath, 
  Maximize2, 
  Users, 
  Check, 
  ChevronLeft, 
  ChevronRight, 
  Calendar,
  Eye,
  X
} from 'lucide-react';
import { propertyData } from '../data/propertyData';
import { formatPrice } from '../utils/formatters';

export default function ApartmentsSection({ currency, onOpenBookingModal, onSelectApartment }) {
  const [activeImageIndex, setActiveImageIndex] = useState({
    'deluxe-1bed': 0,
    'executive-wood-suite': 0
  });

  const [selectedApartmentForModal, setSelectedApartmentForModal] = useState(null);

  const nextImg = (aptId, max) => {
    setActiveImageIndex(prev => ({
      ...prev,
      [aptId]: (prev[aptId] + 1) % max
    }));
  };

  const prevImg = (aptId, max) => {
    setActiveImageIndex(prev => ({
      ...prev,
      [aptId]: (prev[aptId] - 1 + max) % max
    }));
  };

  return (
    <section id="apartments" className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs uppercase font-bold text-amber-600 tracking-wider">
            Suites & Accommodation
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
            Our 1-Bedroom Serviced Apartments
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Fully furnished with private pool access, full kitchen, in-unit washing machine, and private balcony.
          </p>
        </div>

        {/* Apartments Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {propertyData.apartments.map((apt) => {
            const currentImgIdx = activeImageIndex[apt.id] || 0;
            const currentImgSrc = apt.gallery[currentImgIdx] || apt.image;

            return (
              <div 
                key={apt.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Photo Carousel */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden group">
                  <img 
                    src={currentImgSrc} 
                    alt={apt.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Badge */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase bg-amber-600 text-white shadow">
                      {apt.badge}
                    </span>
                  </div>

                  {/* Price Tag Overlay */}
                  <div className="absolute bottom-3.5 right-3.5 z-10 bg-white/95 backdrop-blur-md border border-slate-200 px-3 py-1.5 rounded-xl shadow-md">
                    <span className="text-base sm:text-lg font-bold text-slate-900 font-display">
                      {formatPrice(apt.priceUSD, currency)}
                    </span>
                    <span className="text-xs text-slate-500"> / night</span>
                  </div>

                  {/* Carousel Controls */}
                  {apt.gallery.length > 1 && (
                    <>
                      <button
                        onClick={(e) => { e.stopPropagation(); prevImg(apt.id, apt.gallery.length); }}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 text-slate-800 shadow hover:bg-white transition-colors"
                        aria-label="Previous"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); nextImg(apt.id, apt.gallery.length); }}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 text-slate-800 shadow hover:bg-white transition-colors"
                        aria-label="Next"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Content Area */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                  
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-display">
                        {apt.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1">
                        {apt.tagline}
                      </p>
                    </div>

                    {/* Key Specs Row */}
                    <div className="grid grid-cols-4 gap-2 py-2 border-y border-slate-100 text-center text-xs">
                      <div className="p-2 bg-slate-50 rounded-lg">
                        <Bed className="w-3.5 h-3.5 text-amber-600 mx-auto mb-0.5" />
                        <span className="text-[11px] font-semibold text-slate-700 block truncate">{apt.bed}</span>
                      </div>
                      <div className="p-2 bg-slate-50 rounded-lg">
                        <Bath className="w-3.5 h-3.5 text-cyan-600 mx-auto mb-0.5" />
                        <span className="text-[11px] font-semibold text-slate-700 block truncate">{apt.bath}</span>
                      </div>
                      <div className="p-2 bg-slate-50 rounded-lg">
                        <Users className="w-3.5 h-3.5 text-emerald-600 mx-auto mb-0.5" />
                        <span className="text-[11px] font-semibold text-slate-700 block truncate">{apt.capacity}</span>
                      </div>
                      <div className="p-2 bg-slate-50 rounded-lg">
                        <Maximize2 className="w-3.5 h-3.5 text-indigo-600 mx-auto mb-0.5" />
                        <span className="text-[11px] font-semibold text-slate-700 block truncate">{apt.size}</span>
                      </div>
                    </div>

                    {/* Features List */}
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {apt.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions Row with Single Clean "Book a Stay" CTA */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      onClick={() => setSelectedApartmentForModal(apt)}
                      className="text-xs font-semibold text-slate-600 hover:text-amber-600 flex items-center gap-1 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-amber-600" />
                      <span>View Details</span>
                    </button>

                    <button
                      onClick={() => {
                        onSelectApartment(apt.id);
                        onOpenBookingModal({ apartmentId: apt.id });
                      }}
                      className="gold-btn px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Book a Stay</span>
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Details Modal */}
      {selectedApartmentForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl relative">
            <button
              onClick={() => setSelectedApartmentForModal(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-slate-900 font-display">
              {selectedApartmentForModal.title}
            </h3>

            <div className="rounded-xl overflow-hidden h-48 w-full">
              <img
                src={selectedApartmentForModal.image}
                alt={selectedApartmentForModal.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <h4 className="font-bold text-slate-900">Included Amenities:</h4>
              <ul className="space-y-1.5">
                {selectedApartmentForModal.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="font-bold text-slate-900">
                {formatPrice(selectedApartmentForModal.priceUSD, currency)} / night
              </span>
              <button
                onClick={() => {
                  const id = selectedApartmentForModal.id;
                  setSelectedApartmentForModal(null);
                  onSelectApartment(id);
                  onOpenBookingModal({ apartmentId: id });
                }}
                className="gold-btn px-5 py-2.5 rounded-xl text-xs font-bold uppercase"
              >
                Book a Stay
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
