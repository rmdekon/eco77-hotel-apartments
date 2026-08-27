import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { propertyData } from '../data/propertyData';

export default function WhatsAppFloatingButton() {
  const [isOpen, setIsOpen] = useState(true);
  const [customInquiry, setCustomInquiry] = useState('');

  const getWhatsAppUrl = () => {
    const text = customInquiry 
      ? `Hello Eco77, kindly assist me in ${customInquiry}` 
      : `Hello Eco77, kindly assist me in booking an apartment / inquiring about my stay.`;
    return `https://wa.me/${propertyData.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-2">
      {/* Speech bubble card */}
      {isOpen && (
        <div className="relative p-3.5 bg-white border border-emerald-500/40 rounded-2xl shadow-xl max-w-xs text-xs text-slate-800 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 p-0.5"
            aria-label="Close"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-bold text-emerald-700">Eco77 Host Online</span>
          </div>
          
          <p className="text-[11px] text-slate-600 mb-2">
            "Hello Eco77, kindly assist me in..."
          </p>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-sm transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      )}

      {/* Floating Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 p-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-900/20 transition-all duration-200 hover:scale-105 border border-white"
        aria-label="Chat with Eco77 on WhatsApp"
        title="Chat with Eco77"
      >
        <MessageSquare className="w-5 h-5 fill-white text-emerald-600" />
        <span className="text-xs font-bold tracking-wide pr-1">
          Eco77 Host
        </span>
      </a>
    </div>
  );
}
