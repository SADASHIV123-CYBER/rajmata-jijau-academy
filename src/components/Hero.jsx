import { GraduationCap, MessageCircle, MonitorPlay, Phone, Sigma, Star, Trophy } from "lucide-react";
import { PHONES, STATS, WHATSAPP_LINK } from "../data/content";
import Counter from "../ui/Counter";
import Img from "../ui/Img";
import Reveal from "../ui/Reveal";

const SYMBOLS = [
  { t: "π", cls: "left-[4%] top-[8%] text-5xl" },
  { t: "√२", cls: "left-[7%] top-[64%] text-4xl", delay: "2s" },
  { t: "∑", cls: "right-[6%] top-[12%] text-5xl", delay: "1s" },
  { t: "(अ+ब)²", cls: "bottom-[8%] right-[12%] text-4xl", delay: "3s" },
  { t: "θ", cls: "left-[46%] top-[42%] text-3xl", delay: "1.6s" },
];

const CHIPS = [
  { icon: GraduationCap, label: "प्रवेश सुरू", cls: "-left-2 top-[4%] sm:-left-8" },
  { icon: MonitorPlay, label: "डिजिटल बोर्ड शिकवणी", cls: "-right-2 top-[24%] sm:-right-10", delay: "1.2s" },
  { icon: Sigma, label: "Mathematics Expert", cls: "-left-3 bottom-[20%] sm:-left-12", delay: "0.6s" },
  { icon: Trophy, label: "NMMS बॅच", cls: "-right-1 bottom-[2%] sm:-right-6", delay: "1.8s" },
];

export default function Hero() {
  return (
    <header
      id="home"
      className="relative overflow-hidden bg-[radial-gradient(700px_400px_at_85%_8%,rgba(226,176,74,0.22),transparent_60%),radial-gradient(600px_420px_at_8%_90%,rgba(232,100,27,0.14),transparent_60%),linear-gradient(165deg,#FFF9EF,#FBF3E4_55%,#F6E7CB)] py-14 lg:py-20"
    >
      {SYMBOLS.map((s) => (
        <span
          key={s.t}
          aria-hidden
          style={{ animationDelay: s.delay }}
          className={`pointer-events-none absolute select-none font-display font-bold text-saffron/15 animate-floaty ${s.cls}`}
        >
          {s.t}
        </span>
      ))}

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-gold/60 bg-white px-4 py-2 text-sm font-bold text-maroon shadow-lg shadow-maroon/10">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600" />
            </span>
            प्रवेश देणे सुरू आहे — नवीन बॅचेस
          </div>

          <h1 className="font-display text-[42px] leading-[1.12] text-maroon-dark sm:text-6xl lg:text-[68px]">
            गणितात <span className="text-grad">यशाची खात्री</span>
          </h1>

          <p className="mt-4 text-lg font-semibold tracking-wide text-brown sm:text-xl">
            ५ वी ते १० वी • सेमी • मराठी • CBSE • NMMS
          </p>
          <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-muted">
            वसमत शहरातील गणित विषयाचा सर्वोत्कृष्ट निकाल देणारे एकमेव क्लासेस — प्रा. भगवान कदम
            सरांच्या मार्गदर्शनाखाली.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-primary">
              <GraduationCap size={18} /> प्रवेश सुरू आहे
            </a>
            <a href={`tel:+91${PHONES[0]}`} className="btn btn-outline">
              <Phone size={17} /> Call Now
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>

          <div className="mt-9 flex max-w-lg divide-x divide-maroon/10 overflow-hidden rounded-2xl border border-gold/50 bg-white shadow-xl shadow-maroon/15">
            {STATS.map((s) => (
              <div key={s.label} className="flex-1 px-2 py-4 text-center">
                <div className="mb-1.5 flex justify-center gap-0.5 text-saffron-light">
                  {s.stars ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
                    ))
                  ) : (
                    <Star size={13} fill="currentColor" strokeWidth={0} />
                  )}
                </div>
                <Counter
                  value={s.value}
                  className="block font-display text-[26px] text-maroon sm:text-3xl lg:text-[34px]"
                />
                <span className="text-[12.5px] font-semibold text-muted">{s.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="flex justify-center pb-10 lg:pb-0">
          <div className="relative w-[min(360px,82vw)]">
            <div className="relative aspect-square rounded-full bg-[radial-gradient(circle_at_50%_35%,#fff,#FBEEDA_70%)] shadow-[0_30px_60px_-20px_rgba(110,20,35,0.4)] ring-8 ring-white/70">
              <span
                aria-hidden
                className="absolute -inset-3.5 animate-spin-slow rounded-full border-2 border-dashed border-saffron/50"
              />
              <span aria-hidden className="absolute -inset-8 rounded-full border border-gold/40" />
              <Img
                src="/images/director.jpg"
                alt="प्रा. भगवान कदम सर"
                eager
                className="absolute inset-3.5 h-[calc(100%-28px)] w-[calc(100%-28px)] rounded-full object-cover object-top"
              />
            </div>

            {CHIPS.map(({ icon: Icon, label, cls, delay }) => (
              <span
                key={label}
                style={{ animationDelay: delay }}
                className={`absolute flex items-center gap-2 rounded-xl border border-gold/60 bg-white px-3 py-2.5 text-[12.5px] font-bold text-maroon shadow-xl shadow-maroon/20 animate-floaty sm:text-[13.5px] ${cls}`}
              >
                <Icon size={16} className="text-saffron" /> {label}
              </span>
            ))}

            <div className="absolute -bottom-7 left-1/2 w-max -translate-x-1/2 rounded-2xl border border-gold/50 bg-gradient-to-r from-maroon to-maroon-dark px-6 py-3 text-center shadow-2xl shadow-maroon-dark/50">
              <span className="block font-display text-lg text-gold-light">प्रा. भगवान कदम सर</span>
              <span className="text-xs tracking-wide text-cream/90">
                M.Sc. | B.Ed. — Mathematics &amp; Physics Expert
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </header>
  );
}
