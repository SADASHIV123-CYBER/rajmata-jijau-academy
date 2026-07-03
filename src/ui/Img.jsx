import { useState } from "react";
import { ImageIcon } from "lucide-react";

/** Image with a graceful placeholder until real client photos are added. */
export default function Img({ src, alt, className = "", eager = false }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-b from-[#F2D9AE] to-[#E7C084] text-maroon ${className}`}
      >
        <ImageIcon size={26} strokeWidth={1.6} />
        <span className="text-xs font-semibold">फोटो येथे येईल</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
