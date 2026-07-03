import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, PHONES } from "../data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-maroon/10 bg-cream/80 backdrop-blur-xl">
        <div className="container-x flex h-[70px] items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5">
            <img src="/logo.png" alt="" className="h-12 w-12 rounded-full object-contain" />
            <span className="leading-tight">
              <span className="block font-display text-lg text-maroon-dark sm:text-xl">
                राजमाता जिजाऊ अकॅडमी
              </span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-saffron">
                MATHEMATICS • वसमत
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative py-1 text-[15px] font-semibold text-brown transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-saffron after:to-gold after:transition-all after:duration-300 hover:text-maroon hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`tel:+91${PHONES[0]}`}
              className="btn hidden bg-maroon text-gold-light hover:-translate-y-0.5 md:inline-flex"
            >
              <Phone size={17} /> कॉल करा
            </a>
            <a href="#contact" className="btn btn-primary px-5">
              प्रवेश घ्या
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="मेनू"
              className="grid h-11 w-11 place-items-center rounded-xl text-maroon lg:hidden"
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[70px] z-40 border-b border-maroon/10 bg-cream-light px-6 py-4 shadow-2xl shadow-maroon/20 lg:hidden"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-dashed border-maroon/10 py-3.5 text-[17px] font-bold text-maroon-dark last:border-0"
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="toran" />
    </>
  );
}
