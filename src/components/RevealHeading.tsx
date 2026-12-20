"use client";

import { useEffect, useRef, useState } from "react";

interface RevealHeadingProps {
  lead: string;
  italic: string;
}

export function RevealHeading({ lead, italic }: RevealHeadingProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = lead.trim().split(/\s+/);

  return (
    <h2 ref={ref} className={visible ? "words-on" : ""}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span
            className="wordreveal"
            style={{ "--d": `${index * 75}ms` } as React.CSSProperties}
          >
            {word}
          </span>{" "}
        </span>
      ))}
      <i
        className="wordreveal"
        style={{ "--d": `${words.length * 75}ms` } as React.CSSProperties}
      >
        {italic}
      </i>
    </h2>
  );
}
