"use client";

import { useMemo, useState } from "react";
import {
  FILTER_TABS,
  PROJECTS,
  type ProjectCard,
  type ProjectFilter,
} from "@/data/portfolio";
import { RevealHeading } from "./RevealHeading";

function renderTitleLines(text: string) {
  const parts = text.split("\n");
  return parts.map((line, index) => (
    <span key={`${line}-${index}`}>
      {line}
      {index < parts.length - 1 ? <br /> : null}
    </span>
  ));
}

function ProjectVisual({ project }: { project: ProjectCard }) {
  return (
    <div className={`art showcase ${project.theme}`}>
      <small className="artlabel">{project.artLabel}</small>

      {project.mockupType === "paper" ? (
        <div className="mock paper">
          <small>{project.mockupEyebrow}</small>
          <strong>{renderTitleLines(project.mockupTitle)}</strong>
          <div className="rulelines" />
          {project.mockupFooter ? <em>{project.mockupFooter}</em> : null}
        </div>
      ) : null}

      {project.mockupType === "board" ? (
        <div className="mock board">
          <small>{project.mockupEyebrow}</small>
          <div className="boardgrid">
            {(project.boardItems ?? []).map((item) => (
              <b key={item}>{item}</b>
            ))}
          </div>
        </div>
      ) : null}

      {project.mockupType === "tags" ? (
        <div className="mock paper">
          <small>{project.mockupEyebrow}</small>
          <strong>{renderTitleLines(project.mockupTitle)}</strong>
          <div className="tags">
            {(project.tagItems ?? []).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      ) : null}

      {project.mockupType === "phone" ? (
        <div className="phone">
          <small>{project.mockupEyebrow}</small>
          <strong>{renderTitleLines(project.mockupTitle)}</strong>
          <div className="play">▶</div>
          {project.mockupFooter ? <small>{project.mockupFooter}</small> : null}
        </div>
      ) : null}

      <div className="floatnote">{project.floatNote}</div>
      <small className="concept">{project.conceptCaption}</small>
    </div>
  );
}

export function WorkShowcase() {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  const visibleProjects = useMemo(() => {
    if (filter === "all") {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.kind.includes(filter));
  }, [filter]);

  return (
    <section id="work">
      <div className="sectionhead">
        <div>
          <div className="eyebrow">01 / Portfolio</div>
          <RevealHeading lead="Selected work" italic="and systems." />
        </div>

        <div aria-label="Filter projects" className="filters">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={filter === tab.id}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            id={project.anchorId}
            className="project"
          >
            <ProjectVisual project={project} />

            <div className="meta">
              <span>{project.metaLeft}</span>
              <span>{project.year}</span>
            </div>

            <h3>{project.title}</h3>
            <p className="serif">{project.tagline}</p>

            <details>
              <summary>
                <span>Explore project</span>
                <span className="plus">+</span>
              </summary>
              <div className="detail">
                <p>{project.description}</p>
                <p>
                  <strong>My contribution</strong>
                  <br />
                  {project.contribution}
                </p>

                <div className="stack-chips">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="detail-links">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </details>
          </article>
        ))}
      </div>

      <p>
        <small>
          Visual cards illustrate each system’s core architecture; expand any
          card to inspect live Vercel deployments, API docs, demo videos, and
          GitHub repositories.
        </small>
      </p>
    </section>
  );
}
