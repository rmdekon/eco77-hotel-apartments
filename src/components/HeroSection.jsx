import React, { useState, useEffect } from 'react';
import { 
  Star, 
  MapPin, 
  Waves, 
  CookingPot, 
  Shirt, 
  Wifi, 
  Car, 
  Clock, 
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Calendar
} from 'lucide-react';
import { propertyData } from '../data/propertyData';
import { formatPrice } from '../utils/formatters';

export default function HeroSection({ currency, onOpenBookingModal }) {
  const slides = [
    {
      image: '/images/bedroom-master-hires.jpg',
      title: 'Comfortable Luxury Living',
      subtitle: 'Modern 1-bedroom serviced suites in Ashale Botwe, Adjiringano.',
    },
    {
      image: '/images/living-kitchen-hires.jpg',
      title: 'Full Kitchen & In-Unit Laundry',
      subtitle: 'Equipped with cooktop, washer, fridge, microwave and living lounge.',
    },
    {
      image: '/images/building-night.jpg',
      title: 'Architectural Elegance',
      subtitle: 'Gated modern residence with private pool and 24/7 security.',
    },
    {
      image: '/images/lobby-lounge.jpg',
      title: 'Grand Reception & Lounge',
      subtitle: 'Attentive private host hospitality in Accra.',
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section id="overview" className="relative min-h-[85vh] sm:min-h-[88vh] flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, idx) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center"
            />
            {/* Elegant Soft Dark Overlay to ensure clean light text readability on top */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/45 to-slate-950/30" />
            <div className="absolute inset-0 bg-slate-950/20" />
          </div>
        ))}
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-white space-y-6">
        
        {/* Rating Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold shadow-lg">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>{propertyData.rating} Rating (48 Reviews)</span>
          <span className="text-white/60">•</span>
          <span>Accra, Ghana</span>
        </div>

        {/* Headline */}
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight font-display drop-shadow-md">
            Eco77 Hotel Apartments
          </h1>

          <p className="text-base sm:text-xl text-slate-100 font-normal max-w-2xl mx-auto drop-shadow leading-relaxed">
            Modern 1-bedroom serviced apartments with a <strong className="text-amber-300">private pool</strong>, <strong className="text-amber-300">full kitchen & washing machine</strong> on Ashale Botwe, Adjiringano Road.
          </p>
        </div>

        {/* 4 Clean Visual Highlights */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-xs font-semibold text-white border border-white/10">
            <Waves className="w-3.5 h-3.5 text-cyan-400" /> Private Pool
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-xs font-semibold text-white border border-white/10">
            <CookingPot className="w-3.5 h-3.5 text-amber-400" /> Kitchen & Washer
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-xs font-semibold text-white border border-white/10">
            <Wifi className="w-3.5 h-3.5 text-emerald-400" /> Fast Free Wi-Fi
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-xs font-semibold text-white border border-white/10">
            <Car className="w-3.5 h-3.5 text-blue-400" /> Free Gated Parking
          </span>
        </div>

        {/* Clean Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
          <button
            onClick={() => onOpenBookingModal()}
            className="gold-btn px-8 py-3.5 rounded-xl text-sm font-bold tracking-wide uppercase shadow-xl hover:scale-105 transition-all flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book a Stay</span>
          </button>

          <a
            href="#apartments"
            className="px-6 py-3.5 rounded-xl bg-white/90 hover:bg-white text-slate-900 font-bold text-sm tracking-wide shadow-lg backdrop-blur-md transition-all hover:scale-105"
          >
            View Suites & Rates
          </a>
        </div>

        {/* Nightly price note */}
        <p className="text-xs text-slate-200 pt-1 font-medium">
          Rates from <strong className="text-amber-300">{formatPrice(propertyData.pricing.basePriceUSD, currency)}</strong> / night • Free Cancellation
        </p>
      </div>

      {/* Carousel Controls */}
      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
        <button
          onClick={prevSlide}
          aria-label="Previous image"
          className="p-2 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Next image"
          className="p-2 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
