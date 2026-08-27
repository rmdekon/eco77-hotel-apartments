import React, { useState, useMemo } from 'react';
import { 
  X, 
  Check, 
  Calendar, 
  Users, 
  BedDouble, 
  CheckCircle2,
  Printer,
  ArrowRight
} from 'lucide-react';
import { propertyData } from '../data/propertyData';
import { formatPrice, generateWhatsAppBookingLink } from '../utils/formatters';

export default function BookingModal({ isOpen, onClose, initialData = {}, currency }) {
  if (!isOpen) return null;

  const today = new Date();
  const defaultCheckIn = initialData.checkIn || new Date(today.setDate(today.getDate() + 1)).toISOString().split('T')[0];
  const defaultCheckOut = initialData.checkOut || new Date(today.setDate(today.getDate() + 3)).toISOString().split('T')[0];

  const [apartmentId, setApartmentId] = useState(initialData.apartmentId || 'deluxe-1bed');
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [guests, setGuests] = useState(initialData.guests || '2');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  
  const [step, setStep] = useState(1);
  const [reservationCode, setReservationCode] = useState('');

  const currentApartment = useMemo(() => {
    return propertyData.apartments.find(a => a.id === apartmentId) || propertyData.apartments[0];
  }, [apartmentId]);

  const totalNights = useMemo(() => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const baseRate = currentApartment.priceUSD;
  const totalUSD = baseRate * totalNights;

  const handleConfirm = (e) => {
    e.preventDefault();
    const code = 'ECO-' + Math.floor(100000 + Math.random() * 900000);
    setReservationCode(code);
    setStep(2);
  };

  const whatsappUrl = generateWhatsAppBookingLink({
    checkIn,
    checkOut,
    guests: `${guests} Guests`,
    apartmentTitle: currentApartment.title,
    totalNights,
    totalPriceFormatted: formatPrice(totalUSD, currency),
    customerName: guestName
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 space-y-5 shadow-2xl my-auto">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 1 ? (
          <div>
            <div className="mb-4">
              <h2 className="text-xl font-bold text-slate-900 font-display">
                Book a Stay at Eco77
              </h2>
              <p className="text-xs text-slate-500">
                Ashale Botwe, Adjiringano Road • Accra, Ghana
              </p>
            </div>

            <form onSubmit={handleConfirm} className="space-y-3.5 text-xs">
              
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Apartment</label>
                <select
                  value={apartmentId}
                  onChange={(e) => setApartmentId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-800 focus:outline-none focus:border-amber-500"
                >
                  {propertyData.apartments.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.title} ({formatPrice(a.priceUSD, currency)}/nt)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Check-in</label>
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Check-out ({totalNights} nts)</label>
                  <input
                    type="date"
                    required
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Guests</label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-amber-500"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+233 50 123 4567"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kwame Mensah"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Price summary */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
                <span className="font-semibold text-slate-600">Total for {totalNights} nights:</span>
                <span className="text-lg font-bold text-slate-900 font-display">
                  {formatPrice(totalUSD, currency)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full gold-btn py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
              >
                <span>Confirm & Generate Voucher</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-4 text-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            
            <div>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                Reservation Voucher
              </h3>
              <p className="text-xs text-slate-500">
                Reference Code: <strong className="text-amber-600 font-mono">{reservationCode}</strong>
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Guest Name:</span>
                <span className="font-bold text-slate-900">{guestName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Apartment:</span>
                <span className="font-bold text-slate-900">{currentApartment.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Dates:</span>
                <span className="font-bold text-slate-900">{checkIn} to {checkOut} ({totalNights} nights)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Price:</span>
                <span className="font-bold text-emerald-600">{formatPrice(totalUSD, currency)}</span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>Print</span>
              </button>

              <button
                onClick={onClose}
                className="flex-1 gold-btn py-2.5 px-3 rounded-xl text-xs font-bold uppercase"
              >
                Done
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
