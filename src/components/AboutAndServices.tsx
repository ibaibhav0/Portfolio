"use client";

import { useEffect, useRef, useState } from "react";
import {
  CAPABILITIES,
  EXPERIENCES,
  HONORS,
  PROCESS_STEPS,
  PROFILE,
} from "@/data/portfolio";
import { RevealHeading } from "./RevealHeading";

export function AboutAndServices() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  return (
    <>
      <section className="about reveal" id="about">
        <div>
          <div className="eyebrow">02 / About</div>
          <RevealHeading
            lead="I like making complicated systems"
            italic="click."
          />
          <p>
            I’m a Computer Science &amp; Engineering undergraduate at NMIT
            Bengaluru (’29) building where full-stack software, autonomous
            robotics, and applied AI intersect.
          </p>
          <p>
            Whether designing PostGIS geofence checks and SHA-256 evidence
            pipelines for SIH 2026, shipping OpenCV vision on an autonomous
            delivery rover, or building a 48-hour 3D game with adaptive voice AI,
            I love taking rough ideas cleanly into production. Currently
            sharpening DSA and seeking SDE internship roles.
          </p>
        </div>

        <div className="panel">
          <div className="eyebrow">Experience &amp; Education</div>
          {EXPERIENCES.map((item) => (
            <div key={item.org}>
              <h3>{item.org}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="reveal" id="services">
        <div className="eyebrow">03 / Capabilities &amp; Honors</div>
        <RevealHeading lead="What I build" italic="and ship." />

        {CAPABILITIES.map((cap, index) => (
          <details
            key={cap.num}
            className="servicecard reveal"
            style={{ "--delay": `${(index + 1) * 70}ms` } as React.CSSProperties}
          >
            <summary>
              <span className="serviceicon">{cap.icon}</span>
              <span className="servicetitle">
                <small>{cap.num}</small>
                <strong>{cap.title}</strong>
                <em>{cap.flow}</em>
              </span>
              <span className="plus">+</span>
            </summary>
            <div className="servicebody">
              <p>{cap.body}</p>
              <a
                href={`mailto:${PROFILE.email}?subject=Project%20or%20SDE%20inquiry%20%E2%80%94%20Baibhav`}
              >
                {cap.cta}
              </a>
            </div>
          </details>
        ))}

        <div className="panel honors-panel">
          <div className="eyebrow">Honors, Hackathons &amp; Arenas</div>
          <div className="honors-list">
            {HONORS.map((honor) => (
              <div key={honor.title} className="honor-item">
                <strong>{honor.title}</strong>
                <small>{honor.sub}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="reveal" id="build">
        <div className="eyebrow">04 / Beyond the resume</div>
        <RevealHeading lead="Things I" italic="build." />
        <p>Sometimes the fastest way to prove an architecture is to ship it live.</p>

        <div className="grid">
          <article className="project">
            <div className="art browser-art">
              <div className="mini-browser">
                <div className="browser-bar">
                  ● ● ● <span>ibaibhav0 / web</span>
                </div>
                <div className="browser-body">
                  <span>✳</span>
                  <strong>Ideas, shipped to production.</strong>
                  <div className="mini-lines" />
                </div>
              </div>
            </div>
            <h3>Production apps &amp; open source</h3>
            <p>
              Next.js platforms, serverless search APIs, Swagger-documented
              backends, and Three.js WebGL tools deployed across GitHub and
              Vercel.
            </p>
            <a
              href={PROFILE.socials.github}
              rel="noopener noreferrer"
              target="_blank"
            >
              Explore GitHub repositories ↗
            </a>
          </article>

          <article className="project">
            <div className="art lab-art">
              <span className="lab-symbol">&lt;/&gt;</span>
              <span className="lab-note">think · test · ship</span>
            </div>
            <h3>Robotics, DSA &amp; hackathon sprints</h3>
            <p>
              Practicing Data Structures &amp; Algorithms in C++, Java, and
              Python while prototyping OpenCV rovers, Godot 3D games, and
              applied AI workflows under tight deadlines.
            </p>
            <a
              href={PROFILE.socials.devfolio}
              rel="noopener noreferrer"
              target="_blank"
            >
              View NMIT Hacks winner on Devfolio ↗
            </a>
          </article>
        </div>
      </section>

      <section className="reveal" id="process">
        <div className="eyebrow">05 / How I work</div>
        <RevealHeading lead="Curiosity comes" italic="first." />

        <div className="grid process-grid">
          {PROCESS_STEPS.map((step) => (
            <article key={step.num} className="panel">
              <small>{step.num}</small>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact reveal" id="contact">
        <div className="eyebrow">06 / Say hello</div>
        <RevealHeading lead="Have something interesting" italic="in mind?" />
        <p>
          Looking for an SDE intern or collaborating on full-stack, robotics, or
          applied AI projects? Let’s start a conversation.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
          <a
            className="pill"
            href={`mailto:${PROFILE.email}?subject=SDE%20Internship%20%2F%20Project%20Inquiry%20%E2%80%94%20Baibhav%20Kumar`}
          >
            {PROFILE.email} ↗
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="pill pill-outline"
            aria-live="polite"
          >
            {copied ? "Copied email!" : "Copy email"}
          </button>
        </div>

        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent("SDE Internship / Project Inquiry — Baibhav")}`}
          rel="noopener noreferrer"
          style={{
            display: "block",
            marginTop: "14px",
            fontSize: "14px",
            textDecoration: "underline",
            textUnderlineOffset: "4px",
          }}
          target="_blank"
        >
          Compose in Gmail ↗
        </a>
      </section>

      <footer>
        <div>
          <a
            href={PROFILE.socials.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub ↗
          </a>{" "}
          ·{" "}
          <a
            href={PROFILE.socials.linkedin}
            rel="noopener noreferrer"
            target="_blank"
          >
            LinkedIn ↗
          </a>{" "}
          ·{" "}
          <a
            href={PROFILE.socials.instagram}
            rel="noopener noreferrer"
            target="_blank"
          >
            Instagram ↗
          </a>{" "}
          ·{" "}
          <a href={PROFILE.socials.x} rel="noopener noreferrer" target="_blank">
            X ↗
          </a>{" "}
          ·{" "}
          <a
            href={PROFILE.socials.devfolio}
            rel="noopener noreferrer"
            target="_blank"
          >
            Devfolio ↗
          </a>
        </div>
        <div>
          <span>{PROFILE.name} · NMIT Bengaluru</span>
        </div>
      </footer>
    </>
  );
}
