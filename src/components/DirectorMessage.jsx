import Img from "../ui/Img";
import Reveal from "../ui/Reveal";

export default function DirectorMessage() {
  return (
    <section id="director" className="bg-gradient-to-b from-cream to-cream-dark py-16 lg:py-20">
      <div className="container-x">
        <Reveal>
          <div className="grid items-center gap-8 rounded-[28px] border border-gold/50 bg-white p-7 shadow-2xl shadow-maroon/20 md:grid-cols-[0.85fr_1.15fr] md:p-10">
            <Img
              src="/images/director.jpg"
              alt="प्रा. भगवान कदम सर"
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-xl shadow-maroon/25"
            />
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/20 px-4 py-1.5 text-[13px] font-bold tracking-widest text-maroon">
                <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
                संचालकांचे मनोगत
              </span>
              <blockquote className="mt-4 font-display text-xl leading-relaxed text-maroon-dark sm:text-2xl">
                "प्रत्येक विद्यार्थ्यामध्ये यशस्वी होण्याची क्षमता असते — गरज असते ती योग्य
                मार्गदर्शनाची. राजमाता जिजाऊंनी जसे शिवरायांना घडवले, तसेच आम्ही प्रत्येक
                विद्यार्थ्याला घडवण्याचा प्रामाणिक प्रयत्न करतो."
              </blockquote>
              <div className="mt-6">
                <span className="block font-display text-xl text-maroon">प्रा. भगवान कदम सर</span>
                <span className="text-sm font-semibold tracking-wide text-muted">
                  संचालक — M.Sc., B.Ed. | Mathematics &amp; Physics Expert
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
