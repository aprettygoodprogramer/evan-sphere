import Page from "../components/Page";
import "./about.css";

const facts = [
  "Uses Arch Linux (btw)",
  "Plays Hypixel & CS2",
  "Locked in",
  "High school sophomore",
  "Been coding since age 8",
];

const numbers = [
  ["6+", "years coding"],
  ["10+", "languages"],
  ["∞", "locked-in level"],
];

const journey = [
  ["2017", "started coding at age 8"],
  ["2020", "discovered Linux during covid"],
  ["2023", "robotics & FIRST Tech Challenge"],
  ["2025", "working on Quizlitic, heading to high school"],
];

function About() {
  return (
    <Page title="About" centered>
      <div className="page-head">
        <h1>More about me</h1>
        <p>
          I'm a passionate programmer who genuinely loves what I do. I run Arch
          Linux on my Thinkpad and Windows on my desktop. I'm always looking for
          new challenges to tackle.
        </p>
        <p>
          Currently working on some exciting projects. When I'm not coding,
          you'll find me gaming on Hypixel or CS2 — but let's be real, I'm
          usually coding.
        </p>
      </div>

      <div className="column about">
        <section>
          <h2 className="rule-head">Quick facts</h2>
          <ul>
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="rule-head">By the numbers</h2>
          <dl>
            {numbers.map(([value, label]) => (
              <div key={label}>
                <dt>{value}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="about-journey">
          <h2 className="rule-head">My journey</h2>
          <dl>
            {journey.map(([year, event]) => (
              <div key={year}>
                <dt>{year}</dt>
                <dd>{event}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </Page>
  );
}

export default About;
