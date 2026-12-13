import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Ball from "../components/Ball";
import GithubIcon from "../components/GithubIcon";
import { experiments, portfolioPage } from "../pages";
import "./home.css";

const allPages = [portfolioPage, ...experiments];

const ballPoints = allPages.map((page) => ({
  id: page.to,
  tag: page.tag,
  label: page.title.toLowerCase(),
}));

// The faint grid, brighter around the pointer
function GridBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      ref.current?.style.setProperty("--x", `${e.pageX}px`);
      ref.current?.style.setProperty("--y", `${e.pageY}px`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return <div ref={ref} className="home-grid" aria-hidden="true" />;
}

function App() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <GridBackground />

      <header className="home-intro">
        <h1>Evan Ducas</h1>
        <p>Hey, I'm Evan. I'm a 16 year old programmer.</p>

        <nav className="links home-nav">
          <Link to="/about">more about me</Link>
          <Link to="/portfolio">my portfolio</Link>
          <Link to="/contact">contact me</Link>
        </nav>

        <a
          href="https://github.com/aprettygoodprogramer"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="home-github"
        >
          <GithubIcon size={24} />
        </a>

        <div className="home-sites">
          <a href="https://evanducas.com" target="_blank" rel="noopener noreferrer">
            evanducas.com
          </a>
          <a href="https://quizlitic.com" target="_blank" rel="noopener noreferrer">
            quizlitic.com
          </a>
          <a href="https://particular.life" target="_blank" rel="noopener noreferrer">
            particular.life
          </a>
        </div>
      </header>

      <Ball
        className="home-ball"
        points={ballPoints}
        onSelect={navigate}
        cameraZ={4.2}
      />

      <section className="home-all">
        <h2 className="rule-head">Everything on the site</h2>
        <ul>
          {allPages.map((page) => (
            <li key={page.to}>
              <Link to={page.to} className="entry">
                <h3>{page.title}</h3>
                <p>{page.desc}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;
