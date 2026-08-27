# 🇬🇭 Eco77 Hotel Apartments — Website & Direct Booking Portal

Luxury Serviced Apartments & Airbnb in **Ashale Botwe, Nmai Dzorn Adjiringano Road, Accra, Ghana**.

---

## 🚀 Quick Start (Run Locally)

### 1. Prerequisites
Make sure you have **Node.js** (v18 or higher) installed on your machine.
- Check Node.js version: `node -v`

### 2. Installation
Open your terminal in the unzipped folder and run:
```bash
npm install
```

### 3. Start Local Development Server
```bash
npm run dev
```
Open your browser and navigate to:
```
http://localhost:5173
```

### 4. Build for Production
To create an optimized production build:
```bash
npm run build
```
To test the production build locally:
```bash
npm run preview
```

---

## ⚡ How to Deploy on Vercel

### Method 1: Deploy via GitHub (Recommended)
1. Initialize a git repo and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit for Eco77 Hotel Apartments"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/eco77-site.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) and log in.
3. Click **"Add New..."** → **"Project"**.
4. Import your `eco77-site` GitHub repository.
5. Vercel will automatically detect **Vite**:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Click **Deploy**. Your site will be live on a `*.vercel.app` domain in seconds!

### Method 2: Deploy via Vercel CLI (Direct from Terminal)
1. Install Vercel CLI globally (if not already installed):
   ```bash
   npm install -g vercel
   ```
2. From the project directory, run:
   ```bash
   vercel
   ```
3. Follow the simple prompts (accept defaults).
4. For production release:
   ```bash
   vercel --prod
   ```

---

## 📂 Project Structure

```
eco77-site/
├── public/
│   └── images/              # High-res property photos, aerial drone shots, logo
├── src/
│   ├── components/
│   │   ├── Navbar.jsx               # Navigation, currency switcher, quick WhatsApp
│   │   ├── HeroSection.jsx          # Luxury hero carousel with live Accra time & WhatsApp CTA
│   │   ├── BookingBar.jsx           # Live date & price calculator with WhatsApp in-link
│   │   ├── QuickHighlights.jsx      # 8 key amenities (Pool, Washer, Kitchen, Wi-Fi, etc.)
│   │   ├── ApartmentsSection.jsx    # Room showcases & detailed specs modal
│   │   ├── AmenitiesSection.jsx     # Categorized facility amenities
│   │   ├── GallerySection.jsx       # Lightbox photo gallery
│   │   ├── LocationSection.jsx      # Distances (Airport 10km, Dubois 15km, etc.)
│   │   ├── PoliciesSection.jsx      # 18+ check-in, free cancellation, smoke-free
│   │   ├── ReviewsSection.jsx       # Guest reviews & review submit modal
│   │   ├── FaqSection.jsx           # Expandable FAQ accordion
│   │   ├── ContactSection.jsx       # WhatsApp booking inquiry form
│   │   ├── BookingModal.jsx         # Voucher generator & printable card
│   │   ├── WhatsAppFloatingButton.jsx # 24/7 floating WhatsApp concierge
│   │   └── Footer.jsx               # Brand footer & quick links
│   ├── data/
│   │   └── propertyData.js          # Property text, prices, policies, and photos
│   ├── utils/
│   │   └── formatters.js            # Currency & dynamic WhatsApp message generator
│   ├── App.jsx                      # Main application container
│   ├── index.css                    # Tailwind CSS v4 & custom luxury styling
│   └── main.jsx                     # React entry point
├── index.html                       # HTML5 template with SEO & fonts
├── package.json                     # Dependencies & scripts
├── vercel.json                      # Vercel SPA routing configuration
└── vite.config.js                   # Vite configuration
```

---

## ⚙️ Customization (Updating Phone Numbers or Rates)

To update phone numbers, pricing, or room details:
* Open `src/data/propertyData.js`
* Change `phone`, `whatsappNumber`, or `pricing.basePriceUSD`
* Changes reflect across all buttons and calculators immediately.

---

© Eco77 Hotel Apartments • Ashale Botwe, Nmai Dzorn Adjiringano Road, Accra, Ghana.
