import Link from "next/link";
import { person } from "../config/config";

export const SiteHeader = () => (
  <header className="site-header">
    <div className="wrap site-header__inner">
      <p className="site-header__id">
        <Link href="/" className="site-header__name">
          {person.name}
        </Link>
        <span className="site-header__where">{person.location}</span>
      </p>
      <nav aria-label="Main">
        <ul className="site-header__nav">
          <li>
            <a href="#work">Work</a>
          </li>
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#ai-apps">AI apps</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href={person.resume} target="_blank" rel="noreferrer">
              View résumé
            </a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
);
