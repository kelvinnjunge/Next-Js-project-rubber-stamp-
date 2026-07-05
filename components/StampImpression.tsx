"use client";

import { useEffect, useState } from "react";

export default function StampImpression({
  children,
  delay = 200,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const [stamped, setStamped] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStamped(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <span className={`stamp-mark ink-bleed ${stamped ? "is-stamped" : ""}`}>
      {children}
    </span>
  );
}
