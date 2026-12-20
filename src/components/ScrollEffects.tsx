"use client";

import { useEffect } from "react";

export function ScrollEffects() {
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>(".scrollprogress");
    function handleScroll() {
      if (!bar) {
        return;
      }
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const revealItems = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("show"));
      return () => window.removeEventListener("scroll", handleScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );

    revealItems.forEach((item) => {
      item.classList.add("ready");
      observer.observe(item);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return <div aria-hidden="true" className="scrollprogress" />;
}
