import { useEffect, useRef, useState } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap');

  .t10-root {
    font-family: 'Inter', sans-serif;
    background: #0d0d0d;
    color: #fff;
    width: 100%;
    padding: 6rem 2rem 7rem;
    overflow: hidden;
  }

  /* ── Header ── */
  .t10-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin-bottom: 4rem;
  }

  .t10-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 999px;
    padding: 0.45rem 1.1rem 0.45rem 0.55rem;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.7);
    margin-bottom: 1.5rem;
    backdrop-filter: blur(6px);
    opacity: 0;
    transform: translateY(16px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .t10-badge.visible { opacity: 1; transform: translateY(0); }

  .t10-badge-icon {
    width: 24px; height: 24px;
    background: radial-gradient(circle at 38% 38%, #3a3a3a, #111);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.8rem;
    border: 1px solid rgba(255,255,255,0.1);
  }

  .t10-heading {
    font-size: clamp(2.2rem, 5vw, 3.6rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.1;
    margin-bottom: 1rem;
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s 0.1s ease, transform 0.6s 0.1s ease;
  }
  .t10-heading.visible { opacity: 1; transform: translateY(0); }

  .t10-sub {
    font-size: 0.93rem;
    color: rgba(255,255,255,0.4);
    margin-bottom: 2rem;
    opacity: 0;
    transform: translateY(16px);
    transition: opacity 0.6s 0.18s ease, transform 0.6s 0.18s ease;
  }
  .t10-sub.visible { opacity: 1; transform: translateY(0); }

  /* ── Explore All button ── */
  .t10-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.14);
    color: #fff;
    padding: 0.8rem 1.8rem;
    border-radius: 0.65rem;
    font-size: 0.82rem;
    font-weight: 600;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    text-decoration: none;
    backdrop-filter: blur(6px);
    overflow: hidden;
    transition: background 0.25s, border-color 0.25s;
    opacity: 0;
    transform: translateY(14px);
    animation: none;
  }
  .t10-btn.visible {
    opacity: 1;
    transform: translateY(0);
    transition: opacity 0.6s 0.26s ease, transform 0.6s 0.26s ease,
                background 0.25s, border-color 0.25s;
  }
  .t10-btn:hover {
    background: rgba(255,255,255,0.14);
    border-color: rgba(255,255,255,0.25);
  }

  .t10-btn-text {
    position: relative; display: inline-block;
    overflow: hidden; height: 1.2em; line-height: 1.2em;
  }
  .t10-btn-inner {
    display: block;
    transition: transform 0.4s cubic-bezier(0.76, 0, 0.24, 1);
  }
  .t10-btn-inner::after {
    content: attr(data-text);
    position: absolute; left: 0; top: 100%; white-space: nowrap;
  }
  .t10-btn:hover .t10-btn-inner { transform: translateY(-100%); }
  .t10-btn-arrow {
    display: inline-block;
    transition: transform 0.35s cubic-bezier(0.76, 0, 0.24, 1);
  }
  .t10-btn:hover .t10-btn-arrow { transform: translateX(5px); }

  /* ── Icon grid ── */
  .t10-grid-wrap {
    max-width: 900px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .t10-row {
    display: flex;
    justify-content: center;
    gap: 1rem;
  }

  /* ── Icon tile ── */
  .t10-tile {
    width: 88px;
    height: 88px;
    border-radius: 1.1rem;
    background: #1a1a1a;
    border: 1px solid rgba(255,255,255,0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    flex-shrink: 0;
    cursor: pointer;
    position: relative;
    opacity: 0;
    transform: scale(0.7) translateY(20px);
    transition:
      opacity 0.55s cubic-bezier(0.34, 1.3, 0.64, 1),
      transform 0.55s cubic-bezier(0.34, 1.3, 0.64, 1),
      border-color 0.25s,
      box-shadow 0.25s,
      background 0.25s;
  }

  .t10-tile.visible {
    opacity: 1;
    transform: scale(1) translateY(0);
  }

  /* Middle row center tile — larger, circular, highlighted */
  .t10-tile.featured {
    width: 96px;
    height: 96px;
    border-radius: 50%;
    background: radial-gradient(circle at 38% 38%, #2e2e2e, #111);
    border-color: rgba(255,255,255,0.15);
    box-shadow: 0 0 40px rgba(255,255,255,0.06);
    font-size: 1.8rem;
  }

  .t10-tile:hover {
    background: #222;
    border-color: rgba(255,255,255,0.2);
    box-shadow: 0 8px 30px rgba(0,0,0,0.5);
    transform: scale(1.08) translateY(-3px) !important;
    z-index: 2;
  }

  /* Tooltip on hover */
  .t10-tile::after {
    content: attr(data-label);
    position: absolute;
    bottom: calc(100% + 8px);
    left: 50%;
    transform: translateX(-50%) translateY(4px);
    background: rgba(255,255,255,0.1);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 0.4rem;
    padding: 0.25rem 0.6rem;
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    color: rgba(255,255,255,0.75);
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s, transform 0.2s;
    font-family: 'Inter', sans-serif;
  }

  .t10-tile:hover::after {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }

  /* Subtle floating animation on visible tiles */
  .t10-tile.visible.float {
    animation: t10-float 4s ease-in-out infinite;
  }

  @keyframes t10-float {
    0%, 100% { transform: scale(1) translateY(0); }
    50%       { transform: scale(1) translateY(-5px); }
  }

  @media (max-width: 640px) {
    .t10-tile { width: 64px; height: 64px; font-size: 1.1rem; border-radius: 0.85rem; }
    .t10-tile.featured { width: 72px; height: 72px; }
    .t10-row { gap: 0.6rem; }
    .t10-grid-wrap { gap: 0.6rem; }
  }
`;

// 3 rows of icons matching the screenshot layout
const ROWS = [
  [
    { icon: "◻",  label: "Frames",     float: false },
    { icon: "⬜",  label: "Sheets",     float: true  },
    { icon: "≋",  label: "Notion",     float: false },
    { icon: "✳",  label: "Spark",      float: true  },
    { icon: "◎",  label: "Layers",     float: false },
  ],
  [
    { icon: "◉",  label: "Target",     float: true  },
    { icon: "⟋",  label: "Slash",      float: false },
    { icon: "S",  label: "Stripe",     float: true  },
    { icon: "🌙", label: "Infranex",   float: false, featured: true },
    { icon: "⊞",  label: "Grid",       float: true  },
    { icon: "≋",  label: "Ripple",     float: false },
    { icon: "☻",  label: "Buddy",      float: true  },
  ],
  [
    { icon: "⊛",  label: "Stack",      float: false },
    { icon: "✦",  label: "Bloom",      float: true  },
    { icon: "✳",  label: "Spark",      float: false },
    { icon: "✧",  label: "Glint",      float: true  },
    { icon: "❋",  label: "Burst",      float: false },
  ],
];

export default function Ten() {
  const injected  = useRef(false);
  const headerRef = useRef(null);
  const tileRefs  = useRef([]);

  const [headerVis, setHeaderVis] = useState(false);
  const [tileVis, setTileVis]     = useState({});

  useEffect(() => {
    if (injected.current) return;
    injected.current = true;
    const id = "t10-styles";
    if (!document.getElementById(id)) {
      const tag = document.createElement("style");
      tag.id = id;
      tag.textContent = css;
      document.head.appendChild(tag);
    }
  }, []);

  // Header
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setHeaderVis(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Tiles — staggered cascade
  useEffect(() => {
    tileRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            setTimeout(() => {
              setTileVis(prev => ({ ...prev, [idx]: true }));
            }, idx * 55);
            obs.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      obs.observe(el);
    });
  }, []);

  let globalIdx = 0;

  return (
    <div className="t10-root">

      {/* Header */}
      <div className="t10-header" ref={headerRef}>
        <div className={`t10-badge${headerVis ? " visible" : ""}`}>
          <div className="t10-badge-icon">🌙</div>
          INTEGRATION
        </div>
        <h2 className={`t10-heading${headerVis ? " visible" : ""}`}>
          Effortless Connectivity
        </h2>
        <p className={`t10-sub${headerVis ? " visible" : ""}`}>
          Task AI Management was founded by a team of productivity hackers.
        </p>
        <a href="#" className={`t10-btn${headerVis ? " visible" : ""}`}>
          <span className="t10-btn-text">
            <span className="t10-btn-inner" data-text="EXPLORE ALL">EXPLORE ALL</span>
          </span>
          <span className="t10-btn-arrow">→</span>
        </a>
      </div>

      {/* Icon grid */}
      <div className="t10-grid-wrap">
        {ROWS.map((row, ri) => (
          <div className="t10-row" key={ri}>
            {row.map((tile, ti) => {
              const idx = globalIdx++;
              const isVis = !!tileVis[idx];
              return (
                <div
                  key={ti}
                  data-label={tile.label}
                  className={[
                    "t10-tile",
                    tile.featured ? "featured" : "",
                    isVis ? "visible" : "",
                    isVis && tile.float ? "float" : "",
                  ].filter(Boolean).join(" ")}
                  ref={el => tileRefs.current[idx] = el}
                  style={{
                    transitionDelay: isVis ? `0ms` : "0ms",
                    animationDelay: `${ti * 0.4}s`,
                  }}
                >
                  {tile.icon}
                </div>
              );
            })}
          </div>
        ))}
      </div>

    </div>
  );
}