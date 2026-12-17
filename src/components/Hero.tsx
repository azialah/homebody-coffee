"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { business, featured, iced } from "@/content";
import HeroBlob from "./HeroBlob";
import { applyTheme, saveDrink, savedDrinkIndex } from "@/theme";

const start = iced.findIndex((d) => d.id === featured);
const pad = (n: number) => String(n).padStart(2, "0");
const PAUSE = "M4 3h4v12H4zm6 0h4v12h-4z";
const PLAY = "M5 2L16 9 5 16Z";

export default function Hero() {
  const art = useRef<HTMLElement>(null);
  const flood = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const [selected, setSelected] = useState(start);
  const [loaded, setLoaded] = useState([start]);
  const [failed, setFailed] = useState(false);
  const stillRef = useRef(false);
  const wanted = useRef(start);
  const decoded = useRef(new Set([start]));
  const bounces = useRef(new Map<Element, Animation>());
  const drink = iced[selected];

  // Motion stops when paused, offscreen, in a hidden tab, or under reduced motion.
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const sync = () => {
      const s = paused || !visible || document.hidden || reduced.matches;
      stillRef.current = s;
      setStill(s);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(art.current!);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    sync();
    setReady(true);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [paused]);

  useEffect(() => {
    if (!still) return;
    art.current!.style.removeProperty("--x");
    art.current!.style.removeProperty("--y");
    bounces.current.forEach((a) => a.cancel());
    bounces.current.clear();
  }, [still]);

  const choose = useCallback(async (index: number) => {
    const target = (index + iced.length) % iced.length;
    wanted.current = target;
    if (!decoded.current.has(target)) {
      const img = new Image();
      img.src = `/images/${iced[target].id}.webp`;
      try {
        await img.decode();
      } catch {
        if (wanted.current === target) setFailed(true);
        return;
      }
      if (wanted.current !== target) return;
      decoded.current.add(target);
      setLoaded((l) => (l.includes(target) ? l : [...l, target]));
    }
    setFailed(false);
    setSelected(target);
  }, []);

  // Menu links in the page ask for a drink by index.
  useEffect(() => {
    const onDrink = (e: Event) => {
      choose((e as CustomEvent<number>).detail);
      next.current?.focus({ preventScroll: true });
    };
    window.addEventListener("homebody:drink", onDrink);
    return () => window.removeEventListener("homebody:drink", onDrink);
  }, [choose]);

  // A newly mounted cup joins the float in phase with the first one.
  useLayoutEffect(() => {
    const drift = (el: Element) =>
      el
        .getAnimations()
        .find((a) => a instanceof CSSAnimation && a.animationName === "drift");
    const cups = art.current!.querySelectorAll(".cup");
    const lead = cups[0] && drift(cups[0]);
    cups.forEach((cup) => {
      const a = drift(cup);
      if (a && lead && a !== lead) a.currentTime = lead.currentTime;
    });
  }, [loaded]);

  // Commits the drink colour to the whole site (see src/theme.ts).
  const setHero = applyTheme;

  // New colour grows out of the cup as a morphing blob, then commits to the whole site.
  const painted = useRef(iced[start].hero);
  useEffect(() => {
    const color = drink.hero;
    // Skip a stale run from the render before a restored drink took effect.
    if (iced[wanted.current].hero !== color || color === painted.current)
      return;
    painted.current = color;
    saveDrink(drink.id);
    if (stillRef.current) {
      setHero(color);
      return;
    }
    const r = art.current!.getBoundingClientRect();
    const x = r.left + r.width / 2 + scrollX;
    const y = r.top + r.height / 2 + scrollY;
    const bottom =
      document.querySelector(".wave")!.getBoundingClientRect().bottom + scrollY;
    const reach = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, bottom - y),
    );
    flood.current!.style.height = bottom + "px";
    const blob = document.createElement("i");
    Object.assign(blob.style, {
      left: x + "px",
      top: y + "px",
      width: reach * 2.4 + "px",
      height: reach * 2.4 + "px",
      background: color,
    });
    flood.current!.append(blob);
    blob
      .animate(
        [
          {
            scale: 0,
            rotate: "0deg",
            borderRadius: "42% 58% 63% 37% / 41% 44% 56% 59%",
          },
          {
            scale: 0.35,
            borderRadius: "63% 37% 45% 55% / 55% 62% 38% 45%",
            offset: 0.4,
          },
          { scale: 1, rotate: "50deg", borderRadius: "50%" },
        ],
        { duration: 950, easing: "cubic-bezier(.55,0,.25,1)" },
      )
      .finished.then(() => {
        setHero(color);
        blob.remove();
      });
  }, [drink.hero]);

  // Props pop in when they change.
  const shownProps = useRef(iced[start].props.join());
  useEffect(() => {
    if (iced[wanted.current].props !== drink.props) return;
    if (drink.props.join() === shownProps.current) return;
    const before = shownProps.current.split(",");
    shownProps.current = drink.props.join();
    if (stillRef.current) return;
    art.current!.querySelectorAll(".prop").forEach((el, i) => {
      if (before[i] !== drink.props[i])
        el.animate(
          { scale: [0.3, 1], opacity: [0, 1] },
          { duration: 450, easing: "cubic-bezier(.2,.8,.3,1.3)" },
        );
    });
  }, [drink.props]);

  // Returning visitors see the drink they last picked; <head> already applied its colour.
  useLayoutEffect(() => {
    const saved = savedDrinkIndex();
    if (saved < 0 || saved === start) return;
    wanted.current = saved;
    painted.current = iced[saved].hero;
    shownProps.current = iced[saved].props.join();
    setLoaded((l) => (l.includes(saved) ? l : [...l, saved]));
    setSelected(saved);
  }, []);

  // Pointer parallax and swipe.
  const swipeStart = useRef<PointerEvent | null>(null);
  const swiped = useRef(false);
  const onPointerMove = (e: React.PointerEvent) => {
    if (stillRef.current || e.pointerType === "touch") return;
    const rect = art.current!.getBoundingClientRect();
    art.current!.style.setProperty(
      "--x",
      (e.clientX - rect.left - rect.width / 2) * 0.035 + "px",
    );
    art.current!.style.setProperty(
      "--y",
      (e.clientY - rect.top - rect.height / 2) * 0.028 + "px",
    );
  };
  const onPointerLeave = () => {
    art.current!.style.removeProperty("--x");
    art.current!.style.removeProperty("--y");
  };
  const onPointerDown = (e: React.PointerEvent) => {
    swiped.current = false;
    if (e.isPrimary && !(e.target as Element).closest(".motion"))
      swipeStart.current = e.nativeEvent;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = swipeStart.current;
    if (s?.pointerId !== e.pointerId) return;
    swipeStart.current = null;
    const dx = e.clientX - s.clientX;
    const dy = e.clientY - s.clientY;
    if (Math.abs(dx) > Math.max(36, Math.abs(dy) * 1.5)) {
      swiped.current = true;
      choose(selected + (dx < 0 ? 1 : -1));
    }
  };
  const onClickCapture = (e: React.MouseEvent) => {
    if (swiped.current && e.detail) {
      e.stopPropagation();
      swiped.current = false;
    }
  };

  const bounce = () => {
    if (stillRef.current) return;
    art
      .current!.querySelectorAll('img:not(.cup),.cup[alt]:not([alt=""])')
      .forEach((layer, i) => {
        bounces.current.get(layer)?.cancel();
        bounces.current.set(
          layer,
          layer.animate(
            { scale: [1, 0.96, i === 1 ? 1.06 : 1.12, 1] },
            { duration: 620, easing: "ease-in-out" },
          ),
        );
      });
  };

  const label = paused ? "Resume motion" : "Pause motion";
  const artClass = [
    "art",
    ready && "ready",
    still && "still",
    paused && "paused",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <div className="flood" ref={flood} aria-hidden="true" />
      <div className="hero">
        <div className="copy">
          <small>
            {business.locality}, {business.region} · Est. {business.founded}
          </small>
          <h1>
            Good coffee.
            <br />
            Slow days.
          </h1>
          <p>A little café in Castillejos for slow sips and long catch‑ups.</p>
          <div className="actions">
            <a className="pill" href="#visit">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z" />
                <circle cx="12" cy="9" r="3" />
              </svg>
              Visit us
            </a>
            <a className="link" href="#menu">
              View menu ↓
            </a>
          </div>
        </div>
        <div className="showcase" id="drinks">
          <figure
            className={artClass}
            ref={art}
            style={{ "--tint": drink.tint } as CSSProperties}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeStart.current = null)}
            onClickCapture={onClickCapture}
          >
            <img className="splash" src="/images/splash.webp" alt="" />
            <PropSymbols />
            {drink.props.map((p, i) => (
              <svg key={i} className={`prop p${i}`} aria-hidden="true">
                <use href={`#${p}`} />
              </svg>
            ))}
            {loaded.map((i) => (
              <img
                key={iced[i].id}
                className="cup"
                width={345}
                height={501}
                src={`/images/${iced[i].id}.webp`}
                alt={i === selected ? `Homebody ${iced[i].name}` : ""}
                fetchPriority={i === start ? "high" : undefined}
                style={{
                  opacity: i === selected ? 1 : 0,
                  scale: i === selected ? "1" : ".87",
                }}
              />
            ))}
            {[0, 1, 2, 3].map((i) => (
              <img
                key={i}
                className={`ice i${i}`}
                src={`/images/ice-${i}.webp`}
                alt=""
              />
            ))}
            <Badge />
            <button
              className="nudge"
              aria-label="Give the cup a bounce"
              type="button"
              onClick={bounce}
            />
            <button
              className="motion"
              type="button"
              aria-label={label}
              title={label}
              onClick={() => setPaused((p) => !p)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={paused ? PLAY : PAUSE} />
              </svg>
            </button>
          </figure>
          <div
            className="picker"
            hidden={!ready}
            role="group"
            aria-label="Iced coffee selection"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                choose(selected + (e.key === "ArrowLeft" ? -1 : 1));
              }
            }}
          >
            <button
              type="button"
              aria-label="Previous drink"
              onClick={() => choose(selected - 1)}
            >
              ←
            </button>
            <div aria-live="polite" aria-atomic="true">
              <span className="count">
                ICED · {pad(selected + 1)} / {pad(iced.length)}
              </span>
              <strong>{drink.name}</strong>
              <span className="detail">
                {failed
                  ? "Image unavailable · Try again"
                  : `16 oz · ${drink.price}`}
              </span>
            </div>
            <button
              ref={next}
              type="button"
              aria-label="Next drink"
              onClick={() => choose(selected + 1)}
            >
              →
            </button>
          </div>
        </div>
        <HeroBlob color={drink.tint} paused={paused} />
      </div>
    </>
  );
}

