import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { COMPANY } from '../data/companyData';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={COMPANY.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.4 }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#1E3A2F] px-4 py-3 text-xs font-semibold text-[#FAF8F5] shadow-[0_12px_28px_-10px_rgba(30,58,47,0.55)] transition hover:bg-[#162b23]"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-4 w-4 text-[#E5C287]" />
      <span className="hidden sm:inline">WhatsApp</span>
    </motion.a>
  );
}
