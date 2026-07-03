import { ANNOUNCEMENTS } from "../data/content";

export default function AnnouncementBar() {
  const items = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS]; // duplicated for a seamless loop
  return (
    <div className="overflow-hidden border-b border-gold/30 bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark py-2">
      <div className="flex w-max animate-marquee items-center whitespace-nowrap">
        {items.map((text, i) => (
          <span key={i} className="flex items-center text-sm font-semibold text-gold-light">
            <span className="px-6">{text}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
