import { useEffect, useRef, useState } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap');

  .f4-root {
    font-family: 'Inter', sans-serif;
    background: #0d0d0d;
    color: #fff;
    width: 100%;
    padding: 6rem 2rem 7rem;
  }

  /* ── Header ── */
  .f4-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin-bottom: 4rem;
  }

  .f4-badge {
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

  .f4-badge.visible { opacity: 1; transform: translateY(0); }

  .f4-badge-icon {
    width: 24px; height: 24px;
    background: radial-gradient(circle at 38% 38%, #3a3a3a, #111);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.8rem;
    border: 1px solid rgba(255,255,255,0.1);
  }

  .f4-heading {
    font-size: clamp(2rem, 5vw, 3.4rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.1;
    margin-bottom: 1rem;
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s 0.1s ease, transform 0.6s 0.1s ease;
  }

  .f4-heading.visible { opacity: 1; transform: translateY(0); }

  .f4-sub {
    font-size: 0.95rem;
    color: rgba(255,255,255,0.4);
    font-weight: 400;
    opacity: 0;
    transform: translateY(16px);
    transition: opacity 0.6s 0.2s ease, transform 0.6s 0.2s ease;
  }

  .f4-sub.visible { opacity: 1; transform: translateY(0); }

  /* ── Grid ── */
  .f4-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  /* ── Card ── */
  .f4-card {
    background: #161616;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 1.25rem;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    opacity: 0;
    transform: translateY(36px);
    transition:
      opacity 0.65s ease,
      transform 0.65s ease,
      border-color 0.3s ease,
      box-shadow 0.3s ease;
  }

  .f4-card.visible { opacity: 1; transform: translateY(0); }

  .f4-card:hover {
    border-color: rgba(255,255,255,0.13);
    box-shadow: 0 16px 50px rgba(0,0,0,0.45);
  }

  /* Icon circle */
  .f4-icon {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: #222;
    border: 1px solid rgba(255,255,255,0.09);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.3rem;
    flex-shrink: 0;
    transition: background 0.3s, transform 0.3s;
  }

  .f4-card:hover .f4-icon {
    background: #2a2a2a;
    transform: scale(1.08);
  }

  .f4-card-body { display: flex; flex-direction: column; gap: 0.5rem; margin-top: auto; }

  .f4-card-title {
    font-size: 1rem;
    font-weight: 600;
    color: #fff;
    letter-spacing: -0.01em;
  }

  .f4-card-desc {
    font-size: 0.85rem;
    color: rgba(255,255,255,0.38);
    line-height: 1.6;
  }

  /* Spacer pushes body to bottom */
  .f4-card-spacer { flex: 1; min-height: 3rem; }

  @media (max-width: 900px) {
    .f4-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (max-width: 560px) {
    .f4-grid { grid-template-columns: 1fr; }
    .f4-root { padding: 4rem 1.25rem 5rem; }
  }
`;

const FEATURES = [
  {
    icon: "🤖",
    title: "Intelligent Automation",
    desc: "Streamline tasks and productivity effortlessly, saving time and reducing human errors.",
  },
  {
    icon: "📊",
    title: "AI-Powered Insights",
    desc: "Make smarter decisions with data-driven by the recommendations and actionable, real-time.",
  },
  {
    icon: "🔗",
    title: "Seamless Integrations",
    desc: "Connect with your favorite tools and platforms easily, creating a unified, efficient workflow.",
  },
  {
    icon: "🎨",
    title: "User-Centric Design",
    desc: "Enjoy an intuitive, easy-to-use interface built for efficiency and enhanced team collaboration.",
  },
  {
    icon: "📞",
    title: "Reliable Support",
    desc: "Access dedicated help whenever you need guidance or assistance, ensuring uninterrupted.",
  },
  {
    icon: "🏆",
    title: "Proven Results",
    desc: "Trusted by thousands of users and businesses worldwide for measurable success and growth.",
  },
];

export default function Fourth() {
  const injected  = useRef(false);
  const headerRef = useRef(null);
  const cardRefs  = useRef([]);

  const [headerVis, setHeaderVis] = useState(false);
  const [cardVis, setCardVis]     = useState(Array(6).fill(false));

  // Inject CSS
  useEffect(() => {
    if (injected.current) return;
    injected.current = true;
    const id = "f4-styles";
    if (!document.getElementById(id)) {
      const tag = document.createElement("style");
      tag.id = id;
      tag.textContent = css;
      document.head.appendChild(tag);
    }
  }, []);

  // Observe header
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

  // Observe each card with staggered delay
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
            }, i * 100);
            obs.disconnect();
          }
        },
        { threshold: 0.12 }
      );
      obs.observe(el);
    });
  }, []);

  return (
    <div className="f4-root">

      {/* Header */}
      <div className="f4-header" ref={headerRef}>
        <div className={`f4-badge${headerVis ? " visible" : ""}`}>
          <div className="f4-badge-icon">🌙</div>
          WHY CHOOSE US
        </div>
        <h2 className={`f4-heading${headerVis ? " visible" : ""}`}>
          Building the future of work
        </h2>
        <p className={`f4-sub${headerVis ? " visible" : ""}`}>
          Task AI Management was founded by a team of productivity hackers.
        </p>
      </div>

      {/* 3×2 grid */}
      <div className="f4-grid">
        {FEATURES.map((f, i) => (
          <div
            key={i}
            className={`f4-card${cardVis[i] ? " visible" : ""}`}
            ref={el => cardRefs.current[i] = el}
          >
            <div className="f4-icon">{f.icon}</div>
            <div className="f4-card-spacer" />
            <div className="f4-card-body">
              <p className="f4-card-title">{f.title}</p>
              <p className="f4-card-desc">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}