"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollTopFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="맨 위로"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-[96px] right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-brand-ink/90 text-white shadow-card backdrop-blur transition active:scale-95 animate-fade-in"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
