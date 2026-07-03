import { useEffect, useState } from "react";
import { BarChart3, Brain, MonitorPlay } from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const POINTS = [
  {
    icon: MonitorPlay,
    title: "इंटरॲक्टिव्ह शिकवणे",
    desc: "बोर्डवर थेट आकृत्या व पायऱ्या — प्रत्येक स्टेप समजून घेत पुढे.",
  },
  {
    icon: Brain,
    title: "संकल्पनांवर भर",
    desc: "घोकंपट्टी नाही — 'का?' आणि 'कसे?' यावर आधारित शिक्षण.",
  },
  {
    icon: BarChart3,
    title: "निकाल विश्लेषण",
    desc: "प्रत्येक टेस्टनंतर विद्यार्थ्याच्या प्रगतीचा अहवाल पालकांपर्यंत.",
  },
];

function useTyping(text, speed = 300, pause = 2200) {
  const [typed, setTyped] = useState("");
  useEffect(() => {
    let i = 0;
    let id;
    const step = () => {
      setTyped(text.slice(0, i));
      if (i < text.length) {
        i += 1;
        id = setTimeout(step, speed);
      } else {
        id = setTimeout(() => {
          i = 0;
          step();
        }, pause);
      }
    };
    step();
    return () => clearTimeout(id);
  }, [text, speed, pause]);
  return typed;
}

export default function DigitalClassroom() {
  const typed = useTyping("१२");

  return (
    <section id="digital" className="py-16 lg:py-20">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="स्मार्ट लर्निंग"
            title={
              <>
                डिजिटल बोर्डवर <span className="text-grad">शिकवणी</span>
              </>
            }
            sub="प्रत्येक संकल्पना डिजिटल बोर्डवर दृश्य स्वरूपात — आकृती, ॲनिमेशन व उदाहरणांसह. त्यामुळे गणित लक्षात राहते, पाठ करावे लागत नाही."
          />
          <div className="mt-7 space-y-3.5">
            {POINTS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-center gap-4 rounded-2xl border border-maroon/10 bg-white p-4 shadow-md shadow-maroon/10"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-gold/50 bg-gradient-to-br from-saffron/10 to-gold/20 text-saffron">
                  <Icon size={22} strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="font-display text-[17px] text-maroon-dark">{title}</h3>
                  <p className="text-sm leading-snug text-muted">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mx-auto max-w-xl">
            <div className="flex aspect-[16/10] items-center justify-center rounded-2xl border-[10px] border-[#2a2a33] bg-gradient-to-br from-[#1d1d24] to-[#0f0f14] shadow-[0_30px_60px_-22px_rgba(43,19,11,0.55)]">
              <p className="font-display text-xl leading-[2] text-[#9EE7A5] sm:text-2xl lg:text-[28px]">
                (अ + ब)² = अ² + २अब + ब²
                <br />
                <span className="text-gold-light">क्षेत्रफळ</span> = π × त्रि²
                <br />
                √१४४ = {typed}
                <span className="ml-0.5 inline-block h-6 w-2.5 animate-pulse bg-[#9EE7A5] align-[-3px]" />
              </p>
            </div>
            <div aria-hidden className="mx-auto h-12 w-3.5 bg-[#2a2a33]" />
            <div aria-hidden className="mx-auto h-2 w-32 rounded-full bg-[#2a2a33]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
