import React from 'react';
import { Star } from 'lucide-react';
import { propertyData } from '../data/propertyData';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs uppercase font-bold text-amber-600 tracking-wider">
            Guest Testimonials
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
            What Our Guests Say
          </h2>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {propertyData.reviews.map((rev, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="flex text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-700 italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900">{rev.author}</span>
                <span className="text-slate-500 text-[11px]">{rev.location}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
