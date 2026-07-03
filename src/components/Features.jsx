import { FEATURES } from "../data/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Features() {
  return (
    <section id="why" className="py-16 lg:py-20">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="आम्हालाच का निवडाल?"
            title={
              <>
                क्लासेसची <span className="text-grad">वैशिष्ट्ये</span>
              </>
            }
            sub="गुणवत्तापूर्ण शिक्षण, उज्ज्वल भविष्याकडे वाटचाल — प्रत्येक विद्यार्थ्यावर वैयक्तिक लक्ष."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-3xl border border-maroon/10 bg-white p-7 shadow-lg shadow-maroon/10 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-xl hover:shadow-maroon/15">
                <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl border border-gold/50 bg-gradient-to-br from-saffron/10 to-gold/20 text-saffron transition-transform duration-300 group-hover:scale-110">
                  <Icon size={26} strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-xl text-maroon-dark">{title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
