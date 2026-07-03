import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "../data/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-gradient-to-b from-cream to-cream-dark py-16 lg:py-20">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="पालक व विद्यार्थी म्हणतात…"
            title={
              <>
                विश्वासाचे <span className="text-grad">शब्द</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.tag} delay={i * 0.1}>
              <div className="relative h-full rounded-3xl border border-maroon/10 bg-white p-7 shadow-lg shadow-maroon/10">
                <Quote
                  size={44}
                  aria-hidden
                  className="absolute right-5 top-5 rotate-180 text-gold/40"
                  fill="currentColor"
                  strokeWidth={0}
                />
                <div className="mb-3 flex gap-1 text-saffron-light">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={15} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="text-[15px] leading-relaxed text-brown">{t.text}</p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-saffron to-gold text-[17px] font-extrabold text-white">
                    {t.initial}
                  </span>
                  <span>
                    <b className="block text-[15px] text-maroon-dark">{t.who}</b>
                    <small className="text-muted">{t.tag}</small>
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
