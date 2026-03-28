import { useEffect, useRef, useState } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap');

  .t3-root {
    font-family: 'Inter', sans-serif;
    background: #0d0d0d;
    color: #fff;
    width: 100%;
    padding: 6rem 2rem 7rem;
  }

  /* ── Header ── */
  .t3-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin-bottom: 5rem;
  }

  .t3-badge {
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
    margin-bottom: 2rem;
    backdrop-filter: blur(6px);
    opacity: 0;
    transform: translateY(16px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }

  .t3-badge.visible { opacity: 1; transform: translateY(0); }

  .t3-badge-icon {
    width: 24px; height: 24px;
    background: radial-gradient(circle at 38% 38%, #3a3a3a, #111);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.8rem;
    border: 1px solid rgba(255,255,255,0.1);
  }

  .t3-heading {
    font-size: clamp(2.2rem, 5vw, 3.8rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.1;
    margin-bottom: 1.2rem;
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s 0.1s ease, transform 0.6s 0.1s ease;
  }

  .t3-heading.visible { opacity: 1; transform: translateY(0); }

  .t3-sub {
    font-size: 1rem;
    color: rgba(255,255,255,0.45);
    font-weight: 400;
    opacity: 0;
    transform: translateY(16px);
    transition: opacity 0.6s 0.2s ease, transform 0.6s 0.2s ease;
  }

  .t3-sub.visible { opacity: 1; transform: translateY(0); }

  /* ── Cards grid ── */
  .t3-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  .t3-card {
    background: #161616;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 1.25rem;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.7s ease, transform 0.7s ease,
                border-color 0.3s ease, box-shadow 0.3s ease;
  }

  .t3-card.visible { opacity: 1; transform: translateY(0); }

  .t3-card:hover {
    border-color: rgba(255,255,255,0.14);
    box-shadow: 0 20px 60px rgba(0,0,0,0.5);
  }

  /* ── Card illustration area ── */
  .t3-card-visual {
    flex: 1;
    padding: 2rem 1.75rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 300px;
    position: relative;
  }

  /* ── Card footer ── */
  .t3-card-footer {
    padding: 1.75rem;
    border-top: 1px solid rgba(255,255,255,0.06);
  }

  .t3-card-title {
    font-size: 1.05rem;
    font-weight: 600;
    margin-bottom: 0.4rem;
    text-align: center;
  }

  .t3-card-desc {
    font-size: 0.85rem;
    color: rgba(255,255,255,0.4);
    text-align: center;
    line-height: 1.5;
  }

  /* ══════════════════════════════════════
     CARD 1 — AI Prioritization UI mock
  ══════════════════════════════════════ */
  .t3-mock1 {
    width: 100%;
    background: #1e1e1e;
    border-radius: 0.75rem;
    border: 1px solid rgba(255,255,255,0.08);
    padding: 0.9rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .t3-mock1-search {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #272727;
    border-radius: 0.5rem;
    padding: 0.5rem 0.75rem;
    font-size: 0.75rem;
    color: rgba(255,255,255,0.4);
    margin-bottom: 0.35rem;
  }

  .t3-mock1-search span { font-size: 0.7rem; opacity: 0.5; }

  .t3-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
  }

  .t3-tag {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    background: #272727;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 0.45rem;
    padding: 0.4rem 0.7rem;
    font-size: 0.72rem;
    color: rgba(255,255,255,0.65);
    white-space: nowrap;
  }

  .t3-tag-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: rgba(255,255,255,0.25);
    flex-shrink: 0;
  }

  /* ══════════════════════════════════════
     CARD 2 — Add New Task UI mock
  ══════════════════════════════════════ */
  .t3-mock2 {
    width: 100%;
    background: #1e1e1e;
    border-radius: 0.75rem;
    border: 1px solid rgba(255,255,255,0.08);
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .t3-mock2-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.8rem;
    font-weight: 600;
    color: rgba(255,255,255,0.85);
  }

  .t3-mock2-teams {
    font-size: 0.7rem;
    color: rgba(255,255,255,0.35);
  }

  .t3-avatars {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .t3-avatar-chip {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    background: #2a2a2a;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 999px;
    padding: 0.28rem 0.55rem;
    font-size: 0.7rem;
    color: rgba(255,255,255,0.65);
  }

  .t3-avatar-img {
    width: 18px; height: 18px; border-radius: 50%;
    background: linear-gradient(135deg, #555, #333);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.55rem; font-weight: 700; color: rgba(255,255,255,0.6);
    flex-shrink: 0;
  }

  .t3-avatar-x {
    font-size: 0.6rem;
    opacity: 0.4;
    cursor: pointer;
  }

  .t3-add-btn {
    width: 22px; height: 22px; border-radius: 50%;
    background: #2a2a2a; border: 1px solid rgba(255,255,255,0.1);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.75rem; color: rgba(255,255,255,0.5);
    cursor: pointer;
  }

  .t3-slack-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 0.5rem;
    padding: 0.55rem 1rem;
    font-size: 0.78rem;
    font-weight: 600;
    color: rgba(255,255,255,0.8);
    cursor: pointer;
    transition: background 0.2s;
  }
  .t3-slack-btn:hover { background: rgba(255,255,255,0.13); }

  /* ══════════════════════════════════════
     CARD 3 — Floating icons
  ══════════════════════════════════════ */
  .t3-floats {
    position: relative;
    width: 100%;
    height: 220px;
  }

  .t3-float-icon {
    position: absolute;
    border-radius: 50%;
    background: #222;
    border: 1px solid rgba(255,255,255,0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    box-shadow: 0 4px 20px rgba(0,0,0,0.4);
    animation: t3-float linear infinite alternate;
  }

  .t3-fi-1 { width:46px;height:46px; top:10%;  left:55%; animation-duration:3.2s; animation-delay:0s; }
  .t3-fi-2 { width:52px;height:52px; top:35%;  left:20%; animation-duration:2.8s; animation-delay:0.4s; }
  .t3-fi-3 { width:60px;height:60px; top:42%;  left:50%; animation-duration:3.6s; animation-delay:0.8s; background:#1a1a1a; }
  .t3-fi-4 { width:38px;height:38px; top:68%;  left:70%; animation-duration:2.5s; animation-delay:1.2s; }
  .t3-fi-5 { width:44px;height:44px; top:75%;  left:32%; animation-duration:3s;   animation-delay:0.6s; }
  .t3-fi-6 { width:34px;height:34px; top:20%;  left:32%; animation-duration:2.6s; animation-delay:1s; }

  @keyframes t3-float {
    from { transform: translateY(0px) rotate(0deg); }
    to   { transform: translateY(-10px) rotate(6deg); }
  }

  /* ── Responsive ── */
  @media (max-width: 900px) {
    .t3-grid { grid-template-columns: 1fr; max-width: 500px; }
    .t3-root { padding: 4rem 1.5rem 5rem; }
  }
`;

const TAGS = [
  { icon: "📊", label: "Employee Tracking" },
  { icon: "✅", label: "Manage Task Progress" },
  { icon: "💰", label: "Company Profits" },
  { icon: "👥", label: "Customer Flow" },
  { icon: "🕐", label: "Payment reminder" },
];

const MEMBERS = [
  { name: "Linda",  initials: "L" },
  { name: "Samson", initials: "S" },
  { name: "Jack",   initials: "J" },
  { name: "Kajau",  initials: "K" },
  { name: "Terty",  initials: "T" },
];

const FLOAT_ICONS = ["🌙", "◉", "🌙", "✦", "◈", "✳"];

export default function Third() {
  const injected   = useRef(false);
  const headerRef  = useRef(null);
  const cardsRef   = useRef([]);

  const [headerVis, setHeaderVis] = useState(false);
  const [cardVis, setCardVis]     = useState([false, false, false]);

  useEffect(() => {
    if (injected.current) return;
    injected.current = true;
    const id = "t3-styles";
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

  // Observe each card individually with stagger
  useEffect(() => {
    cardsRef.current.forEach((el, i) => {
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
        { threshold: 0.15 }
      );
      obs.observe(el);
    });
  }, []);

  return (
    <div className="t3-root">

      {/* ── Header ── */}
      <div className="t3-header" ref={headerRef}>
        <div className={`t3-badge${headerVis ? " visible" : ""}`}>
          <div className="t3-badge-icon">🌙</div>
          HOW IT WORKS
        </div>
        <h2 className={`t3-heading${headerVis ? " visible" : ""}`}>
          Where complexity meets clarity
        </h2>
        <p className={`t3-sub${headerVis ? " visible" : ""}`}>
          Analyze deadlines, effort, and context to reorder intelligently.
        </p>
      </div>

      {/* ── Cards ── */}
      <div className="t3-grid">

        {/* Card 1 — AI Prioritization */}
        <div
          className={`t3-card${cardVis[0] ? " visible" : ""}`}
          ref={el => cardsRef.current[0] = el}
          style={{ transitionDelay: "0ms" }}
        >
          <div className="t3-card-visual">
            <div className="t3-mock1">
              <div className="t3-mock1-search">
                <span>How Tash.AI can</span>
                <span>✕</span>
              </div>
              <div className="t3-tags">
                {TAGS.map((t, i) => (
                  <div className="t3-tag" key={i}>
                    <div className="t3-tag-dot" />
                    {t.icon} {t.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="t3-card-footer">
            <p className="t3-card-title">AI-Powered Prioritization</p>
            <p className="t3-card-desc">Our engine tasks by urgency &amp; importance.</p>
          </div>
        </div>

        {/* Card 2 — Capture Tasks */}
        <div
          className={`t3-card${cardVis[1] ? " visible" : ""}`}
          ref={el => cardsRef.current[1] = el}
          style={{ transitionDelay: "120ms" }}
        >
          <div className="t3-card-visual">
            <div className="t3-mock2">
              <div className="t3-mock2-header">
                <span>Add New Task</span>
                <span className="t3-mock2-teams">All Teams</span>
              </div>
              <div className="t3-avatars">
                {MEMBERS.map((m, i) => (
                  <div className="t3-avatar-chip" key={i}>
                    <div className="t3-avatar-img">{m.initials}</div>
                    {m.name}
                    <span className="t3-avatar-x">✕</span>
                  </div>
                ))}
                <div className="t3-add-btn">+</div>
              </div>
              <div className="t3-slack-btn">
                Discuss via Slack &nbsp;→
              </div>
            </div>
          </div>
          <div className="t3-card-footer">
            <p className="t3-card-title">Capture Tasks Instantly</p>
            <p className="t3-card-desc">Add tasks via voice, email, or integrations.</p>
          </div>
        </div>

        {/* Card 3 — Seamless Automation */}
        <div
          className={`t3-card${cardVis[2] ? " visible" : ""}`}
          ref={el => cardsRef.current[2] = el}
          style={{ transitionDelay: "240ms" }}
        >
          <div className="t3-card-visual">
            <div className="t3-floats">
              {FLOAT_ICONS.map((icon, i) => (
                <div className={`t3-float-icon t3-fi-${i + 1}`} key={i}>
                  {icon}
                </div>
              ))}
            </div>
          </div>
          <div className="t3-card-footer">
            <p className="t3-card-title">Seamless Automation</p>
            <p className="t3-card-desc">We ready to handle them for you.</p>
          </div>
        </div>

      </div>
    </div>
  );
}