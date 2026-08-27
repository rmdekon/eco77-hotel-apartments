import React, { useState, useMemo } from 'react';
import { 
  Calendar as CalendarIcon, 
  Users, 
  BedDouble, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { propertyData } from '../data/propertyData';
import { formatPrice } from '../utils/formatters';

export default function BookingBar({ currency, onOpenBookingModal, selectedAptId, setSelectedAptId }) {
  // Dates setup
  const getInitialDates = () => {
    const today = new Date();
    const checkInDate = new Date(today);
    checkInDate.setDate(today.getDate() + 1);
    
    const checkOutDate = new Date(today);
    checkOutDate.setDate(today.getDate() + 4); // 3 nights default
    
    return {
      in: checkInDate.toISOString().split('T')[0],
      out: checkOutDate.toISOString().split('T')[0]
    };
  };

  const initial = getInitialDates();
  const [checkIn, setCheckIn] = useState(initial.in);
  const [checkOut, setCheckOut] = useState(initial.out);
  const [guests, setGuests] = useState('2');

  // Compute nights
  const totalNights = useMemo(() => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  }, [checkIn, checkOut]);

  // Selected apartment
  const currentApartment = useMemo(() => {
    return propertyData.apartments.find(a => a.id === selectedAptId) || propertyData.apartments[0];
  }, [selectedAptId]);

  const baseRateUSD = currentApartment.priceUSD;
  const rawSubtotalUSD = baseRateUSD * totalNights;
  const grandTotalUSD = rawSubtotalUSD;

  return (
    <div className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 mb-14">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-5 sm:p-6">
        
        {/* Simple Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100 text-xs">
          <span className="font-bold text-slate-800 text-sm">
            Check Availability & Rates
          </span>
          <div className="flex items-center gap-1.5 text-emerald-600 font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Free Cancellation • Best Rate Guarantee</span>
          </div>
        </div>

        {/* 4 Clean Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Suite Selector */}
          <div>
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1 mb-1.5">
              <BedDouble className="w-3.5 h-3.5 text-amber-600" />
              <span>Apartment</span>
            </label>
            <select
              value={selectedAptId}
              onChange={(e) => setSelectedAptId(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:border-amber-500 focus:bg-white"
            >
              {propertyData.apartments.map((apt) => (
                <option key={apt.id} value={apt.id}>
                  {apt.title}
                </option>
              ))}
            </select>
          </div>

          {/* Check-in */}
          <div>
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1 mb-1.5">
              <CalendarIcon className="w-3.5 h-3.5 text-amber-600" />
              <span>Check-in Date</span>
            </label>
            <input
              type="date"
              value={checkIn}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-amber-500 focus:bg-white"
            />
          </div>

          {/* Check-out */}
          <div>
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1 mb-1.5">
              <CalendarIcon className="w-3.5 h-3.5 text-amber-600" />
              <span>Check-out Date ({totalNights} nts)</span>
            </label>
            <input
              type="date"
              value={checkOut}
              min={checkIn || new Date().toISOString().split('T')[0]}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-amber-500 focus:bg-white"
            />
          </div>

          {/* Guests */}
          <div>
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1 mb-1.5">
              <Users className="w-3.5 h-3.5 text-amber-600" />
              <span>Guests</span>
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:border-amber-500 focus:bg-white"
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
            </select>
          </div>
        </div>

        {/* Bottom Total & Single CTA */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-500 font-medium">Estimated Total ({totalNights} nights):</span>
            <div className="text-2xl font-extrabold text-slate-900 font-display">
              {formatPrice(grandTotalUSD, currency)}
            </div>
          </div>

          <button
            onClick={() => onOpenBookingModal({
              apartmentId: selectedAptId,
              checkIn,
              checkOut,
              guests,
              totalNights,
              totalUSD: grandTotalUSD
            })}
            className="w-full sm:w-auto gold-btn px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-amber-500/20"
          >
            <span>Book a Stay</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
