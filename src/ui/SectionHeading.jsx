export default function SectionHeading({ eyebrow, title, sub, tone = "light", align = "center" }) {
  const dark = tone === "dark";
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[13px] font-bold tracking-widest ${
          dark
            ? "border-gold/40 bg-gold/10 text-gold-light"
            : "border-gold/50 bg-gold/20 text-maroon"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
        {eyebrow}
      </span>
      <h2
        className={`mt-4 font-display text-3xl leading-tight sm:text-4xl lg:text-[44px] ${
          dark ? "text-white" : "text-maroon-dark"
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p className={`mt-3 text-[17px] leading-relaxed ${dark ? "text-cream/70" : "text-muted"}`}>
          {sub}
        </p>
      )}
    </div>
  );
}
