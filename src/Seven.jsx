import { useEffect, useRef, useState } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

  .s7-root {
    font-family: 'Inter', sans-serif;
    background: #0d0d0d;
    color: #fff;
    width: 100%;
  }

  /* ════════════════════════════
     CTA SECTION
  ════════════════════════════ */
  .s7-cta {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 7rem 2rem 8rem;
    position: relative;
    overflow: hidden;
  }

  /* Subtle radial glow behind CTA */
  .s7-cta::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 60% 50% at 50% 60%, rgba(255,255,255,0.04) 0%, transparent 70%);
    pointer-events: none;
  }

  .s7-cta-badge {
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
  .s7-cta-badge.visible { opacity: 1; transform: translateY(0); }

  .s7-cta-badge-icon {
    width: 22px; height: 22px;
    background: radial-gradient(circle at 38% 38%, #3a3a3a, #111);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.75rem;
    border: 1px solid rgba(255,255,255,0.1);
  }

  .s7-cta-heading {
    font-size: clamp(2.2rem, 5.5vw, 4rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.1;
    margin-bottom: 1.25rem;
    opacity: 0;
    transform: translateY(22px);
    transition: opacity 0.65s 0.1s ease, transform 0.65s 0.1s ease;
  }
  .s7-cta-heading.visible { opacity: 1; transform: translateY(0); }

  .s7-cta-sub {
    font-size: 0.95rem;
    color: rgba(255,255,255,0.42);
    max-width: 460px;
    line-height: 1.65;
    margin-bottom: 2.75rem;
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.65s 0.2s ease, transform 0.65s 0.2s ease;
  }
  .s7-cta-sub.visible { opacity: 1; transform: translateY(0); }

  /* CTA button */
  .s7-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    background: rgba(255,255,255,0.09);
    border: 1px solid rgba(255,255,255,0.15);
    color: #fff;
    padding: 1rem 2.2rem;
    border-radius: 0.7rem;
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    text-decoration: none;
    backdrop-filter: blur(6px);
    overflow: hidden;
    opacity: 0;
    transform: translateY(16px);
    transition: opacity 0.65s 0.3s ease, transform 0.65s 0.3s ease,
                background 0.25s, border-color 0.25s;
  }
  .s7-btn.visible {
    opacity: 1;
    transform: translateY(0);
  }
  .s7-btn:hover {
    background: rgba(255,255,255,0.15);
    border-color: rgba(255,255,255,0.28);
  }

  .s7-btn-text {
    position: relative; display: inline-block;
    overflow: hidden; height: 1.2em; line-height: 1.2em;
  }
  .s7-btn-inner {
    display: block;
    transition: transform 0.4s cubic-bezier(0.76, 0, 0.24, 1);
  }
  .s7-btn-inner::after {
    content: attr(data-text);
    position: absolute; left: 0; top: 100%; white-space: nowrap;
  }
  .s7-btn:hover .s7-btn-inner { transform: translateY(-100%); }
  .s7-btn-arrow {
    display: inline-block;
    transition: transform 0.35s cubic-bezier(0.76, 0, 0.24, 1);
  }
  .s7-btn:hover .s7-btn-arrow { transform: translateX(5px); }

  /* ════════════════════════════
     FOOTER
  ════════════════════════════ */
  .s7-footer {
    border-top: 1px solid rgba(255,255,255,0.07);
    padding: 4rem 3rem 2rem;
  }

  .s7-footer-top {
    display: grid;
    grid-template-columns: 1.6fr 1fr 1fr 1fr;
    gap: 3rem;
    margin-bottom: 3.5rem;
  }

  /* Logo col */
  .s7-footer-brand {
    display: flex;
    flex-direction: column;
    gap: 1.75rem;
  }

  .s7-footer-logo {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    font-size: 1.1rem;
    font-weight: 700;
    color: #fff;
    text-decoration: none;
    letter-spacing: -0.02em;
  }

  .s7-footer-logo-icon {
    font-size: 1rem;
  }

  /* Newsletter box */
  .s7-newsletter {
    display: flex;
    align-items: center;
    gap: 1rem;
    background: #1a1a1a;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 0.85rem;
    padding: 0.75rem;
  }

  .s7-newsletter-avatar {
    width: 64px;
    height: 64px;
    border-radius: 0.6rem;
    flex-shrink: 0;
    overflow: hidden;
    background: #2a2a2a;
  }

  .s7-newsletter-avatar img {
    width: 100%; height: 100%; object-fit: cover;
  }

  .s7-newsletter-avatar-placeholder {
    width: 100%; height: 100%;
    background: linear-gradient(135deg, #333, #1a1a1a);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.5rem;
  }

  .s7-newsletter-form { flex: 1; }

  .s7-newsletter-label {
    font-size: 0.8rem;
    font-weight: 600;
    color: rgba(255,255,255,0.75);
    margin-bottom: 0.5rem;
  }

  .s7-newsletter-input-row {
    display: flex;
    align-items: center;
    gap: 0;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 0.5rem;
    overflow: hidden;
  }

  .s7-newsletter-input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    padding: 0.5rem 0.75rem;
    font-size: 0.78rem;
    color: rgba(255,255,255,0.6);
    font-family: 'Inter', sans-serif;
  }

  .s7-newsletter-input::placeholder { color: rgba(255,255,255,0.3); }

  .s7-newsletter-submit {
    width: 30px; height: 30px;
    background: rgba(255,255,255,0.1);
    border: none;
    border-left: 1px solid rgba(255,255,255,0.08);
    color: rgba(255,255,255,0.7);
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.85rem;
    transition: background 0.2s, color 0.2s;
    font-family: 'Inter', sans-serif;
  }
  .s7-newsletter-submit:hover { background: rgba(255,255,255,0.18); color: #fff; }

  /* Link columns */
  .s7-footer-col {}

  .s7-footer-col-title {
    font-size: 0.82rem;
    font-weight: 600;
    color: rgba(255,255,255,0.85);
    margin-bottom: 1.25rem;
    letter-spacing: 0.01em;
  }

  .s7-footer-links {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .s7-footer-link {
    font-size: 0.83rem;
    color: rgba(255,255,255,0.38);
    text-decoration: none;
    transition: color 0.2s;
    width: fit-content;
  }
  .s7-footer-link:hover { color: rgba(255,255,255,0.75); }

  /* Social icons */
  .s7-social-label {
    font-size: 0.78rem;
    font-weight: 600;
    color: rgba(255,255,255,0.4);
    margin-top: 1.5rem;
    margin-bottom: 0.75rem;
  }

  .s7-socials {
    display: flex;
    gap: 0.6rem;
  }

  .s7-social-btn {
    width: 34px; height: 34px;
    border-radius: 50%;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.1);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.75rem;
    color: rgba(255,255,255,0.5);
    text-decoration: none;
    cursor: pointer;
    transition: background 0.2s, border-color 0.2s, color 0.2s;
  }
  .s7-social-btn:hover {
    background: rgba(255,255,255,0.13);
    border-color: rgba(255,255,255,0.22);
    color: #fff;
  }

  /* ── Footer bottom bar ── */
  .s7-footer-bottom {
    border-top: 1px solid rgba(255,255,255,0.06);
    padding-top: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.78rem;
    color: rgba(255,255,255,0.3);
  }

  .s7-footer-bottom a {
    color: rgba(255,255,255,0.45);
    text-decoration: none;
    font-weight: 600;
    transition: color 0.2s;
  }
  .s7-footer-bottom a:hover { color: rgba(255,255,255,0.8); }

  @media (max-width: 900px) {
    .s7-footer-top { grid-template-columns: 1fr 1fr; }
    .s7-footer { padding: 3rem 1.5rem 2rem; }
  }

  @media (max-width: 560px) {
    .s7-footer-top { grid-template-columns: 1fr; }
    .s7-cta { padding: 5rem 1.5rem 6rem; }
    .s7-footer-bottom { flex-direction: column; gap: 0.5rem; text-align: center; }
  }
`;

const LINKS = {
  Links: ["Home", "About us", "Features", "Integrations", "Pricing", "Blog"],
  "Utility Pages": ["404", "Styleguide", "License", "Changelog"],
  Resources: ["Privacy Policy", "Terms & Condition"],
};

export default function Seven() {
  const injected = useRef(false);
  const ctaRef   = useRef(null);
  const [ctaVis, setCtaVis] = useState(false);
  const [email, setEmail]   = useState("");

  useEffect(() => {
    if (injected.current) return;
    injected.current = true;
    const id = "s7-styles";
    if (!document.getElementById(id)) {
      const tag = document.createElement("style");
      tag.id = id;
      tag.textContent = css;
      document.head.appendChild(tag);
    }
  }, []);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setCtaVis(true); obs.disconnect(); } },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="s7-root">

      {/* ── CTA Section ── */}
      <section className="s7-cta" ref={ctaRef}>
        <div className={`s7-cta-badge${ctaVis ? " visible" : ""}`}>
          <div className="s7-cta-badge-icon">🌙</div>
          READY TO WORK SMARTER?
        </div>

        <h2 className={`s7-cta-heading${ctaVis ? " visible" : ""}`}>
          Take control of your tasks.<br />
          Let AI handle the rest.
        </h2>

        <p className={`s7-cta-sub${ctaVis ? " visible" : ""}`}>
          Join thousands of professionals using Task AI to automate workflows,
          boost focus, and get more done in less time.
        </p>

        <a href="#" className={`s7-btn${ctaVis ? " visible" : ""}`}>
          <span className="s7-btn-text">
            <span className="s7-btn-inner" data-text="GET STARTED NOW">GET STARTED NOW</span>
          </span>
          <span className="s7-btn-arrow">→</span>
        </a>
      </section>

      {/* ── Footer ── */}
      <footer className="s7-footer">
        <div className="s7-footer-top">

          {/* Brand + newsletter */}
          <div className="s7-footer-brand">
            <a href="#" className="s7-footer-logo">
              <span className="s7-footer-logo-icon">🌙</span>
              Infranex.
            </a>

            <div className="s7-newsletter">
              <div className="s7-newsletter-avatar">
                <div className="s7-newsletter-avatar-placeholder">👤</div>
              </div>
              <div className="s7-newsletter-form">
                <p className="s7-newsletter-label">Subscribe our newsletter</p>
                <div className="s7-newsletter-input-row">
                  <input
                    className="s7-newsletter-input"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                  <button className="s7-newsletter-submit">›</button>
                </div>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div className="s7-footer-col" key={title}>
              <p className="s7-footer-col-title">{title}</p>
              <div className="s7-footer-links">
                {links.map(l => (
                  <a href="#" className="s7-footer-link" key={l}>{l}</a>
                ))}
              </div>

              {/* Social icons only under Resources column */}
              {title === "Resources" && (
                <>
                  <p className="s7-social-label">Connect with us:</p>
                  <div className="s7-socials">
                    <a href="#" className="s7-social-btn" title="Facebook">f</a>
                    <a href="#" className="s7-social-btn" title="X / Twitter">𝕏</a>
                    <a href="#" className="s7-social-btn" title="Instagram">◎</a>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="s7-footer-bottom">
          <span>© 2026 Infranex All Rights Reserved.</span>
          <span>Powered by <a href="#">Webflow</a></span>
        </div>
      </footer>

    </div>
  );
}