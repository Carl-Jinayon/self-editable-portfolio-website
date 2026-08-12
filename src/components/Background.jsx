import { useEffect, useRef } from "react";

export default function Background() {
  const glowRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = glowRef.current;
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 3 };
    const pos = { x: target.x, y: target.y };
    let raf;

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.08;
      pos.y += (target.y - pos.y) * 0.08;
      el.style.transform = `translate3d(${pos.x - 250}px, ${pos.y - 250}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    const move = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };

    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-aurora">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>
      <div className="bg-grid" />
      <div className="bg-noise" />
      <div ref={glowRef} className="cursor-glow" />
    </div>
  );
}