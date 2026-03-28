import { useEffect, useRef, useState } from "react";

const css = `
  .anim-divider {
    width: 100%;
    height: 1px;
    position: relative;
    overflow: hidden;
    background: rgba(255,255,255,0.06);
  }

  /* The line that draws across */
  .anim-divider-line {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    background: linear-gradient(
      to right,
      transparent 0%,
      rgba(255,255,255,0.55) 40%,
      rgba(255,255,255,0.9) 50%,
      rgba(255,255,255,0.55) 60%,
      transparent 100%
    );
    transform: translateX(-100%);
    transition: none;
  }

  .anim-divider-line.animate {
    transition: transform 1.1s cubic-bezier(0.4, 0, 0.2, 1);
    transform: translateX(100%);
  }
`;

export default function SectionDivider() {
  const ref     = useRef(null);
  const [fired, setFired] = useState(false);

  // Inject styles once
  useEffect(() => {
    const id = "anim-divider-styles";
    if (!document.getElementById(id)) {
      const tag = document.createElement("style");
      tag.id = id;
      tag.textContent = css;
      document.head.appendChild(tag);
    }
  }, []);

  // Trigger when divider scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFired(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="anim-divider" ref={ref}>
      <div className={`anim-divider-line${fired ? " animate" : ""}`} />
    </div>
  );
}
