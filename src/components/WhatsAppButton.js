import React from 'react';
import { MessageCircle } from 'lucide-react';
const WhatsAppButton = () => (
  <a href="https://wa.me/918847518402?text=Hello%20Shree%20Radhe%20Engineers%2C%20I%20need%20a%20quotation." target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
    className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-green-600 px-4 py-3 font-semibold text-white shadow-lg hover:bg-green-700">
    <MessageCircle className="h-5 w-5" /><span className="hidden sm:inline">WhatsApp</span>
  </a>
);
export default WhatsAppButton;
