import { useEffect, useRef } from "react";

// ============================================================
//  🎬 PASTE YOUR VIDEO URL BELOW
// ============================================================
import VIDEO_URL from "./assets/12426739-uhd_3840_2160_30fps.mp4";
// ============================================================

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .ix-root {
    font-family: 'Inter', sans-serif;
    background: #0a0a0a;
    color: #fff;
    min-height: 100vh;
    overflow-x: hidden;
    position: relative;
  }

  /* ── Video background ── */
  .ix-video-bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    background: #000;
  }

  .ix-video-bg video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  .ix-video-veil {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.55);
  }

  /* Grain overlay */
  .ix-grain {
    position: fixed; inset: 0; z-index: 1; pointer-events: none; opacity: 0.04;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size: 200px;
  }

  /* ── Navbar ── */
  .ix-nav {
    position: relative; z-index: 10;
    display: flex; align-items: center; justify-content: space-between;
    padding: 1.5rem 3rem;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    backdrop-filter: blur(8px);
    background: rgba(0,0,0,0.2);
  }

  .ix-logo {
    display: flex; align-items: center; gap: 0.6rem;
    font-size: 1.15rem; font-weight: 700; letter-spacing: -0.02em;
    color: #fff; text-decoration: none;
  }

  .ix-logo-icon {
    width: 28px; height: 28px;
    background: rgba(255,255,255,0.12); border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.85rem; border: 1px solid rgba(255,255,255,0.15);
  }

  .ix-nav-links { display: flex; gap: 2.5rem; list-style: none; }
  .ix-nav-links a {
    color: rgba(255,255,255,0.65); text-decoration: none;
    font-size: 0.9rem; font-weight: 400; transition: color 0.2s;
  }
  .ix-nav-links a:hover { color: #fff; }

  /* ── Shared button style (navbar + hero CTA) ── */
  .ix-btn {
    display: inline-flex; align-items: center; gap: 0.65rem;
    background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.18);
    color: #fff; border-radius: 0.65rem;
    font-weight: 600; cursor: pointer;
    font-family: 'Inter', sans-serif; letter-spacing: 0.05em;
    text-decoration: none; backdrop-filter: blur(6px);
    overflow: hidden; position: relative;
    transition: background 0.25s, border-color 0.25s;
  }
  .ix-btn:hover {
    background: rgba(255,255,255,0.2);
    border-color: rgba(255,255,255,0.35);
  }

  /* Navbar CTA — smaller */
  .ix-btn-sm {
    padding: 0.55rem 1.1rem;
    font-size: 0.82rem;
  }

  /* Hero CTA — larger */
  .ix-btn-lg {
    padding: 1rem 2rem;
    font-size: 0.95rem;
    animation: ix-fadein 0.8s 0.65s ease both;
  }

  /* Sliding text wrapper */
  .ix-btn-text {
    position: relative; display: inline-block;
    overflow: hidden; height: 1.2em; line-height: 1.2em;
  }

  .ix-btn-text-inner {
    display: block;
    transition: transform 0.4s cubic-bezier(0.76, 0, 0.24, 1);
  }

  .ix-btn-text-inner::after {
    content: attr(data-text);
    position: absolute; left: 0; top: 100%;
    white-space: nowrap;
  }

  .ix-btn:hover .ix-btn-text-inner { transform: translateY(-100%); }

  .ix-btn-arrow {
    display: inline-block; font-size: 1rem;
    transition: transform 0.35s cubic-bezier(0.76, 0, 0.24, 1);
  }
  .ix-btn:hover .ix-btn-arrow { transform: translateX(5px); }

  /* ── Hero ── */
  .ix-hero {
    position: relative; z-index: 5;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    text-align: center; padding: 8rem 2rem 6rem;
    min-height: calc(100vh - 73px);
  }

  /* ── Badge — drops from top on load ── */
  .ix-badge {
    display: inline-flex; align-items: center; gap: 0.5rem;
    background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.12);
    border-radius: 999px; padding: 0.45rem 1rem 0.45rem 0.55rem;
    font-size: 0.72rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
    color: rgba(255,255,255,0.75); margin-bottom: 2.5rem;
    animation: ix-drop-in 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both;
    backdrop-filter: blur(8px);
  }

  @keyframes ix-drop-in {
    0%   { opacity: 0; transform: translateY(-50px) scale(0.95); }
    60%  { opacity: 1; transform: translateY(6px) scale(1.02); }
    80%  { transform: translateY(-3px) scale(0.99); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }

  .ix-badge-icon {
    width: 22px; height: 22px; background: rgba(255,255,255,0.1); border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.75rem; border: 1px solid rgba(255,255,255,0.15);
  }

  /* ── Headline ── */
  .ix-headline {
    font-size: clamp(4rem, 9vw, 7rem);
    font-weight: 600;
    line-height: 1.12;
    letter-spacing: -0.02em;
    margin-bottom: 1.5rem;
    text-shadow: 0 2px 40px rgba(0,0,0,0.5);
    animation: ix-fadein 0.8s 0.35s ease both;
  }

  .ix-sub {
    font-size: 1.05rem; color: rgba(255,255,255,0.6);
    max-width: 480px; line-height: 1.6; font-weight: 400;
    margin-bottom: 3rem;
    text-shadow: 0 1px 12px rgba(0,0,0,0.5);
    animation: ix-fadein 0.8s 0.5s ease both;
  }

  /* ── Trusted bar ── */
  .ix-trusted {
    position: relative; z-index: 5;
    padding: 3rem 0 4rem; text-align: center;
    background: rgba(0,0,0,0.3);
    backdrop-filter: blur(6px);
  }

  .ix-trusted-label {
    font-size: 0.7rem; font-weight: 600; letter-spacing: 0.2em;
    text-transform: uppercase; color: rgba(255,255,255,0.3);
    margin-bottom: 2rem;
  }

  /* ── Marquee ── */
  .ix-marquee-wrap {
    overflow: hidden; width: 100%; position: relative;
    -webkit-mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
    mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
  }

  .ix-marquee-track {
    display: flex; width: max-content; align-items: center;
    animation: ix-marquee 28s linear infinite;
  }
  .ix-marquee-track:hover { animation-play-state: paused; }

  @keyframes ix-marquee {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  /* ── Bigger logo items ── */
  .ix-logo-item {
    color: rgba(255,255,255,0.28);
    font-size: 1.35rem;          /* was 0.9rem */
    font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
    display: flex; align-items: center; gap: 0.5rem;
    white-space: nowrap; cursor: default; padding: 0 3.5rem; /* wider gap */
    transition: color 0.2s;
  }
  .ix-logo-item:hover { color: rgba(255,255,255,0.55); }

  .ix-logo-sym { font-size: 1.5rem; opacity: 0.8; }  /* was 1.1rem */

  /* Divider */
  .ix-divider {
    position: relative; z-index: 5; height: 1px;
    background: linear-gradient(to right, transparent, rgba(255,255,255,0.08), transparent);
    margin: 0 3rem;
  }

  @keyframes ix-fadein {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 768px) {
    .ix-nav { padding: 1.2rem 1.5rem; }
    .ix-nav-links { display: none; }
    .ix-hero { padding: 5rem 1.5rem 4rem; min-height: auto; }
  }
`;

const LOGOS = [
  { sym: "○", name: "" },
  { sym: "≡", name: "///" },
  { sym: "N", name: "" },
  { sym: "□", name: "OGO" },
  { sym: "L", name: "OGOIPSUM" },
  { sym: "✳", name: "Logoipsum" },
  { sym: "✳", name: "Logoipsum" },
  { sym: "◈", name: "Logotype" },
  { sym: "⬡", name: "Brandco" },
];

export default function Hero() {
  const videoRef = useRef(null);
  const injected = useRef(false);

  useEffect(() => {
    if (injected.current) return;
    injected.current = true;
    const id = "ix-styles";
    if (!document.getElementById(id)) {
      const tag = document.createElement("style");
      tag.id = id;
      tag.textContent = css;
      document.head.appendChild(tag);
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {});
  }, []);

  return (
    <div className="ix-root">

      {/* Video background */}
      <div className="ix-video-bg">
        <video ref={videoRef} src={VIDEO_URL} autoPlay loop muted playsInline />
        <div className="ix-video-veil" />
      </div>

      <div className="ix-grain" />

      {/* Navbar */}
      <nav className="ix-nav">
        <a href="#" className="ix-logo">
          <div className="ix-logo-icon">🌙</div>
          Infranex.
        </a>
        <ul className="ix-nav-links">
          {["Home", "About us", "Features", "Pricing", "Blog", "Integration"].map(item => (
            <li key={item}><a href="#">{item}</a></li>
          ))}
        </ul>

        {/* ← Same style as hero CTA, just smaller */}
        <a href="#" className="ix-btn ix-btn-sm">
          <span className="ix-btn-text">
            <span className="ix-btn-text-inner" data-text="GET STARTED">
              GET STARTED
            </span>
          </span>
          <span className="ix-btn-arrow">→</span>
        </a>
      </nav>

      {/* Hero */}
      <section className="ix-hero">
        {/* orb removed */}

        <div className="ix-badge">
          <div className="ix-badge-icon">🌙</div>
          Smarter Task Management
        </div>

        <h1 className="ix-headline">
          Smarter by design.<br />
          Simplified by AI.
        </h1>

        <p className="ix-sub">
          Automate your workflows, prioritize, and focus on what truly matters.
        </p>

        <a href="#" className="ix-btn ix-btn-lg">
          <span className="ix-btn-text">
            <span className="ix-btn-text-inner" data-text="GET STARTED NOW">
              GET STARTED NOW
            </span>
          </span>
          <span className="ix-btn-arrow">→</span>
        </a>
      </section>

      <div className="ix-divider" />

      {/* Trusted marquee */}
      <div className="ix-trusted">
        <p className="ix-trusted-label">Trusted by the world's largest companies</p>
        <div className="ix-marquee-wrap">
          <div className="ix-marquee-track">
            {[...LOGOS, ...LOGOS].map((l, i) => (
              <div className="ix-logo-item" key={i}>
                <span className="ix-logo-sym">{l.sym}</span>
                {l.name}
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}