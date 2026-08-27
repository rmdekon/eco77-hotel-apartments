import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BookingBar from './components/BookingBar';
import QuickHighlights from './components/QuickHighlights';
import ApartmentsSection from './components/ApartmentsSection';
import AmenitiesSection from './components/AmenitiesSection';
import GallerySection from './components/GallerySection';
import LocationSection from './components/LocationSection';
import PoliciesSection from './components/PoliciesSection';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';

export default function App() {
  const [currency, setCurrency] = useState('USD');
  const [selectedAptId, setSelectedAptId] = useState('deluxe-1bed');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [modalInitialData, setModalInitialData] = useState({});

  const handleOpenBookingModal = (data = {}) => {
    setModalInitialData({
      apartmentId: selectedAptId,
      ...data
    });
    setIsBookingModalOpen(true);
  };

  const handleSelectApartment = (aptId) => {
    setSelectedAptId(aptId);
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-800 flex flex-col selection:bg-amber-100 selection:text-amber-900">
      
      {/* Light Navigation */}
      <Navbar
        currency={currency}
        setCurrency={setCurrency}
        onOpenBookingModal={() => handleOpenBookingModal()}
      />

      {/* Main Content */}
      <main className="flex-1">
        <HeroSection
          currency={currency}
          onOpenBookingModal={() => handleOpenBookingModal()}
        />

        {/* Simplified Booking & Pricing Bar */}
        <BookingBar
          currency={currency}
          selectedAptId={selectedAptId}
          setSelectedAptId={setSelectedAptId}
          onOpenBookingModal={handleOpenBookingModal}
        />

        {/* Clean 8 Key Amenities */}
        <QuickHighlights />

        {/* Suites Showcase */}
        <ApartmentsSection
          currency={currency}
          onOpenBookingModal={handleOpenBookingModal}
          onSelectApartment={handleSelectApartment}
        />

        {/* Clean Amenities Overview */}
        <AmenitiesSection />

        {/* Clean Photo Gallery & Lightbox */}
        <GallerySection />

        {/* Location & Map */}
        <LocationSection />

        {/* Property Policies */}
        <PoliciesSection />

        {/* Guest Reviews */}
        <ReviewsSection />

        {/* Contact Form */}
        <ContactSection />
      </main>

      {/* Footer with "Developed by Detech Inc." */}
      <Footer onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* Reservation Voucher Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        initialData={modalInitialData}
        currency={currency}
      />

      {/* WhatsApp Host Floating Button */}
      <WhatsAppFloatingButton />

    </div>
  );
}
