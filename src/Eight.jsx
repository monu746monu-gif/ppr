import { useEffect, useRef, useState } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

  .e8-root {
    font-family: 'Inter', sans-serif;
    background: #0d0d0d;
    color: #fff;
    width: 100%;
    padding: 6rem 2rem 7rem;
    overflow: hidden;
  }

  /* ── Header ── */
  .e8-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin-bottom: 4rem;
  }

  .e8-badge {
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
  .e8-badge.visible { opacity: 1; transform: translateY(0); }

  .e8-badge-icon {
    width: 24px; height: 24px;
    background: radial-gradient(circle at 38% 38%, #3a3a3a, #111);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.8rem;
    border: 1px solid rgba(255,255,255,0.1);
  }

  .e8-heading {
    font-size: clamp(2rem, 5vw, 3.4rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.1;
    margin-bottom: 0.9rem;
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s 0.1s ease, transform 0.6s 0.1s ease;
  }
  .e8-heading.visible { opacity: 1; transform: translateY(0); }

  .e8-sub {
    font-size: 0.93rem;
    color: rgba(255,255,255,0.4);
    opacity: 0;
    transform: translateY(14px);
    transition: opacity 0.6s 0.2s ease, transform 0.6s 0.2s ease;
  }
  .e8-sub.visible { opacity: 1; transform: translateY(0); }

  /* ── 3-column grid ── */
  .e8-columns {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
    max-width: 1100px;
    margin: 0 auto;
    height: 580px;          /* fixed viewport height */
    overflow: hidden;
    /* top/bottom fade masks */
    -webkit-mask-image: linear-gradient(
      to bottom,
      transparent 0%,
      black 12%,
      black 88%,
      transparent 100%
    );
    mask-image: linear-gradient(
      to bottom,
      transparent 0%,
      black 12%,
      black 88%,
      transparent 100%
    );
  }

  /* ── Each column track ── */
  .e8-col {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  /* Odd columns scroll up, even scroll down */
  .e8-col-up {
    animation: e8-scroll-up var(--dur, 28s) linear infinite;
  }
  .e8-col-down {
    animation: e8-scroll-down var(--dur, 32s) linear infinite;
  }

  .e8-col-up:hover,
  .e8-col-down:hover {
    animation-play-state: paused;
  }

  @keyframes e8-scroll-up {
    0%   { transform: translateY(0); }
    100% { transform: translateY(-50%); }
  }

  @keyframes e8-scroll-down {
    0%   { transform: translateY(-50%); }
    100% { transform: translateY(0); }
  }

  /* ── Review card ── */
  .e8-card {
    background: #181818;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 1rem;
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    flex-shrink: 0;
    transition: border-color 0.25s, box-shadow 0.25s, background 0.25s;
    cursor: default;
  }

  .e8-card:hover {
    background: #1e1e1e;
    border-color: rgba(255,255,255,0.14);
    box-shadow: 0 12px 40px rgba(0,0,0,0.45);
  }

  .e8-quote {
    font-size: 0.88rem;
    color: rgba(255,255,255,0.75);
    line-height: 1.65;
    font-weight: 400;
  }

  .e8-author {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .e8-avatar {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: linear-gradient(135deg, #3a3a3a, #1a1a1a);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    font-weight: 700;
    color: rgba(255,255,255,0.5);
    flex-shrink: 0;
    border: 1px solid rgba(255,255,255,0.1);
    overflow: hidden;
  }

  .e8-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
  }

  .e8-name {
    font-size: 0.85rem;
    font-weight: 600;
    color: rgba(255,255,255,0.85);
    line-height: 1.2;
  }

  .e8-role {
    font-size: 0.75rem;
    color: rgba(255,255,255,0.35);
    margin-top: 0.15rem;
  }

  @media (max-width: 768px) {
    .e8-columns { grid-template-columns: 1fr; height: 500px; }
    .e8-root { padding: 4rem 1.5rem 5rem; }
  }
`;

const REVIEWS = [
  {
    quote: "Routine tasks are now fully automated, and we can focus on strategic work that really moves the needle.",
    name: "Noah Mitchell",
    role: "AI Engineer, SmartOps",
    initials: "NM",
  },
  {
    quote: "Truly impressive. The AI assistant is fast, accurate, and blends into our daily ops without friction.",
    name: "Liam Harrison",
    role: "Project Manager, CloudCore",
    initials: "LH",
  },
  {
    quote: "Before this, we were juggling spreadsheets and manual updates. Now everything's automated.",
    name: "Emma Foster",
    role: "Marketing Manager, BrightWave",
    initials: "EF",
  },
  {
    quote: "Their predictive analytics helped us forecast trends more accurately than our previous tools.",
    name: "Sofia Collins",
    role: "Data Analyst, MetricFlow",
    initials: "SC",
  },
  {
    quote: "The onboarding was seamless and the support team was always there when we needed them.",
    name: "Kaloi Jack",
    role: "CMO at GreenTech",
    initials: "KJ",
  },
  {
    quote: "We cut our reporting time in half. The dashboards are intuitive and our clients love the insights.",
    name: "Marcus Lee",
    role: "CEO, PulseAgency",
    initials: "ML",
  },
  {
    quote: "Integration with our existing stack was a breeze. No disruption, just instant value.",
    name: "Priya Nair",
    role: "Head of Product, Stackify",
    initials: "PN",
  },
  {
    quote: "The AI catches things we'd normally miss. It's like having a tireless analyst on the team.",
    name: "James Park",
    role: "Operations Lead, Luminos",
    initials: "JP",
  },
  {
    quote: "Finally a tool that actually understands context. The suggestions are scarily accurate.",
    name: "Aisha Okafor",
    role: "Strategy Director, Vantage",
    initials: "AO",
  },
];

// Split reviews into 3 columns
const COL_1 = [REVIEWS[0], REVIEWS[3], REVIEWS[6], REVIEWS[1]];
const COL_2 = [REVIEWS[4], REVIEWS[1], REVIEWS[7], REVIEWS[2]];
const COL_3 = [REVIEWS[2], REVIEWS[5], REVIEWS[8], REVIEWS[0]];

function ReviewCard({ review }) {
  return (
    <div className="e8-card">
      <p className="e8-quote">"{review.quote}"</p>
      <div className="e8-author">
        <div className="e8-avatar">{review.initials}</div>
        <div>
          <p className="e8-name">{review.name}</p>
          <p className="e8-role">{review.role}</p>
        </div>
      </div>
    </div>
  );
}

function ScrollColumn({ reviews, direction, speed }) {
  // Duplicate for seamless loop
  const doubled = [...reviews, ...reviews];
  return (
    <div
      className={`e8-col ${direction === "up" ? "e8-col-up" : "e8-col-down"}`}
      style={{ "--dur": `${speed}s` }}
    >
      {doubled.map((r, i) => (
        <ReviewCard key={i} review={r} />
      ))}
    </div>
  );
}

export default function Eight() {
  const injected  = useRef(false);
  const headerRef = useRef(null);
  const [headerVis, setHeaderVis] = useState(false);

  useEffect(() => {
    if (injected.current) return;
    injected.current = true;
    const id = "e8-styles";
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

  return (
    <div className="e8-root">

      {/* Header */}
      <div className="e8-header" ref={headerRef}>
        <div className={`e8-badge${headerVis ? " visible" : ""}`}>
          <div className="e8-badge-icon">🌙</div>
          TESTIMONIALS
        </div>
        <h2 className={`e8-heading${headerVis ? " visible" : ""}`}>
          Real People. Real Results
        </h2>
        <p className={`e8-sub${headerVis ? " visible" : ""}`}>
          Find quick answers to the most common support questions
        </p>
      </div>

      {/* 3 auto-scrolling columns */}
      <div className="e8-columns">
        <ScrollColumn reviews={COL_1} direction="up"   speed={26} />
        <ScrollColumn reviews={COL_2} direction="down" speed={32} />
        <ScrollColumn reviews={COL_3} direction="up"   speed={29} />
      </div>

    </div>
  );
}