function PropSymbols() {
  return (
    <svg className="defs" aria-hidden="true">
      <symbol id="bean" viewBox="0 0 40 40">
        <g transform="rotate(25 20 20)">
          <ellipse cx="20" cy="20" rx="12" ry="17" fill="#5b3220" />
          <path
            d="M20 4c-7 9 7 23 0 32"
            fill="none"
            stroke="#2e170d"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      </symbol>
      <symbol id="salt" viewBox="0 0 40 40">
        <rect
          x="9"
          y="9"
          width="22"
          height="22"
          rx="4"
          fill="#fff"
          stroke="#9fb6e8"
          strokeWidth="2"
          transform="rotate(20 20 20)"
        />
        <path
          d="M15 17l9-3"
          stroke="#dae6ff"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </symbol>
      <symbol id="caramel" viewBox="0 0 40 40">
        <path
          d="M20 3C12 16 8 21 8 27a12 12 0 0 0 24 0c0-6-4-11-12-24Z"
          fill="#d9862b"
        />
        <path
          d="M14 27a6 6 0 0 0 5 6"
          fill="none"
          stroke="#ffe0a8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </symbol>
      <symbol id="milk" viewBox="0 0 40 40">
        <path
          d="M20 3C12 16 8 21 8 27a12 12 0 0 0 24 0c0-6-4-11-12-24Z"
          fill="#fff9ed"
          stroke="#e6d6b8"
          strokeWidth="2"
        />
        <path
          d="M14 27a6 6 0 0 0 5 6"
          fill="none"
          stroke="#fff"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </symbol>
    </svg>
  );
}

function Badge() {
  return (
    <svg
      className="badge"
      aria-hidden="true"
      viewBox="0 0 150 150"
      style={{ color: "var(--b)" }}
    >
      <circle
        cx="75"
        cy="75"
        r="71"
        fill="#fff9ed"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path id="round" d="M75 21a54 54 0 1 1-.1 0" fill="none" />
      <text
        fill="currentColor"
        fontFamily="Arial"
        fontWeight="bold"
        fontSize="14"
      >
        <textPath href="#round" textLength="338">
          SLOW DAYS ✳ GOOD COFFEE ✳
        </textPath>
      </text>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      >
        <path d="M48 62h48v15a24 22 0 0 1-48 0Zm49 3q23-4 13 13-5 6-14 6M46 104h60M64 53q-8-5 0-11m16 11q-8-5 0-11" />
        <path strokeWidth="3" d="M63 73v3m17-3v3m-15 7q6 8 13 0" />
      </g>
    </svg>
  );
}
