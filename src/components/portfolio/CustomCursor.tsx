import { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHovering(!!t.closest("a, button, [data-cursor-hover]"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      setTrail((t) => ({ x: t.x + (pos.x - t.x) * 0.18, y: t.y + (pos.y - t.y) * 0.18 }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [pos]);

  return (
    <>
      <div
        className="pointer-events-none fixed z-[9999] hidden md:block"
        style={{
          left: pos.x,
          top: pos.y,
          transform: "translate(-50%, -50%)",
          width: hovering ? 36 : 12,
          height: hovering ? 36 : 12,
          borderRadius: "50%",
          border: "1.5px solid #00f5c4",
          background: "rgba(0,245,196,0.08)",
          transition: "width .2s, height .2s",
          mixBlendMode: "difference",
        }}
      />
      <div
        className="pointer-events-none fixed z-[9998] hidden md:block"
        style={{
          left: trail.x,
          top: trail.y,
          transform: "translate(-50%, -50%)",
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "#00f5c4",
          boxShadow: "0 0 12px #00f5c4",
        }}
      />
    </>
  );
}