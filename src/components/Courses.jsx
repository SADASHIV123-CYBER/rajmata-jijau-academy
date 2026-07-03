import { Check } from "lucide-react";
import { COURSES } from "../data/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Courses() {
  return (
    <section id="courses" className="bg-gradient-to-b from-cream to-cream-dark py-16 lg:py-20">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="बॅचेस व अभ्यासक्रम"
            title={
              <>
                आमच्या <span className="text-grad">बॅचेस</span>
              </>
            }
            sub="इयत्ता ५ वी ते १० वी — सेमी, मराठी व CBSE माध्यमांसाठी स्वतंत्र नियोजन."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {COURSES.map((c, i) => {
            const featured = Boolean(c.featured);
            return (
              <Reveal key={c.title} delay={i * 0.1}>
                <div
                  className={`relative h-full overflow-hidden rounded-3xl border p-7 shadow-xl transition-all duration-300 hover:-translate-y-1.5 ${
                    featured
                      ? "border-gold/60 bg-gradient-to-br from-maroon to-maroon-dark shadow-maroon-dark/40"
                      : "border-gold/50 bg-gradient-to-br from-white to-cream-light shadow-maroon/15"
                  }`}
                >
                  <span
                    aria-hidden
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(226,176,74,0.3),transparent_70%)]"
                  />
                  <span
                    className={`inline-block rounded-xl px-5 py-1.5 font-display text-xl ${
                      featured
                        ? "bg-gradient-to-r from-saffron to-gold text-maroon-dark"
                        : "bg-gradient-to-r from-maroon to-maroon-dark text-gold-light"
                    }`}
                  >
                    {c.level}
                  </span>
                  <h3 className={`mt-4 font-display text-2xl ${featured ? "text-cream-light" : "text-maroon-dark"}`}>
                    {c.title}
                  </h3>

                  <ul className="mt-4 space-y-2.5">
                    {c.points.map((p) => (
                      <li
                        key={p}
                        className={`flex items-start gap-2.5 text-[14.5px] leading-snug ${
                          featured ? "text-cream/90" : "text-brown"
                        }`}
                      >
                        <Check size={16} className="mt-0.5 shrink-0 text-saffron" strokeWidth={3} />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <span
                        key={t}
                        className={`rounded-full border px-3.5 py-1 text-xs font-bold ${
                          featured
                            ? "border-gold/50 bg-gold/15 text-gold-light"
                            : "border-saffron/35 bg-saffron/10 text-saffron"
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
