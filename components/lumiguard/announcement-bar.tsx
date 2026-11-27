"use client";

import { useEffect, useState } from "react";

import { ANNOUNCEMENTS } from "@/lib/lumiguard/product";

export function AnnouncementBar() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % ANNOUNCEMENTS.length), 4000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="relative h-10 overflow-hidden bg-lg-forest text-lg-ivory" role="region" aria-label="Annonces">
      {ANNOUNCEMENTS.map((m, n) => (
        <p
          key={m}
          aria-hidden={n !== i}
          className="absolute inset-0 flex items-center justify-center px-4 text-center font-body text-[12.5px] font-semibold tracking-wide transition-all duration-500 motion-reduce:transition-none"
          style={{ opacity: n === i ? 1 : 0, transform: `translateY(${n === i ? 0 : 10}px)` }}
        >
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-lg-glow" aria-hidden />
          {m}
        </p>
      ))}
    </div>
  );
}
