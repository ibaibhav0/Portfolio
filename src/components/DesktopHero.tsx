"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

const GREETINGS = [
  "hey, you!",
  "glad you’re here!",
  "open to SDE roles!",
  "let’s build cool systems.",
  "welcome!",
];

export function DesktopHero() {
  const [clockText, setClockText] = useState("");
  const [bubbleText, setBubbleText] = useState("welcome!");
  const [greetingIndex, setGreetingIndex] = useState(0);

  useEffect(() => {
    function updateClock() {
      setClockText(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          weekday: "short",
          day: "numeric",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
      );
    }
    updateClock();
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, []);

  function handleAvatarClick() {
    setBubbleText(GREETINGS[greetingIndex % GREETINGS.length]);
    setGreetingIndex((prev) => prev + 1);
  }

  return (
    <section
      aria-label="Interactive portfolio homepage"
      className="desktop"
      id="home"
    >
      <div className="deskbar">
        <nav aria-label="Main navigation">
          <a className="monogram" href="#home">
            {PROFILE.monogram}
          </a>
          <a href="#home">¹ Home</a>
          <a href="#about">² About</a>
          <a href="#work">³ Works</a>
          <a href="#contact">⁴ Contact</a>
        </nav>

        <div className="deskstatus">
          <span className="deskclock-hide" id="deskclock">
            {clockText}
          </span>
          <span>{PROFILE.statusTag}</span>
          <a className="deskcta" href="#contact">
            Contact me ↗
          </a>
        </div>
      </div>

      <div className="deskcenter">
        <div aria-live="polite" className="bubble">
          {bubbleText}
        </div>
        <div className="avatar-stage">
          <div aria-hidden="true" className="avatar-aura" />
          <button
            type="button"
            aria-label={`Say hello to ${PROFILE.shortName}`}
            className="avatar"
            onPointerEnter={() => setBubbleText("hey, you!")}
            onPointerLeave={() => setBubbleText("welcome!")}
            onFocus={() => setBubbleText("say hi!")}
            onBlur={() => setBubbleText("welcome!")}
            onClick={handleAvatarClick}
          >
            <Image
              src={PROFILE.avatarUrl}
              alt={`Glossy 3D stylized portrait avatar of ${PROFILE.name}`}
              width={255}
              height={255}
              priority
            />
          </button>
        </div>
        <p>{PROFILE.heroPitch}</p>
        <a className="explore" href="#work">
          Explore my work ↓
        </a>
      </div>

      <div className="deskapps">
        <a
          className="deskapp app-instagram"
          href={PROFILE.socials.instagram}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="appicon">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <rect
                fill="none"
                height="32"
                rx="9"
                stroke="currentColor"
                strokeWidth="3"
                width="32"
                x="8"
                y="8"
              />
              <circle
                cx="24"
                cy="24"
                fill="none"
                r="8"
                stroke="currentColor"
                strokeWidth="3"
              />
              <circle cx="34" cy="14" fill="currentColor" r="2" />
            </svg>
          </span>
          <span>Instagram</span>
        </a>

        <a
          className="deskapp app-linkedin"
          href={PROFILE.socials.linkedin}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="appicon">in</span>
          <span>LinkedIn</span>
        </a>

        <a className="deskapp app-work" href="#work">
          <span className="appicon">✳</span>
          <span>Selected work</span>
        </a>

        <a
          className="deskapp app-github"
          href={PROFILE.socials.github}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="appicon">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
          </span>
          <span>GitHub</span>
        </a>

        <a
          className="deskapp app-x"
          href={PROFILE.socials.x}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="appicon">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </span>
          <span>X (Twitter)</span>
        </a>

        <a className="deskapp app-build" href="#build">
          <span className="appicon">&lt;/&gt;</span>
          <span>Things I build</span>
        </a>
      </div>

      <div className="deskfoot">
        <div className="deskfoot-group">
          <a
            href={PROFILE.socials.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          <a
            href={PROFILE.socials.linkedin}
            rel="noopener noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.socials.instagram}
            rel="noopener noreferrer"
            target="_blank"
          >
            Instagram
          </a>
          <a href={PROFILE.socials.x} rel="noopener noreferrer" target="_blank">
            X
          </a>
          <a
            href={`mailto:${PROFILE.email}?subject=Project%20or%20SDE%20inquiry%20%E2%80%94%20Baibhav`}
          >
            Email
          </a>
        </div>
        <div className="deskfoot-group">
          <a href="#creator">3D &amp; Games ↓</a>
          <a href="#about">Experience ↓</a>
          <a href="#services">Capabilities &amp; Honors ↓</a>
        </div>
      </div>
    </section>
  );
}
