export const propertyData = {
  name: "Eco77 Hotel Apartments",
  shortName: "Eco77",
  tagline: "Luxury Serviced Apartments in Accra",
  locationName: "Accra, Ghana",
  address: "Ashale Botwe, Nmai Dzorn Adjiringano Road, Accra, Ghana",
  phone: "+233 55 678 5158",
  phoneRaw: "+233556785158",
  whatsappNumber: "233556785158",
  rating: 4.95,
  reviewsCount: 48,
  
  pricing: {
    basePriceUSD: 75,
    currencies: {
      USD: { symbol: "$", rate: 1, label: "USD ($)" },
      GHS: { symbol: "GH₵", rate: 15.3, label: "GHS (GH₵)" },
      EUR: { symbol: "€", rate: 0.92, label: "EUR (€)" },
      GBP: { symbol: "£", rate: 0.79, label: "GBP (£)" },
    },
  },

  keyHighlights: [
    { icon: "Waves", title: "Private Pool", desc: "Refreshing swimming pool & terrace" },
    { icon: "CookingPot", title: "Full Kitchen", desc: "Cooktop, fridge, microwave & cookware" },
    { icon: "Shirt", title: "Washing Machine", desc: "In-unit laundry in every apartment" },
    { icon: "Wifi", title: "Fast Free Wi-Fi", desc: "High-speed internet throughout" },
    { icon: "Car", title: "Free Parking", desc: "Secure on-site private parking" },
    { icon: "Wind", title: "Air Conditioning", desc: "Split AC in living room & bedroom" },
    { icon: "ShieldCheck", title: "24/7 Security", desc: "Gated entry with on-site security" },
    { icon: "Building", title: "Private Balcony", desc: "Panoramic neighborhood & city views" },
  ],

  apartments: [
    {
      id: "deluxe-1bed",
      title: "One-Bedroom Luxury Apartment",
      badge: "Popular Choice",
      tagline: "Modern 1-bedroom apartment with private pool access, full kitchen & balcony",
      image: "/images/living-kitchen-hires.jpg",
      gallery: [
        "/images/living-kitchen-hires.jpg",
        "/images/bedroom-master-hires.jpg",
        "/images/living-room-hires.jpg",
        "/images/building-night.jpg",
        "/images/lobby-lounge.jpg"
      ],
      priceUSD: 75,
      capacity: "2 Guests",
      bed: "1 Full / Queen Bed",
      bath: "1 Modern Bathroom",
      size: "65 m²",
      features: [
        "1 Private Master Bedroom with Full Bed",
        "Fully equipped kitchen with washing machine",
        "Private swimming pool & balcony",
        "Split air conditioning & 50\" Smart TV",
        "High-speed Wi-Fi & free private parking"
      ]
    },
    {
      id: "executive-wood-suite",
      title: "Executive One-Bedroom Wood Suite",
      badge: "Executive Design",
      tagline: "Warm wood-paneled feature wall, chandelier & luxury bedding",
      image: "/images/bedroom-wood-suite.jpg",
      gallery: [
        "/images/bedroom-wood-suite.jpg",
        "/images/living-room-hires.jpg",
        "/images/living-kitchen-hires.jpg",
        "/images/building-rooftop.jpg"
      ],
      priceUSD: 85,
      capacity: "2 Guests",
      bed: "1 King / Full Bed",
      bath: "1 Modern Bathroom",
      size: "70 m²",
      features: [
        "Natural wood slat feature wall",
        "Crystal chandelier & ambient lighting",
        "Full kitchen with in-unit washer",
        "Pool access, balcony & split AC",
        "High-speed Wi-Fi & dedicated parking"
      ]
    }
  ],

  landmarks: [
    { name: "Kotoka International Airport (ACC)", distance: "10 km", time: "15 min drive", icon: "Plane" },
    { name: "East Legon / A&C Mall", distance: "5.5 km", time: "10 min drive", icon: "ShoppingBag" },
    { name: "Adjiringano Dining Strip", distance: "3 km", time: "5 min drive", icon: "Utensils" },
    { name: "Dubois Centre for Panafrican Culture", distance: "15 km", time: "20 min drive", icon: "Landmark" },
    { name: "Kwame Nkrumah Memorial Park", distance: "21 km", time: "30 min drive", icon: "TreePine" },
    { name: "Independence Arch", distance: "22 km", time: "30 min drive", icon: "Flag" },
  ],

  policies: [
    { title: "Check-in Age", desc: "Minimum age for check-in is 18 years." },
    { title: "Free Cancellation", desc: "Enjoy full flexibility with free cancellation." },
    { title: "100% Smoke-Free", desc: "Smoke-free interiors for a fresh, clean stay." },
    { title: "No Parties", desc: "Tranquil residential stay. No bachelor/bachelorette parties." },
    { title: "Pet Policy", desc: "Pets are not allowed on premises." },
    { title: "Private Host", desc: "Attentive, personalized host assistance 24/7." }
  ],

  reviews: [
    {
      author: "Kwame Mensah",
      location: "UK",
      rating: 5,
      comment: "Spotless apartment, super fast Wi-Fi, and having our own washing machine and kitchen made our stay effortless. The pool is lovely!",
      date: "August 2026"
    },
    {
      author: "Stephanie Taylor",
      location: "USA",
      rating: 5,
      comment: "Great AC, quiet location near Adjiringano and East Legon, and very secure parking. Host was responsive and helpful.",
      date: "July 2026"
    },
    {
      author: "David Osei",
      location: "Ghana / Diaspora",
      rating: 5,
      comment: "The building looks fantastic at night and the rooms are modern and comfortable. Excellent value for money.",
      date: "June 2026"
    }
  ],

  galleryImages: [
    { src: "/images/building-night.jpg", title: "Eco77 by Night", category: "Building" },
    { src: "/images/bedroom-master-hires.jpg", title: "Master Bedroom", category: "Bedrooms" },
    { src: "/images/living-kitchen-hires.jpg", title: "Living & Kitchen", category: "Living & Kitchen" },
    { src: "/images/living-room-hires.jpg", title: "Lounge Area", category: "Living & Kitchen" },
    { src: "/images/bedroom-wood-suite.jpg", title: "Wood Suite Bedroom", category: "Bedrooms" },
    { src: "/images/lobby-lounge.jpg", title: "Lobby & Reception", category: "Lobby" },
    { src: "/images/building-aerial.jpg", title: "Aerial View", category: "Building" },
    { src: "/images/building-rooftop.jpg", title: "Rooftop Terrace", category: "Building" },
  ]
};
