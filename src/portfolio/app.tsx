import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Ball from "../components/Ball";
import Page from "../components/Page";
import { experiments } from "../pages";
import "./portfolio.css";

const featuredProjects = [
  {
    title: "Quizlitic",
    status: "currently working on",
    description:
      "A comprehensive quiz platform with full-stack architecture. User auth, quiz creation, and real-time scoring.",
    tech: ["React", "TypeScript", "Rust"],
    href: "https://www.quizlitic.com/",
  },
  {
    title: "Evan Sphere",
    status: "live",
    description: "My personal website and blog platform.",
    tech: ["TypeScript", "Rust", "Full Stack"],
    href: "https://www.evan-sphere.com",
  },
  {
    title: "FTC Notes",
    status: "robotics",
    description:
      "A note-taking and strategy platform for FIRST Tech Challenge teams.",
    tech: ["TypeScript", "Rust", "Robotics"],
    href: "https://github.com/aprettygoodprogramer/FTCnotesBackend",
  },
  {
    title: "Epic Auto Clicker",
    status: "utility",
    description:
      "A high-performance auto-clicker built in C++ with customizable settings.",
    tech: ["C++", "Windows API", "GUI"],
    href: "https://github.com/aprettygoodprogramer/EpicAutoClicker",
  },
  {
    title: "Command Helper",
    status: "cli tool",
    description:
      "A Rust CLI utility that uses AI to help generate bash commands.",
    tech: ["Rust", "CLI", "Terminal"],
    href: "https://github.com/aprettygoodprogramer/commandHelper",
  },
  {
    title: "Simple Social Media",
    status: "social platform",
    description:
      "A Reddit-like social platform in C# with accounts, posts, and comments.",
    tech: ["C#", "Social", "Backend"],
    href: "https://github.com/aprettygoodprogramer/SimpleSoicalMedia",
  },
];

const stats = [
  { label: "Years coding", value: "6+" },
  { label: "Languages", value: "10+" },
  { label: "Locked-in", value: "∞" },
];

const skills = [
  { label: "Languages", value: "C#, C++, Python, Rust, Java, TypeScript" },
  { label: "Web", value: "React, TypeScript, Full Stack, HTML/CSS" },
  { label: "Other", value: "Robotics (FTC), Game Dev, Linux, Windows" },
];

const timeline = [
  { year: "2017", title: "Started Coding", body: "Began at age 8. Fell in love with problem-solving." },
  { year: "2020", title: "Discovered Linux", body: "Got into Linux during covid on an old laptop." },
  { year: "2023", title: "Robotics & FTC", body: "Joined FIRST Tech Challenge, programming real robots." },
  { year: "2025", title: "Quizlitic & High School", body: "Building Quizlitic and starting high school." },
];

// Ties a project in the list to its point on the ball
const projectNumber = (i: number) => String(i + 1).padStart(2, "0");

// Everything that gets a point on the ball
const points = [
  { id: "About", tag: "about", label: "about" },
  { id: "Skills", tag: "skills", label: "skills" },
  ...featuredProjects.map((p, i) => ({
    id: p.title,
    tag: projectNumber(i),
    label: p.title.toLowerCase(),
  })),
  { id: "Experiments", tag: "experiments", label: "experiments" },
  { id: "Journey", tag: "journey", label: "journey" },
  { id: "Contact", tag: "contact", label: "contact" },
];

// Follows whichever section is crossing the middle of the screen, and scrolls
// to a section when its point on the ball is picked
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  const elements = useRef(new Map<string, HTMLElement>());
  // While smooth scrolling to a picked section, ignore the ones passed on the
  // way so the ball doesn't flick through each of them
  const scrollingTo = useRef<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        const id = visible?.target.getAttribute("data-section");
        if (!id) return;
        if (scrollingTo.current) {
          if (id !== scrollingTo.current) return;
          scrollingTo.current = null;
        }
        setActive(id);
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    elements.current.forEach((element) => observer.observe(element));

    // Scrolling by hand ends the jump, even if it never got centered
    const release = () => {
      scrollingTo.current = null;
    };
    const events = ["wheel", "touchstart", "keydown"] as const;
    events.forEach((event) => window.addEventListener(event, release));

    return () => {
      observer.disconnect();
      events.forEach((event) => window.removeEventListener(event, release));
    };
  }, []);

  const select = (id: string) => {
    setActive(id);
    scrollingTo.current = id;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    elements.current
      .get(id)
      ?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" });
  };

  // Spread onto an element to make it a section the ball knows about
  const section = (id: string) => ({
    "data-section": id,
    ref: (element: HTMLElement | null) => {
      if (element) elements.current.set(id, element);
      else elements.current.delete(id);
    },
    onMouseEnter: () => setActive(id),
  });

  return { active, select, section };
}

