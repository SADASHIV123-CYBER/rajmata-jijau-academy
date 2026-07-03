import { useEffect, useState } from "react";
import { ArrowUp, GraduationCap, MessageCircle, Phone } from "lucide-react";
import { PHONES, WHATSAPP_LINK } from "../data/content";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop floating actions */}
      <div className="fixed bottom-24 right-4 z-40 flex flex-col gap-3 md:bottom-6">
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="hidden h-[52px] w-[52px] place-items-center rounded-full bg-[#1FA855] text-white shadow-xl shadow-black/25 transition-transform hover:scale-110 md:grid"
        >
          <MessageCircle size={24} />
        </a>
        <a
          href={`tel:+91${PHONES[0]}`}
          aria-label="कॉल करा"
          className="hidden h-[52px] w-[52px] place-items-center rounded-full bg-saffron text-white shadow-xl shadow-black/25 transition-transform hover:scale-110 md:grid"
        >
          <Phone size={22} />
        </a>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="वर जा"
          className={`grid h-[52px] w-[52px] place-items-center rounded-full bg-maroon text-gold-light shadow-xl shadow-black/25 transition-all hover:scale-110 ${
            showTop ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <ArrowUp size={22} />
        </button>
      </div>

      {/* Mobile sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_1.25fr] gap-2 border-t border-maroon/15 bg-cream/95 p-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
        <a
          href={`tel:+91${PHONES[0]}`}
          className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-maroon/20 bg-white text-sm font-bold text-maroon"
        >
          <Phone size={17} /> Call
        </a>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-[#1FA855] text-sm font-bold text-white"
        >
          <MessageCircle size={17} /> WhatsApp
        </a>
        <a
          href="#contact"
          className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-saffron to-saffron-light text-sm font-bold text-white"
        >
          <GraduationCap size={17} /> प्रवेश घ्या
        </a>
      </div>
    </>
  );
}
