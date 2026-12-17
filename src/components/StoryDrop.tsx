"use client";

import { useEffect, useRef } from "react";

// Cups and ice float in the air for a moment after the stage comes into view (or
// until the visitor scrolls or taps), then fall with gravity and pile up. After that, scrolling, resizing and the pointer jiggle them.
// Hand-written circle physics: no library, one rAF loop that sleeps when still or
// off screen. Reduced motion: the landed pile is computed once and shown still.

type Piece = { src: string; kind: "cup" | "ice" };
type Body = {
  el: HTMLImageElement;
  kind: Piece["kind"];
  w: number;
  h: number;
  r: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  a: number;
  va: number;
  phase: number;
};

const PIECES: Piece[] = [
  { src: "/images/americano.webp", kind: "cup" },
  { src: "/images/ice-0.webp", kind: "ice" },
  { src: "/images/latte.webp", kind: "cup" },
  { src: "/images/ice-1.webp", kind: "ice" },
  { src: "/images/sea-salt.webp", kind: "cup" },
  { src: "/images/ice-2.webp", kind: "ice" },
  { src: "/images/caramel.webp", kind: "cup" },
  { src: "/images/ice-3.webp", kind: "ice" },
  { src: "/images/spanish.webp", kind: "cup" },
  { src: "/images/ice-0.webp", kind: "ice" },
  { src: "/images/sea-latte.webp", kind: "cup" },
  { src: "/images/ice-2.webp", kind: "ice" },
];

const GRAVITY = 2400; // px/s²
const BOUNCE = 0.32;
const FRICTION = 0.985;
const STEP = 1 / 120;

