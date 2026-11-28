import { BUSINESS_INFO } from '../data/products';

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export function generateOrderReference() {
  const now = new Date();
  const yymm = `${String(now.getFullYear()).slice(-2)}${String(now.getMonth() + 1).padStart(2, '0')}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `TB-${yymm}-${rand}`;
}

export function buildWhatsAppLink(customMessage = '') {
  if (!customMessage) return BUSINESS_INFO.whatsappUrl;
  const encoded = encodeURIComponent(customMessage);
  return `https://api.whatsapp.com/send/?phone=918925190050&text=${encoded}&type=phone_number&app_absent=0`;
}
