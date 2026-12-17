"use client";

import { useRef } from "react";
import { developer } from "@/content";

// "Website by" credit. One native <dialog>: a centred pop-up above 640px,
// a bottom sheet (drawer) at 640px and below (see .dev-credit in globals.css).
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
        onClick={() => dialog.current!.showModal()}
      >
        Website by {developer.name}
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
          <p className="footer-label">{developer.role}</p>
          <h2 id="dev-credit-title">{developer.name}</h2>
          <p>Designed and built this website for Homebody Cafe.</p>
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
          <form method="dialog">
            <button className="pill">Close</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
