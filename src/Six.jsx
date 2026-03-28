import { useEffect, useRef, useState } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap');

  .s6-root {
    font-family: 'Inter', sans-serif;
    background: #0d0d0d;
    color: #fff;
    width: 100%;
    padding: 6rem 2rem 7rem;
  }

  /* ── Header ── */
  .s6-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin-bottom: 4.5rem;
  }

  .s6-badge {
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
    margin-bottom: 1.75rem;
    backdrop-filter: blur(6px);
    opacity: 0;
    transform: translateY(16px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .s6-badge.visible { opacity: 1; transform: translateY(0); }

  .s6-badge-icon {
    width: 24px; height: 24px;
    background: radial-gradient(circle at 38% 38%, #3a3a3a, #111);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.8rem;
    border: 1px solid rgba(255,255,255,0.1);
  }

  .s6-heading {
    font-size: clamp(2rem, 5vw, 3.2rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.1;
    margin-bottom: 1rem;
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s 0.1s ease, transform 0.6s 0.1s ease;
  }
  .s6-heading.visible { opacity: 1; transform: translateY(0); }

  .s6-sub {
    font-size: 0.95rem;
    color: rgba(255,255,255,0.4);
    font-weight: 400;
    max-width: 540px;
    line-height: 1.6;
    opacity: 0;
    transform: translateY(16px);
    transition: opacity 0.6s 0.2s ease, transform 0.6s 0.2s ease;
  }
  .s6-sub.visible { opacity: 1; transform: translateY(0); }

  /* ── Cards grid ── */
  .s6-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
    max-width: 1200px;
    margin: 0 auto;
    align-items: start;
  }

  /* ── Single card ── */
  .s6-card {
    background: #161616;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 1.25rem;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    opacity: 0;
    transform: translateY(40px);
    transition:
      opacity 0.65s ease,
      transform 0.65s ease,
      border-color 0.3s,
      box-shadow 0.3s;
  }
  .s6-card.visible { opacity: 1; transform: translateY(0); }
  .s6-card:hover {
    border-color: rgba(255,255,255,0.15);
    box-shadow: 0 20px 60px rgba(0,0,0,0.5);
  }

  /* Top block — darker bg */
  .s6-card-top {
    background: #1c1c1c;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    padding: 2rem 2rem 1.75rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .s6-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .s6-plan-name {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.45);
  }

  .s6-pill {
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 999px;
    padding: 0.3rem 0.85rem;
    font-size: 0.72rem;
    font-weight: 500;
    color: rgba(255,255,255,0.65);
    white-space: nowrap;
  }

  .s6-price {
    font-size: clamp(2.8rem, 5vw, 3.8rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1;
    color: #fff;
  }

  .s6-price-desc {
    font-size: 0.83rem;
    color: rgba(255,255,255,0.35);
    line-height: 1.55;
  }

  /* Features list */
  .s6-features {
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    flex: 1;
  }

  .s6-feature {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 0.9rem;
    font-weight: 500;
    color: rgba(255,255,255,0.85);
    transition: color 0.2s;
  }

  /* Dim inactive features */
  .s6-feature.dim { color: rgba(255,255,255,0.3); }

  .s6-check {
    width: 22px; height: 22px;
    border-radius: 50%;
    border: 1.5px solid rgba(255,255,255,0.2);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.65rem;
    flex-shrink: 0;
    color: rgba(255,255,255,0.5);
    background: rgba(255,255,255,0.04);
  }

  .s6-check.active {
    border-color: rgba(255,255,255,0.5);
    color: rgba(255,255,255,0.9);
    background: rgba(255,255,255,0.07);
  }

  /* CTA button */
  .s6-btn {
    margin: 0 1.5rem 1.5rem;
    padding: 1rem;
    border-radius: 0.75rem;
    background: #252525;
    border: 1px solid rgba(255,255,255,0.1);
    color: #fff;
    font-size: 0.82rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    text-align: center;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    text-decoration: none;
    display: block;
    overflow: hidden;
    position: relative;
    transition: background 0.25s, border-color 0.25s;
  }

  .s6-btn:hover {
    background: #2e2e2e;
    border-color: rgba(255,255,255,0.2);
  }

  /* Sliding text on hover */
  .s6-btn-text {
    position: relative;
    display: inline-block;
    overflow: hidden;
    height: 1.2em;
    line-height: 1.2em;
  }

  .s6-btn-inner {
    display: block;
    transition: transform 0.4s cubic-bezier(0.76, 0, 0.24, 1);
  }

  .s6-btn-inner::after {
    content: attr(data-text);
    position: absolute;
    left: 0; top: 100%;
    white-space: nowrap;
  }

  .s6-btn:hover .s6-btn-inner { transform: translateY(-100%); }

  /* Responsive */
  @media (max-width: 900px) {
    .s6-grid { grid-template-columns: 1fr; max-width: 480px; margin: 0 auto; }
    .s6-root { padding: 4rem 1.5rem 5rem; }
  }
`;

const PLANS = [
  {
    name: "Starter",
    pill: "Popular",
    price: "$999",
    desc: "Perfect for small businesses getting started with digital marketing.",
    features: [
      { label: "1 Campaign",       active: true  },
      { label: "Monthly Reports",  active: true  },
      { label: "Email Support",    active: false },
      { label: "Priority Support", active: false },
      { label: "4x Revisions",     active: false },
    ],
  },
  {
    name: "Growth",
    pill: "Most Popular",
    price: "$2,999",
    desc: "For brands ready to scale fast with full-service marketing.",
    features: [
      { label: "1 Campaign",       active: true  },
      { label: "Monthly Reports",  active: true  },
      { label: "Email Support",    active: true  },
      { label: "Priority Support", active: false },
      { label: "4x Revisions",     active: false },
    ],
  },
  {
    name: "Enterprise",
    pill: "Customized Solutions",
    price: "$3,200",
    desc: "Perfect for small businesses getting started with digital marketing.",
    features: [
      { label: "1 Campaign",       active: true },
      { label: "Monthly Reports",  active: true },
      { label: "Email Support",    active: true },
      { label: "Priority Support", active: true },
      { label: "4x Revisions",     active: true },
    ],
  },
];

export default function Six() {
  const injected  = useRef(false);
  const headerRef = useRef(null);
  const cardRefs  = useRef([]);

  const [headerVis, setHeaderVis] = useState(false);
  const [cardVis, setCardVis]     = useState(Array(3).fill(false));

  useEffect(() => {
    if (injected.current) return;
    injected.current = true;
    const id = "s6-styles";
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
    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            setTimeout(() => {
              setCardVis(prev => {
                const next = [...prev];
                next[i] = true;
                return next;
              });
            }, i * 120);
            obs.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      obs.observe(el);
    });
  }, []);

  return (
    <div className="s6-root">

      {/* Header */}
      <div className="s6-header" ref={headerRef}>
        <div className={`s6-badge${headerVis ? " visible" : ""}`}>
          <div className="s6-badge-icon">🌙</div>
          PRICING PLAN
        </div>
        <h2 className={`s6-heading${headerVis ? " visible" : ""}`}>
          Flexible Plans For Every Stage
        </h2>
        <p className={`s6-sub${headerVis ? " visible" : ""}`}>
          Live dashboards and custom reports that surface the insights you need—instantly.
        </p>
      </div>

      {/* Cards */}
      <div className="s6-grid">
        {PLANS.map((plan, i) => (
          <div
            key={i}
            className={`s6-card${cardVis[i] ? " visible" : ""}`}
            ref={el => cardRefs.current[i] = el}
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            {/* Top block */}
            <div className="s6-card-top">
              <div className="s6-card-header">
                <span className="s6-plan-name">{plan.name}</span>
                <span className="s6-pill">{plan.pill}</span>
              </div>
              <div className="s6-price">{plan.price}</div>
              <p className="s6-price-desc">{plan.desc}</p>
            </div>

            {/* Features */}
            <div className="s6-features">
              {plan.features.map((f, j) => (
                <div key={j} className={`s6-feature${f.active ? "" : " dim"}`}>
                  <div className={`s6-check${f.active ? " active" : ""}`}>✓</div>
                  {f.label}
                </div>
              ))}
            </div>

            {/* CTA */}
            <a href="#" className="s6-btn">
              <span className="s6-btn-text">
                <span className="s6-btn-inner" data-text="GET STARTED">
                  GET STARTED
                </span>
              </span>
            </a>
          </div>
        ))}
      </div>

    </div>
  );
}