import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Menu, 
  X, 
  Calendar, 
  Globe, 
  ChevronDown
} from 'lucide-react';
import { propertyData } from '../data/propertyData';

export default function Navbar({ currency, setCurrency, onOpenBookingModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Overview', href: '#overview' },
    { label: 'Apartments', href: '#apartments' },
    { label: 'Amenities', href: '#amenities' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Location', href: '#location' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-amber-600 text-white text-xs py-1.5 px-4 font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold">Eco77 Hotel Apartments:</span>
            <span>Luxury 1-Bedroom Serviced Apartments in Accra</span>
          </div>
          <a 
            href={`tel:${propertyData.phoneRaw}`} 
            className="flex items-center gap-1.5 hover:underline font-semibold"
          >
            <Phone className="w-3 h-3" />
            <span>{propertyData.phone}</span>
          </a>
        </div>
      </div>

      {/* Main Light Sticky Navbar */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm py-3' 
            : 'bg-white border-b border-slate-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo & Brand Name */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg overflow-hidden border border-amber-500/40 p-0.5 bg-slate-900 shadow-sm">
              <img 
                src="/images/logo.jpg" 
                alt="Eco77 Logo" 
                className="w-full h-full object-cover rounded"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-xl font-bold tracking-tight font-display text-slate-900">
                  ECO <span className="text-amber-600">77</span>
                </span>
                <span className="text-[10px] uppercase font-bold bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.5 rounded">
                  Accra
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium -mt-0.5">
                Hotel Apartments
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-amber-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Area: Currency + Single "Book a Stay" CTA */}
          <div className="hidden md:flex items-center gap-3">
            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors"
                title="Change Currency"
              >
                <Globe className="w-3.5 h-3.5 text-amber-600" />
                <span>{propertyData.pricing.currencies[currency]?.symbol || '$'} {currency}</span>
                <ChevronDown className="w-3 h-3 text-slate-500" />
              </button>

              {currencyDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-36 bg-white border border-slate-200 rounded-xl shadow-xl py-1 z-50 animate-in fade-in duration-150"
                  onMouseLeave={() => setCurrencyDropdownOpen(false)}
                >
                  {Object.keys(propertyData.pricing.currencies).map((code) => (
                    <button
                      key={code}
                      onClick={() => {
                        setCurrency(code);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between transition-colors ${
                        currency === code 
                          ? 'bg-amber-50 text-amber-700 font-bold' 
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{propertyData.pricing.currencies[code].label}</span>
                      {currency === code && <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Clean Book a Stay Button */}
            <button
              onClick={() => onOpenBookingModal()}
              className="gold-btn px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide flex items-center gap-1.5 uppercase shadow-md transition-all"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book a Stay</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => onOpenBookingModal()}
              className="gold-btn px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3">
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg bg-slate-50 text-sm font-semibold text-slate-700 hover:text-amber-600 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-semibold text-slate-500">Currency:</span>
              <div className="flex gap-1.5">
                {Object.keys(propertyData.pricing.currencies).map((code) => (
                  <button
                    key={code}
                    onClick={() => setCurrency(code)}
                    className={`px-2.5 py-1 text-xs rounded-lg font-bold ${
                      currency === code 
                        ? 'bg-amber-600 text-white' 
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBookingModal();
                }}
                className="w-full gold-btn py-3 rounded-xl text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Stay</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
