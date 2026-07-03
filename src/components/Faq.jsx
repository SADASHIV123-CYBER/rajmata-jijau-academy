import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQS } from "../data/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faqs" className="py-16 lg:py-20">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="शंका-समाधान"
            title={
              <>
                नेहमी विचारले जाणारे <span className="text-grad">प्रश्न</span>
              </>
            }
          />
        </Reveal>

        <Reveal className="mx-auto mt-9 max-w-3xl">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`mb-3.5 overflow-hidden rounded-2xl border bg-white transition-colors ${
                  isOpen ? "border-gold/70" : "border-maroon/10"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[16.5px] font-bold text-maroon-dark"
                >
                  {f.q}
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                      isOpen ? "rotate-45 bg-saffron text-white" : "bg-saffron/10 text-saffron"
                    }`}
                  >
                    <Plus size={18} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-[15px] leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
