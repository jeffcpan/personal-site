"use client";

import { useEffect, useRef, useState } from "react";
import { chapters } from "@/content/site";

// One sticky stage. Scroll progress p runs 0..N-1; chapter i is fully
// shown around p = i, and the camera moves between chapters in the
// middle of each segment so the text has time to be read.
const HOLD = 0.32; // fraction of a segment held still before the move starts

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => t * t * (3 - 2 * t);

export default function Story() {
  const root = useRef<HTMLElement>(null);
  const scenes = useRef<(HTMLDivElement | null)[]>([]);
  const texts = useRef<(HTMLDivElement | null)[]>([]);
  const mist = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const n = chapters.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const draw = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const span = el.offsetHeight - window.innerHeight;
      const p = clamp(-rect.top / span) * (n - 1);
      const seg = Math.min(Math.floor(p), n - 2);
      const f = p - seg;
      const g = ease(clamp((f - HOLD) / (1 - 2 * HOLD)));
      const still = reduce.matches;

      scenes.current.forEach((s, i) => {
        if (!s) return;
        let op = 0;
        let scale = 1;
        let y = 0;
        if (i === seg) {
          op = 1;
          scale = still ? 1 : 1 + 0.04 * clamp(f / HOLD) + 0.9 * g * g;
          y = still ? 0 : -1.5 * clamp(f / HOLD);
        } else if (i === seg + 1) {
          op = ease(clamp((g - 0.45) / 0.35));
          scale = still ? 1 : 1.12 - 0.12 * g;
        } else if (i < seg) {
          op = 0;
        }
        s.style.opacity = String(op);
        s.style.visibility = op > 0 ? "visible" : "hidden";
        s.style.transform = `translate3d(0, ${y}%, 0) scale(${scale})`;
      });

      if (mist.current) {
        const m = still ? 0 : Math.sin(Math.PI * g) ** 1.6;
        mist.current.style.opacity = String(m * 0.92);
        mist.current.style.background = `radial-gradient(60% 50% at 50% 50%, ${chapters[seg].mist} 0%, ${chapters[seg].mist}ee 45%, ${chapters[seg].mist}00 100%), linear-gradient(${chapters[seg].mist}aa, ${chapters[seg].mist}aa)`;
      }

      texts.current.forEach((t, i) => {
        if (!t) return;
        const d = Math.abs(p - i);
        const o = clamp(1 - (d - 0.18) / 0.14);
        t.style.opacity = String(o);
        t.style.transform = `translate3d(0, ${(p - i) * -40}px, 0)`;
        t.style.visibility = o > 0.01 ? "visible" : "hidden";
        t.setAttribute("aria-hidden", o > 0.5 ? "false" : "true");
      });

      if (bar.current) bar.current.style.transform = `scaleX(${p / (n - 1)})`;
      setActive(Math.round(p));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const q = new URLSearchParams(window.location.search).get("p");
    if (q !== null) {
      const span = el.offsetHeight - window.innerHeight;
      window.scrollTo(0, el.offsetTop + (span * Number(q)) / (n - 1));
    }
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduce.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduce.removeEventListener("change", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [n]);

  const jump = (i: number) => {
    const el = root.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    const top = el.offsetTop + (span * i) / (n - 1);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section ref={root} className="story" style={{ height: `${n * 130}vh` }} aria-label="Story">
      <div className="stage">
        {chapters.map((c, i) => (
          <div
            key={c.id}
            ref={(e) => {
              scenes.current[i] = e;
            }}
            className="scene"
            style={{ transformOrigin: c.zoomTo, opacity: i === 0 ? 1 : 0, zIndex: i }}
          >
            <img
              src={`/art/${c.image}-full.webp`}
              srcSet={`/art/${c.image}-sm.webp 1200w, /art/${c.image}-full.webp 2400w`}
              sizes="100vw"
              alt={c.alt}
              style={{ objectPosition: c.focus }}
              loading={i < 2 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              decoding="async"
            />
          </div>
        ))}
        <div ref={mist} className="mist" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />

        {chapters.map((c, i) => (
          <div
            key={c.id}
            id={c.id}
            ref={(e) => {
              texts.current[i] = e;
            }}
            className={`copy ${c.side}${c.dark ? " dark" : ""}`}
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <p className="kicker">
              <span className="seal" aria-hidden="true">{c.seal}</span>
              {c.kicker}
            </p>
            {i === 0 ? <h1>{c.title}</h1> : <h2>{c.title}</h2>}
            {c.body.map((b) => (
              <p key={b} className="body">{b}</p>
            ))}
            {c.stats && (
              <dl className="stats">
                {c.stats.map((s) => (
                  <div key={s.label}>
                    <dt>{s.value}</dt>
                    <dd>{s.label}</dd>
                  </div>
                ))}
              </dl>
            )}
            {c.link && (
              <a className="go" href={c.link.href} target="_blank" rel="noopener noreferrer">
                {c.link.label}
                <span aria-hidden="true"> ↗</span>
              </a>
            )}
            {i === 0 && (
              <p className="hint" aria-hidden="true">
                <span className="line" /> Scroll
              </p>
            )}
            {i === n - 1 && (
              <a className="go" href="#menu">
                See the menu <span aria-hidden="true">↓</span>
              </a>
            )}
          </div>
        ))}

        <nav className={`rail${chapters[active].dark ? " dark" : ""}`} aria-label="Chapters">
          {chapters.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => jump(i)}
              aria-current={active === i ? "step" : undefined}
              className={active === i ? "on" : ""}
            >
              <span className="mark" aria-hidden="true">{c.seal}</span>
              <span className="name">{c.label}</span>
            </button>
          ))}
        </nav>
        <div className="progress" aria-hidden="true">
          <div ref={bar} />
        </div>
      </div>
    </section>
  );
}
