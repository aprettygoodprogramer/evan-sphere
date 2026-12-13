import Page from "../components/Page";
import GithubIcon from "../components/GithubIcon";
import { Mail } from "lucide-react";
import "./contact.css";

function Contact() {
  return (
    <Page title="Contact" centered>
      <div className="page-head">
        <h1>Let's connect</h1>
        <p>Always down to chat about code, tech, or gaming.</p>
      </div>

      <div className="contact-ways">
        <a href="mailto:hello@evan-sphere.com">
          <Mail size={20} aria-hidden />
          hello@evan-sphere.com
        </a>
        <a
          href="https://github.com/aprettygoodprogramer"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GithubIcon size={20} />
          aprettygoodprogramer
        </a>
      </div>

      <div className="links contact-sites">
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
    </Page>
  );
}

export default Contact;
