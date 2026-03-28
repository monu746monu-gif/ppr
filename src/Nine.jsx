import { useEffect, useRef, useState } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

  .n9-root {
    font-family: 'Inter', sans-serif;
    background: #0d0d0d;
    color: #fff;
    width: 100%;
    padding: 6rem 2rem 7rem;
    overflow: hidden;
  }

  /* ── Header ── */
  .n9-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin-bottom: 4rem;
  }

  .n9-badge {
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
  .n9-badge.visible { opacity: 1; transform: translateY(0); }

  .n9-badge-icon {
    width: 24px; height: 24px;
    background: radial-gradient(circle at 38% 38%, #3a3a3a, #111);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.8rem;
    border: 1px solid rgba(255,255,255,0.1);
  }

  .n9-heading {
    font-size: clamp(2rem, 5vw, 3.4rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.1;
    margin-bottom: 0.9rem;
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s 0.1s ease, transform 0.6s 0.1s ease;
  }
  .n9-heading.visible { opacity: 1; transform: translateY(0); }

  .n9-sub {
    font-size: 0.93rem;
    color: rgba(255,255,255,0.4);
    opacity: 0;
    transform: translateY(14px);
    transition: opacity 0.6s 0.2s ease, transform 0.6s 0.2s ease;
  }
  .n9-sub.visible { opacity: 1; transform: translateY(0); }

  /* ── Two-column compare grid ── */
  .n9-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
    max-width: 1050px;
    margin: 0 auto;
  }

  /* ── Panel ── */
  .n9-panel {
    background: #161616;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 1.25rem;
    overflow: hidden;
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .n9-panel.visible { opacity: 1; transform: translateY(0); }
  .n9-panel.left  { transition-delay: 0ms; }
  .n9-panel.right { transition-delay: 120ms; }

  /* Panel header */
  .n9-panel-header {
    padding: 1.5rem 2rem;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }

  .n9-panel-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 999px;
    padding: 0.35rem 0.9rem 0.35rem 0.45rem;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.6);
  }

  .n9-panel-badge-icon {
    width: 20px; height: 20px;
    background: radial-gradient(circle at 38% 38%, #3a3a3a, #111);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.7rem;
    border: 1px solid rgba(255,255,255,0.1);
  }

  /* Feature rows */
  .n9-rows { padding: 0.5rem 0; }

  .n9-row {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 1.1rem 2rem;
    border-bottom: 1px solid rgba(255,255,255,0.045);
    opacity: 0;
    transform: translateX(0px);
    transition: opacity 0.5s ease, transform 0.5s ease, background 0.2s;
  }

  /* Left panel rows slide from left */
  .n9-panel.left .n9-row  { transform: translateX(-24px); }
  /* Right panel rows slide from right */
  .n9-panel.right .n9-row { transform: translateX(24px); }

  .n9-row.visible {
    opacity: 1;
    transform: translateX(0);
  }

  .n9-row:last-child { border-bottom: none; }

  .n9-row:hover { background: rgba(255,255,255,0.03); }

  /* Icon */
  .n9-row-icon {
    width: 26px; height: 26px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.7rem;
    flex-shrink: 0;
    transition: transform 0.25s;
  }

  .n9-row:hover .n9-row-icon { transform: scale(1.15); }

  /* Arrow icon — left (us) */
  .n9-icon-arrow {
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.12);
    color: rgba(255,255,255,0.7);
  }

  /* X icon — right (competitors) */
  .n9-icon-x {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.07);
    color: rgba(255,255,255,0.25);
  }

  /* Row text */
  .n9-row-text {
    font-size: 0.88rem;
    font-weight: 500;
    color: rgba(255,255,255,0.85);
    line-height: 1.4;
  }

  /* Competitors text dimmer */
  .n9-panel.right .n9-row-text {
    color: rgba(255,255,255,0.35);
    font-weight: 400;
  }

  @media (max-width: 720px) {
    .n9-grid { grid-template-columns: 1fr; }
    .n9-root { padding: 4rem 1.25rem 5rem; }
  }
`;

const US_FEATURES = [
  "Smart automation that saves time effortlessly",
  "Seamless onboarding with 120+ integrations",
  "Adaptive AI that learns your workflow",
  "24/7 reliable customer assistance",
  "Modern, intuitive, and user-friendly design",
  "Real-time data-driven recommendation",
  "Transparent, flexible, and value-driven plans",
  "Proven real results that drive growth",
];

const THEM_FEATURES = [
  "Manual workflows and repetitive tasks",
  "Complex setup and limited integrations",
  "Generic tools with no personalization",
  "Slow response and limited support",
  "Outdated interface and poor usability",
  "Reactive insights after decisions",
  "Hidden costs and unclear pricing",
  "Average productivity results",
];

function Panel({ side, badge, features, icon, panelVisible }) {
  const rowRefs = useRef([]);
  const [rowVis, setRowVis] = useState(Array(features.length).fill(false));

  useEffect(() => {
    if (!panelVisible) return;
    // Stagger rows after panel appears
    features.forEach((_, i) => {
      setTimeout(() => {
        setRowVis(prev => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, 150 + i * 80);
    });
  }, [panelVisible]);

  return (
    <div className={`n9-panel ${side}${panelVisible ? " visible" : ""}`}>
      <div className="n9-panel-header">
        <div className="n9-panel-badge">
          <div className="n9-panel-badge-icon">{icon}</div>
          {badge}
        </div>
      </div>
      <div className="n9-rows">
        {features.map((f, i) => (
          <div
            key={i}
            ref={el => rowRefs.current[i] = el}
            className={`n9-row${rowVis[i] ? " visible" : ""}`}
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            <div className={`n9-row-icon ${side === "left" ? "n9-icon-arrow" : "n9-icon-x"}`}>
              {side === "left" ? "→" : "✕"}
            </div>
            <span className="n9-row-text">{f}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Nine() {
  const injected   = useRef(false);
  const headerRef  = useRef(null);
  const gridRef    = useRef(null);

  const [headerVis, setHeaderVis]   = useState(false);
  const [panelsVis, setPanelsVis]   = useState(false);

  useEffect(() => {
    if (injected.current) return;
    injected.current = true;
    const id = "n9-styles";
    if (!document.getElementById(id)) {
      const tag = document.createElement("style");
      tag.id = id;
      tag.textContent = css;
      document.head.appendChild(tag);
    }
  }, []);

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

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setPanelsVis(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="n9-root">

      {/* Header */}
      <div className="n9-header" ref={headerRef}>
        <div className={`n9-badge${headerVis ? " visible" : ""}`}>
          <div className="n9-badge-icon">🌙</div>
          COMPARE
        </div>
        <h2 className={`n9-heading${headerVis ? " visible" : ""}`}>
          How Tash AI Stands Apart
        </h2>
        <p className={`n9-sub${headerVis ? " visible" : ""}`}>
          Discover how Tash AI delivers smarter, faster results.
        </p>
      </div>

      {/* Panels */}
      <div className="n9-grid" ref={gridRef}>
        <Panel
          side="left"
          badge="TASH AI"
          icon="🌙"
          features={US_FEATURES}
          panelVisible={panelsVis}
        />
        <Panel
          side="right"
          badge="COMPETITORS"
          icon="◎"
          features={THEM_FEATURES}
          panelVisible={panelsVis}
        />
      </div>

    </div>
  );
}