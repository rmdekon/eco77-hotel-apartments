import React from 'react';
import { Phone, MapPin, ArrowUp } from 'lucide-react';
import { propertyData } from '../data/propertyData';

export default function Footer({ onOpenBookingModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 text-xs">
      
      {/* Top Banner */}
      <div className="border-b border-slate-800 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="text-xl font-bold text-white font-display">
              Ready to Book Your Stay at Eco77?
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Best rate guarantee • 1-Bedroom serviced suites in Accra
            </p>
          </div>

          <button
            onClick={onOpenBookingModal}
            className="gold-btn px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow"
          >
            Book a Stay
          </button>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <img src="/images/logo.jpg" alt="Eco77" className="w-8 h-8 rounded border border-amber-500/40" />
              <span className="text-base font-bold text-white font-display">
                Eco77 Hotel Apartments
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Luxury serviced 1-bedroom apartments with private pool, full kitchen & in-unit laundry in Accra, Ghana.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase font-bold text-white tracking-wider">Quick Links</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li><a href="#overview" className="hover:text-amber-400">Overview</a></li>
              <li><a href="#apartments" className="hover:text-amber-400">Apartments & Rates</a></li>
              <li><a href="#amenities" className="hover:text-amber-400">Amenities</a></li>
              <li><a href="#gallery" className="hover:text-amber-400">Gallery</a></li>
              <li><a href="#location" className="hover:text-amber-400">Location</a></li>
            </ul>
          </div>

          {/* Proximity */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase font-bold text-white tracking-wider">Proximity</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>✈️ Kotoka Airport: <strong>10 km</strong></li>
              <li>🛍️ East Legon Mall: <strong>5.5 km</strong></li>
              <li>🍽️ Adjiringano: <strong>3 km</strong></li>
              <li>🏛️ Dubois Centre: <strong>15 km</strong></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase font-bold text-white tracking-wider">Contact</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <a href={`tel:${propertyData.phoneRaw}`} className="hover:text-white font-medium">{propertyData.phone}</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>Ashale Botwe, Nmai Dzorn Adjiringano Rd, Accra</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar with "Developed by Detech Inc." */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <p>© {new Date().getFullYear()} Eco77 Hotel Apartments. All rights reserved.</p>
          
          <div className="font-semibold text-amber-400/90 tracking-wide">
            Developed by Detech Inc.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-slate-400 hover:text-white"
          >
            <span>Top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>

      </div>
    </footer>
  );
}
