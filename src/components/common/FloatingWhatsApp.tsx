import React from "react";
import { BUSINESS } from "../../data/business";
import { WhatsAppIcon } from "./Icons";

export interface FloatingWhatsAppProps {
  whatsappUrl?: string;
  ariaLabel?: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  whatsappUrl = `https://wa.me/${BUSINESS.whatsappClean}?text=Hi%203M%20Car%20Care%20OMR,%20can%20I%20get%20more%20info%20on%20the%20services%3F`,
  ariaLabel = `Chat on WhatsApp (${BUSINESS.whatsapp})`,
}) => {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] rounded-full shadow-2xl shadow-black/50 hover:scale-110 active:scale-95 transition-all duration-300 group select-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
      aria-label={ariaLabel}
    >
      <WhatsAppIcon className="w-7 h-7 fill-white transition-transform duration-300 group-hover:scale-105" />
    </a>
  );
};
