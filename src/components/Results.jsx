import { Medal } from "lucide-react";
import { MERIT_LIST, TOPPERS } from "../data/content";
import Counter from "../ui/Counter";
import Img from "../ui/Img";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Results() {
  return (
    <section
      id="results"
      className="bg-[linear-gradient(170deg,#3E0A12_0%,#6E1423_60%,#521019_100%)] py-16 text-cream lg:py-20"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="अभिमानाचा क्षण"
            title={
              <>
                आमचा <span className="text-grad">निकाल</span> बोलतो
              </>
            }
            sub="इयत्ता १० वी — गणित विषयातील गुणवंत विद्यार्थी. सर्व गुणवंतांचे हार्दिक अभिनंदन!"
          />
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-md gap-6 lg:max-w-none lg:grid-cols-3">
          {TOPPERS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="relative rounded-3xl border border-gold/40 bg-white/5 p-7 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/10">
                <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFE9B0,#E2B04A_60%,#B77E1D)] shadow-lg shadow-black/40">
                  <Medal size={20} className="relative z-10 text-maroon-dark" />
                  <span
                    aria-hidden
                    className="absolute inset-0 animate-shine bg-gradient-to-r from-transparent via-white/70 to-transparent"
                  />
                </span>

                <Img
                  src={t.img}
                  alt={t.name}
                  className="mx-auto h-28 w-28 rounded-full border-[3px] border-gold object-cover ring-[6px] ring-gold/20"
                />
                <h3 className="mt-4 font-display text-[22px] text-white">{t.name}</h3>
                <div className="mt-1 font-display text-[52px] leading-none text-grad">{t.marks}</div>
                <small className="text-[13px] tracking-wide text-cream/70">{t.note}</small>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 text-center">
          <Counter
            value={80}
            suffix=""
            className="font-display text-6xl text-grad sm:text-[64px]"
          />
          <span className="max-w-md text-lg font-semibold text-cream sm:text-xl">
            विद्यार्थ्यांनी गणित विषयात ८० पेक्षा जास्त गुण मिळवले!
          </span>
        </Reveal>

        <Reveal className="mt-6 flex flex-wrap justify-center gap-2.5">
          {MERIT_LIST.map((m) => (
            <span
              key={m}
              className="rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-[13.5px] font-semibold text-cream"
            >
              {m}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
