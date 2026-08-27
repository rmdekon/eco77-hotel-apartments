import { propertyData } from '../data/propertyData';

export function formatPrice(amountInUSD, currencyCode = 'USD') {
  const curr = propertyData.pricing.currencies[currencyCode] || propertyData.pricing.currencies.USD;
  const converted = amountInUSD * curr.rate;
  
  if (currencyCode === 'GHS') {
    return `GH₵ ${Math.round(converted).toLocaleString()}`;
  } else if (currencyCode === 'EUR') {
    return `€${Math.round(converted).toLocaleString()}`;
  } else if (currencyCode === 'GBP') {
    return `£${Math.round(converted).toLocaleString()}`;
  }
  return `$${Math.round(converted).toLocaleString()}`;
}

export function formatDateReadable(dateStr) {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch {
    return dateStr;
  }
}

export function generateHostWhatsAppLink(customQuery = '') {
  const text = customQuery || "Hello Eco77, kindly assist me in booking an apartment / inquiring about my stay.";
  return `https://wa.me/${propertyData.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function generateWhatsAppBookingLink({
  checkIn,
  checkOut,
  guests = '2 Guests',
  apartmentTitle = 'One-Bedroom Luxury Apartment',
  totalNights = 3,
  totalPriceFormatted = '',
  customerName = '',
}) {
  const formattedIn = formatDateReadable(checkIn) || checkIn;
  const formattedOut = formatDateReadable(checkOut) || checkOut;
  const daysText = `${totalNights} night${totalNights > 1 ? 's' : ''}`;

  let message = `Hello Eco77, kindly assist me in booking the *${apartmentTitle}* for *${daysText}* from *${formattedIn}* to *${formattedOut}* for *${guests}*.`;
  
  if (totalPriceFormatted) {
    message += ` Estimated total: ${totalPriceFormatted}.`;
  }
  if (customerName) {
    message += ` Name: ${customerName}.`;
  }
  message += ` Please confirm availability.`;

  return `https://wa.me/${propertyData.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
