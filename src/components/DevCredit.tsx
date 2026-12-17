"use client";

import { useRef } from "react";
import { developer } from "@/content";

// "Built by jn." credit. One native <dialog>: a centred pop-up above 640px,
// a bottom sheet (drawer) at 640px and below (see .dev-credit in globals.css).

// The developer's "jn." mark (from the portfolio favicon), without its tile:
// letters take the text colour, the full stop keeps the portfolio's light blue.
const JnMark = () => (
  <svg
    className="jn-mark"
    viewBox="0 0 958 869"
    aria-hidden="true"
    focusable="false"
  >
    <g transform="translate(3.4 718.6) scale(1 -1)">
      <path
        fill="currentColor"
        d="M-3.4 -150V-50.8H50.4Q78.8 -50.8 94 -38.5Q109.2 -26.2 109.2 8.4V534H237.2V4.4Q237.2 -78.4 200 -114.2Q162.8 -150 73.2 -150ZM106.8 605.4V718.6H239.6V605.4ZM308.4 0V534H424.2L429.2 384.2L413.6 390.4Q422 446.2 446.8 480.3Q471.6 514.4 507.9 530.2Q544.2 546 587.2 546Q646.2 546 686.5 520.2Q726.8 494.4 747.7 448.9Q768.6 403.4 768.6 343.4V0H640.6V302.2Q640.6 347.2 631.9 378.3Q623.2 409.4 602.8 425.7Q582.4 442 548 442Q496.6 442 466.5 406.1Q436.4 370.2 436.4 302.2V0Z"
      />
      <path fill="#9dbdff" d="M808.2 0V139.8H954.4V0Z" />
    </g>
  </svg>
);
export default function DevCredit() {
  const dialog = useRef<HTMLDialogElement>(null);
  const links = [
    {
      label: "Email",
      value: developer.email,
      href: `mailto:${developer.email}`,
    },
    { label: "LinkedIn", value: "in/johnneomlpz", href: developer.linkedin },
    {
      label: "Portfolio",
      value: "johnneo-portfolio.netlify.app",
      href: developer.portfolio,
    },
  ];

  return (
    <>
      <button
        type="button"
        className="dev-credit-open"
        aria-haspopup="dialog"
        aria-label={`Built by ${developer.name}`}
        onClick={() => dialog.current!.showModal()}
      >
        <span>Built by</span>
        <JnMark />
      </button>
      <dialog
        ref={dialog}
        className="dev-credit"
        aria-labelledby="dev-credit-title"
        // A click on the backdrop lands on the dialog element itself.
        onClick={(event) =>
          event.target === event.currentTarget && dialog.current!.close()
        }
      >
        <div className="dev-credit-body">
          <span className="dev-credit-handle" aria-hidden="true" />
          <div className="dev-credit-head">
            <img src="/dev/memoji.webp" alt="" width="64" height="64" />
            <div>
              <h2 id="dev-credit-title">{developer.name}</h2>
              <p>
                {developer.role} · {developer.based}
              </p>
            </div>
          </div>
          <p className="dev-credit-status">{developer.availability}</p>
          <ul>
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith("http") && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                >
                  <small>{l.label}</small>
                  <span>{l.value}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="dev-credit-actions">
            <a
              className="pill"
              href={developer.contact}
              target="_blank"
              rel="noopener noreferrer"
            >
              Let&rsquo;s talk ↗
            </a>
            <form method="dialog">
              <button className="pill pill-line">Close</button>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
}
