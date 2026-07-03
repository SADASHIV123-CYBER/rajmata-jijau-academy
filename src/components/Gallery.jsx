import { GALLERY } from "../data/content";
import Img from "../ui/Img";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 lg:py-20">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="आमची अकॅडमी"
            title={
              <>
                फोटो <span className="text-grad">गॅलरी</span>
              </>
            }
            sub="डिजिटल क्लासरूम, शिकवणी, कार्यक्रम आणि यशाचे क्षण."
          />
        </Reveal>

        <Reveal className="mt-10 columns-2 gap-4 md:columns-3">
          {GALLERY.map((g) => (
            <figure
              key={g.src}
              className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl"
            >
              <Img
                src={g.src}
                alt={g.label}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${g.ratio}`}
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-4 pb-3 pt-8 text-[13.5px] font-semibold text-white">
                {g.label}
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
