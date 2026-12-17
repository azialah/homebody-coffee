"use client";

import { PH } from "country-flag-icons/react/3x2";
import { business, warmth } from "@/content";
import CurvedLoop from "./vendor/CurvedLoop";
import ClickSpark from "./vendor/ClickSpark";
import DevCredit from "./DevCredit";

// `base` is "" on the home page and "/" on other pages.
export default function Footer({ base = "" }: { base?: string }) {
  const content = (
    <div className="footer-inner">
      <div className="footer-top">
        <img
          className="footer-logo"
          src="/images/wordmark.png"
          alt={business.name}
        />
        <nav className="footer-nav" aria-label="Footer">
          <p className="footer-label">Explore</p>
          <ul>
            <li>
              <a href={`${base}#drinks`}>Iced drinks</a>
            </li>
            <li>
              <a href="/menu">Our menu</a>
            </li>
            <li>
              <a href="/story">Our story</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
            <li>
              <a href={`${base}#visit`}>Visit us</a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="footer-warmth">
        <PH className="footer-flag" title="Philippines" />
        <div>
          <p className="footer-motto">{warmth.motto}</p>
          <p>{warmth.statement}</p>
          <p className="footer-label">
            Proudly Filipino · {business.locality}, {business.region}
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {business.name} · Est. {business.founded}
        </span>
        <a href="#top">Back to top ↑</a>
        <DevCredit />
      </div>
    </div>
  );

  return (
    <footer className="site-footer">
      <ClickSpark
        sparkColor={["#ffe17a", "#fff9ed"]}
        sparkCount={10}
        shape="star"
      >
        <div className="footer-loop">
          <CurvedLoop
            marqueeText={`Good coffee ✳ Slow days ✳ ${warmth.motto.replace(/\.$/, "")} ✳ `}
            speed={1.2}
            curveAmount={140}
            fontSize={84}
            fontWeight={800}
            color="#ffe17a"
            className="footer-loop-text"
          />
        </div>
        {content}
      </ClickSpark>
    </footer>
  );
}
