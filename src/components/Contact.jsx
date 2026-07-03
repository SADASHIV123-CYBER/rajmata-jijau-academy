import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { ADDRESS, MAPS_EMBED, MAPS_LINK, PHONES, WHATSAPP_LINK } from "../data/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const rowIcon =
  "grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-gold/50 bg-gradient-to-br from-saffron/10 to-gold/20 text-saffron";

export default function Contact() {
  return (
    <section id="contact" className="bg-gradient-to-b from-cream to-cream-dark py-16 lg:py-20">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="संपर्क"
            title={
              <>
                आजच <span className="text-grad">प्रवेश</span> निश्चित करा
              </>
            }
            sub="कॉल करा, WhatsApp करा किंवा प्रत्यक्ष भेट द्या — आम्ही तुमच्या स्वागतासाठी तयार आहोत."
          />
        </Reveal>

        <div className="mt-10 grid gap-7 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-gold/50 bg-white p-7 shadow-xl shadow-maroon/15 sm:p-8">
              <div className="flex gap-4 border-b border-dashed border-maroon/15 py-4">
                <span className={rowIcon}>
                  <MapPin size={22} strokeWidth={1.8} />
                </span>
                <span>
                  <b className="block text-maroon-dark">पत्ता</b>
                  <span className="text-[14.5px] leading-relaxed text-muted">
                    राजमाता जिजाऊ अकॅडमी, {ADDRESS}
                  </span>
                </span>
              </div>

              <div className="flex gap-4 border-b border-dashed border-maroon/15 py-4">
                <span className={rowIcon}>
                  <Phone size={22} strokeWidth={1.8} />
                </span>
                <span>
                  <b className="block text-maroon-dark">फोन</b>
                  <span className="text-[14.5px] text-muted">
                    <a href={`tel:+91${PHONES[0]}`} className="hover:text-saffron">
                      {PHONES[0]}
                    </a>
                    {"  •  "}
                    <a href={`tel:+91${PHONES[1]}`} className="hover:text-saffron">
                      {PHONES[1]}
                    </a>
                  </span>
                </span>
              </div>

              <div className="flex gap-4 py-4">
                <span className={rowIcon}>
                  <Clock size={22} strokeWidth={1.8} />
                </span>
                <span>
                  <b className="block text-maroon-dark">वेळ</b>
                  <span className="text-[14.5px] text-muted">सकाळी ७ ते रात्री ९ (सर्व बॅचेसनुसार)</span>
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <a href={`tel:+91${PHONES[0]}`} className="btn btn-primary">
                  <Phone size={17} /> Call
                </a>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                  <MessageCircle size={18} /> WhatsApp
                </a>
                <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  <MapPin size={17} /> Google Maps
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full min-h-[340px] overflow-hidden rounded-3xl border border-gold/50 shadow-xl shadow-maroon/15">
              <iframe
                src={MAPS_EMBED}
                title="राजमाता जिजाऊ अकॅडमी नकाशा"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0 saturate-[0.9]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
