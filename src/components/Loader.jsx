import { useEffect, useState } from "react";

export default function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      aria-hidden={done}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-maroon-dark to-maroon transition-all duration-500 ${
        done ? "invisible opacity-0" : "opacity-100"
      }`}
    >
      <img
        src="/logo.png"
        alt="राजमाता जिजाऊ अकॅडमी"
        className="h-24 w-24 animate-pulse rounded-full bg-white object-contain p-1.5 shadow-2xl"
      />
      <p className="font-display text-xl tracking-wide text-gold-light">राजमाता जिजाऊ अकॅडमी</p>
    </div>
  );
}