export default function StoryDrop() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = stage.current!;
    const imgs = Array.from(box.querySelectorAll("img"));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let bodies: Body[] = [];
    let dropped = false;
    let visible = false;
    let raf = 0;
    let last = 0;
    let calm = 0;

    // Sizes follow the stage width; bodies start spread across the upper air.
    const layout = (keep: boolean) => {
      W = box.clientWidth;
      H = box.clientHeight;
      const cupW = Math.min(150, Math.max(78, W * 0.16));
      const iceW = cupW * 0.5;
      bodies = imgs.map((el, i) => {
        const kind = PIECES[i].kind;
        const w = kind === "cup" ? cupW : iceW;
        const h = kind === "cup" ? w * (501 / 345) : w;
        const r = kind === "cup" ? w * 0.62 : w * 0.46;
        const prev = keep ? bodies[i] : undefined;
        const col = (i + 0.5) / imgs.length;
        const a = prev?.a ?? ((i * 37) % 50) - 25;
        // Half the height of the tilted piece, plus the 8px bob, so nothing starts clipped at the top.
        const rad = (a * Math.PI) / 180;
        const top =
          (h * Math.abs(Math.cos(rad)) + w * Math.abs(Math.sin(rad))) / 2 + 12;
        return {
          el,
          kind,
          w,
          h,
          r,
          x: prev
            ? Math.min(Math.max(prev.x, r), W - r)
            : r + col * (W - 2 * r),
          y: prev
            ? Math.min(prev.y, H - r)
            : Math.max(top, H * (0.18 + (0.22 * ((i * 7) % 5)) / 4)),
          vx: prev?.vx ?? 0,
          vy: prev?.vy ?? 0,
          a,
          va: prev?.va ?? 0,
          phase: i * 1.7,
        };
      });
      bodies.forEach((b) => {
        b.el.style.width = b.w + "px";
      });
    };

    const step = (dt: number) => {
      for (const b of bodies) {
        b.vy += GRAVITY * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.a += b.va * dt;
        b.vx *= FRICTION;
        b.va *= 0.98;
        // Walls and floor; rolling on the floor turns the piece.
        if (b.y > H - b.r) {
          b.y = H - b.r;
          if (b.vy > 0) b.vy = -b.vy * BOUNCE;
          if (Math.abs(b.vy) < 30) b.vy = 0;
          b.vx *= 0.9;
          b.va = (b.vx / b.r) * (180 / Math.PI);
        }
        if (b.x < b.r) {
          b.x = b.r;
          b.vx = Math.abs(b.vx) * BOUNCE;
        } else if (b.x > W - b.r) {
          b.x = W - b.r;
          b.vx = -Math.abs(b.vx) * BOUNCE;
        }
      }
      // Circle collisions: push apart, exchange a damped impulse.
      for (let n = 0; n < 3; n++)
        for (let i = 0; i < bodies.length; i++)
          for (let j = i + 1; j < bodies.length; j++) {
            const p = bodies[i];
            const q = bodies[j];
            const dx = q.x - p.x;
            const dy = q.y - p.y;
            const min = p.r + q.r;
            const d2 = dx * dx + dy * dy;
            if (d2 >= min * min || d2 === 0) continue;
            const d = Math.sqrt(d2);
            const nx = dx / d;
            const ny = dy / d;
            const push = (min - d) / 2;
            p.x -= nx * push;
            p.y -= ny * push;
            q.x += nx * push;
            q.y += ny * push;
            const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
            if (rel < 0) {
              const imp = (-(1 + BOUNCE) * rel) / 2;
              p.vx -= imp * nx;
              p.vy -= imp * ny;
              q.vx += imp * nx;
              q.vy += imp * ny;
              p.va -= imp * 0.15;
              q.va += imp * 0.15;
            }
          }
    };

    const draw = (t: number) => {
      for (const b of bodies) {
        // Before the drop, pieces bob gently in the air.
        const bob = dropped ? 0 : Math.sin(t / 700 + b.phase) * 8;
        b.el.style.transform = `translate(${b.x - b.w / 2}px, ${b.y - b.h / 2 + bob}px) rotate(${b.a}deg)`;
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, (now - last) / 1000 || STEP);
      last = now;
      if (dropped) {
        for (let t = 0; t < dt; t += STEP) step(Math.min(STEP, dt - t));
        const moving = bodies.some(
          (b) => Math.abs(b.vx) + Math.abs(b.vy) > 4 || Math.abs(b.va) > 2,
        );
        calm = moving ? 0 : calm + dt;
      }
      draw(now);
      if (!dropped || calm < 0.6) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      calm = 0;
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const drop = () => {
      if (dropped) return;
      dropped = true;
      bodies.forEach((b, i) => {
        b.vx = ((i % 3) - 1) * 60;
        b.va = ((i % 2) * 2 - 1) * 40;
      });
      wake();
    };

    layout(false);
    draw(0);
    if (reduced) {
      dropped = true;
      for (let i = 0; i < 900; i++) step(STEP);
      draw(0);
      return;
    }

    // Scrolling releases the pieces; afterwards scroll speed jolts them.
    let lastY = scrollY;
    const onScroll = () => {
      const dy = scrollY - lastY;
      lastY = scrollY;
      if (!visible) return;
      if (!dropped) return drop();
      const kick = Math.max(-900, Math.min(900, dy * 14));
      bodies.forEach((b, i) => {
        if (b.y > H - b.r - 2) b.vy -= Math.abs(kick) * 0.6;
        b.vx += kick * 0.15 * (i % 2 ? 1 : -1);
      });
      wake();
    };
    // The pointer shoves nearby pieces in the direction it moves.
    let px = 0;
    let py = 0;
    const onPointerMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const mx = x - px;
      const my = y - py;
      px = x;
      py = y;
      if (!dropped) return;
      let hit = false;
      for (const b of bodies) {
        const d = Math.hypot(b.x - x, b.y - y);
        if (d < b.r + 24) {
          b.vx += mx * 28;
          b.vy += Math.min(0, my * 28) - 120;
          b.va += mx * 6;
          hit = true;
        }
      }
      if (hit) wake();
    };
    const onResize = () => {
      layout(true);
      if (dropped)
        bodies.forEach((b) => {
          b.vy -= 300;
        });
      wake();
    };

    // Gravity takes over on its own a moment after the stage is first seen.
    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !timer) timer = window.setTimeout(drop, 2200);
      if (visible) wake();
    });
    io.observe(box);
    const ro = new ResizeObserver(onResize);
    ro.observe(box);
    addEventListener("scroll", onScroll, { passive: true });
    box.addEventListener("pointermove", onPointerMove);
    box.addEventListener("pointerdown", drop);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      io.disconnect();
      ro.disconnect();
      removeEventListener("scroll", onScroll);
      box.removeEventListener("pointermove", onPointerMove);
      box.removeEventListener("pointerdown", drop);
    };
  }, []);

  return (
    <div ref={stage} className="story-drop" aria-hidden="true">
      {PIECES.map((p, i) => (
        <img key={i} src={p.src} alt="" draggable={false} />
      ))}
    </div>
  );
}