const Heading = ({ on, children }: { on: boolean; children: ReactNode }) => (
  <h2 className="rule-head portfolio-heading">
    <span className={`dot${on ? " is-on" : ""}`} aria-hidden="true" />
    {children}
  </h2>
);

const Facts = ({ items }: { items: { label: string; value: string }[] }) => (
  <dl className="portfolio-facts">
    {items.map(({ label, value }) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);

const Portfoli = () => {
  const { active, select, section } = useActiveSection();

  return (
    <Page title="Portfolio" ball={false}>
      <div className="portfolio">
        <div className="portfolio-side">
          <Ball
            className="portfolio-ball"
            points={points}
            activeId={active}
            onSelect={select}
            cameraZ={3.8}
          />
          <p>drag to spin it, tap a point to jump to it</p>
        </div>

        <div className="portfolio-main">
          <header className="page-head">
            <h1>Evan Ducas - Portfolio</h1>
            <p>Locked-in Developer &amp; Creator</p>
            <p>
              I'm a passionate 16-year-old programmer who uses Arch (btw) and
              Windows. Currently building cool stuff and a sophomore in high
              school.
            </p>
            <div className="links">
              <a
                href="https://github.com/aprettygoodprogramer"
                target="_blank"
                rel="noopener noreferrer"
                className="link-out"
              >
                Check my code <ArrowUpRight size={18} aria-hidden />
              </a>
              <a
                href="https://www.quizlitic.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-out"
              >
                See Quizlitic <ArrowUpRight size={18} aria-hidden />
              </a>
            </div>
          </header>

          <section {...section("About")}>
            <Heading on={active === "About"}>About</Heading>
            <p>
              I'm a passionate programmer who genuinely loves what I do. I run
              Arch Linux on my Thinkpad and Windows on my desktop, and I'm
              always looking for new challenges.
            </p>
            <p>
              When I'm not coding, you'll find me gaming on Hypixel or CS2 — but
              let's be real, I'm usually coding.
            </p>
            <Facts items={stats} />
          </section>

          <section {...section("Skills")}>
            <Heading on={active === "Skills"}>Skills &amp; tech</Heading>
            <Facts items={skills} />
          </section>

          <section>
            <h2 className="rule-head">Projects</h2>
            <div className="portfolio-projects">
              {featuredProjects.map((p, i) => (
                <article key={p.title} {...section(p.title)}>
                  <h3>
                    <a href={p.href} target="_blank" rel="noopener noreferrer">
                      <span
                        className={`dot${active === p.title ? " is-on" : ""}`}
                        aria-hidden="true"
                      />
                      <span className="portfolio-number">{projectNumber(i)}</span>
                      {p.title}
                      <ArrowUpRight size={18} aria-hidden />
                    </a>
                    <span className="portfolio-status">{p.status}</span>
                  </h3>
                  <p>{p.description}</p>
                  <p className="portfolio-tech">{p.tech.join(", ")}</p>
                </article>
              ))}
            </div>
          </section>

          <section {...section("Experiments")}>
            <Heading on={active === "Experiments"}>Experiments &amp; apps</Heading>
            <p>Interactive things I've built and hosted here.</p>
            <ul className="portfolio-experiments">
              {experiments.map((page) => (
                <li key={page.to}>
                  <Link to={page.to} className="entry">
                    <h3>{page.title}</h3>
                    <p>{page.desc}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section {...section("Journey")}>
            <Heading on={active === "Journey"}>My journey</Heading>
            <ol className="portfolio-journey">
              {timeline.map((t) => (
                <li key={t.year}>
                  <span>{t.year}</span>
                  <div>
                    <h3>{t.title}</h3>
                    <p>{t.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section {...section("Contact")}>
            <Heading on={active === "Contact"}>Let's connect</Heading>
            <p>Always down to chat about code, tech, or gaming.</p>
            <div className="links">
              <Link to="/contact">Contact me</Link>
            </div>
          </section>

          <footer className="portfolio-footer">
            <span>© 2026 Evan Ducas</span>
            <a
              href="https://github.com/aprettygoodprogramer"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </footer>
        </div>
      </div>
    </Page>
  );
};

export default Portfoli;
