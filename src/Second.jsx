import { useEffect, useRef, useState } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .s2-root {
    font-family: 'Inter', sans-serif;
    background: #0d0d0d;
    color: #fff;
    width: 100%;
  }

  /* ── Top divider ── */
  .s2-divider {
    height: 1px;
    background: linear-gradient(to right, transparent, rgba(255,255,255,0.1), transparent);
  }

  /* ── Main section ── */
  .s2-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 7rem 2rem 6rem;
  }

  /* ── Circle icon ── */
  .s2-icon-wrap {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: radial-gradient(circle at 38% 38%, #3a3a3a, #111);
    border: 1px solid rgba(255,255,255,0.12);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 3rem;
    box-shadow: 0 8px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08);
    animation: s2-fadein 0.7s ease both;
  }

  .s2-icon-wrap svg {
    width: 36px;
    height: 36px;
    opacity: 0.9;
  }

  /* ── Big statement text ── */
  .s2-statement {
    font-size: clamp(1.6rem, 3.5vw, 2.6rem);
    font-weight: 500;
    line-height: 1.35;
    letter-spacing: -0.02em;
    max-width: 780px;
    color: #fff;
    margin-bottom: 3rem;
    animation: s2-fadein 0.7s 0.15s ease both;
  }

  /* ── Learn More button ── */
  .s2-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.15);
    color: #fff;
    padding: 0.9rem 2rem;
    border-radius: 0.6rem;
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    text-decoration: none;
    backdrop-filter: blur(6px);
    overflow: hidden;
    transition: background 0.25s, border-color 0.25s;
    animation: s2-fadein 0.7s 0.28s ease both;
  }

  .s2-btn:hover {
    background: rgba(255,255,255,0.14);
    border-color: rgba(255,255,255,0.28);
  }

  /* Text slide on hover */
  .s2-btn-text {
    position: relative;
    display: inline-block;
    overflow: hidden;
    height: 1.2em;
    line-height: 1.2em;
  }

  .s2-btn-text-inner {
    display: block;
    transition: transform 0.4s cubic-bezier(0.76, 0, 0.24, 1);
  }

  .s2-btn-text-inner::after {
    content: attr(data-text);
    position: absolute;
    left: 0;
    top: 100%;
    white-space: nowrap;
  }

  .s2-btn:hover .s2-btn-text-inner { transform: translateY(-100%); }

  .s2-btn-arrow {
    display: inline-block;
    font-size: 1rem;
    transition: transform 0.35s cubic-bezier(0.76, 0, 0.24, 1);
  }

  .s2-btn:hover .s2-btn-arrow { transform: translateX(5px); }

  /* ── Stats row ── */
  .s2-stats {
    width: 100%;
    display: flex;
    align-items: stretch;
    justify-content: center;
    border-top: 1px solid rgba(255,255,255,0.08);
    border-bottom: 1px solid rgba(255,255,255,0.08);
    padding: 3.5rem 2rem;
    gap: 0;
  }

  .s2-stat {
    flex: 1;
    max-width: 340px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    padding: 0 2rem;
    position: relative;
    animation: s2-fadein 0.7s ease both;
  }

  /* Vertical dividers between stats */
  .s2-stat + .s2-stat::before {
    content: '';
    position: absolute;
    left: 0;
    top: 10%;
    height: 80%;
    width: 1px;
    background: rgba(255,255,255,0.12);
  }

  .s2-stat-label {
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.35);
  }

  .s2-stat-value {
    font-size: clamp(3rem, 6vw, 4.5rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1;
    color: #fff;
  }

  @keyframes s2-fadein {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 600px) {
    .s2-stats { flex-direction: column; gap: 2.5rem; }
    .s2-stat + .s2-stat::before { display: none; }
    .s2-section { padding: 5rem 1.5rem 4rem; }
  }
`;

// prefix = "$", suffix = "M+" etc.
const STATS = [
  { label: "Performance Snapshot", prefix: "$", target: 5,   suffix: "M+" },
  { label: "Digital Reach",        prefix: "",  target: 250, suffix: "+"  },
  { label: "Client Trust",         prefix: "",  target: 98,  suffix: "%"  },
];

// Easing: ease-out cubic
function easeOut(t) {
  return 1 - Math.pow(1 - t, 3);
}

function CountUp({ prefix, target, suffix, duration = 2000, start }) {
  const [count, setCount] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOut(progress);
      setCount(Math.round(eased * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [start, target, duration]);

  return (
    <span className="s2-stat-value">
      {prefix}{count}{suffix}
    </span>
  );
}

export default function Second() {
  const injected   = useRef(false);
  const statsRef   = useRef(null);
  const [fired, setFired] = useState(false);

  useEffect(() => {
    if (injected.current) return;
    injected.current = true;
    const id = "s2-styles";
    if (!document.getElementById(id)) {
      const tag = document.createElement("style");
      tag.id = id;
      tag.textContent = css;
      document.head.appendChild(tag);
    }
  }, []);

  // Fire count-up when stats row enters the viewport
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setFired(true); observer.disconnect(); } },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="s2-root">
      <div className="s2-divider" />

      <section className="s2-section">

        {/* Circle icon */}
        <div className="s2-icon-wrap">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
              fill="white"
            />
          </svg>
        </div>

        {/* Statement */}
        <p className="s2-statement">
          Our team of data scientists, engineers, and creatives craft tailored AI solutions
          that solve real-world challenges across industries.
        </p>

        {/* Learn More CTA */}
        <a href="#" className="s2-btn">
          <span className="s2-btn-text">
            <span className="s2-btn-text-inner" data-text="LEARN MORE">
              LEARN MORE
            </span>
          </span>
          <span className="s2-btn-arrow">→</span>
        </a>
      </section>

      {/* Stats with count-up */}
      <div className="s2-stats" ref={statsRef}>
        {STATS.map((s, i) => (
          <div className="s2-stat" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
            <span className="s2-stat-label">{s.label}</span>
            <CountUp
              prefix={s.prefix}
              target={s.target}
              suffix={s.suffix}
              duration={2000 + i * 200}
              start={fired}
            />
          </div>
        ))}
      </div>

      <div className="s2-divider" />
    </div>
  );
}