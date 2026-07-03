import { MapPin, Phone } from "lucide-react";
import { ADDRESS, NAV_LINKS, PHONES } from "../data/content";

export default function Footer() {
  return (
    <footer className="bg-[linear-gradient(170deg,#3E0A12,#2A060C)] pb-32 pt-14 text-cream/85 md:pb-10">
      <div className="container-x">
        <div className="grid gap-9 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <img
              src="/logo.png"
              alt="राजमाता जिजाऊ अकॅडमी"
              className="mb-4 h-16 w-16 rounded-full bg-white object-contain p-1"
            />
            <b className="block font-display text-[21px] text-gold-light">
              राजमाता जिजाऊ अकॅडमी, वसमत
            </b>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-cream/60">
              गुणवत्तापूर्ण शिक्षण, उज्ज्वल भविष्याकडे वाटचाल. वसमत शहरातील गणित विषयाचा
              सर्वोत्कृष्ट निकाल देणारे एकमेव क्लासेस.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg text-white">क्विक लिंक्स</h4>
            <ul className="space-y-2.5 text-[14.5px]">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-gold-light">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg text-white">संपर्क</h4>
            <ul className="space-y-3 text-[14.5px]">
              <li className="flex gap-2.5">
                <MapPin size={17} className="mt-0.5 shrink-0 text-gold" />
                {ADDRESS}
              </li>
              {PHONES.map((p) => (
                <li key={p} className="flex items-center gap-2.5">
                  <Phone size={16} className="shrink-0 text-gold" />
                  <a href={`tel:+91${p}`} className="transition-colors hover:text-gold-light">
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-gold/20 pt-5 text-[13px] text-cream/50">
          <span>© २०२६ राजमाता जिजाऊ अकॅडमी, वसमत. सर्व हक्क राखीव.</span>
          <span>Website Demo — Shiv IT Solutions</span>
        </div>
      </div>
    </footer>
  );
}
