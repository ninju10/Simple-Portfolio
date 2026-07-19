import { memo, useEffect, useRef } from "react";
import { useIsMobile, useReducedMotionPref } from "../hooks";
import { UfoSVG } from "./art";

/* Fixed canvas starfield: twinkling stars in 3 parallax layers,
   subtle mouse repel on desktop, occasional comet with a colorful trail. */
const StarCanvas = () => {
  const canvasRef = useRef(null);
  const isMobile = useIsMobile();
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w, h, raf;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const COUNT = isMobile ? 55 : 140;
    const mouse = { x: -9999, y: -9999 };
    let stars = [];
    let comet = null;
    let lastComet = performance.now();
    let running = true;

    const palette = ["#FFFFFF", "#53E8F5", "#FFD84D", "#FF6FB5", "#A07BFF"];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * DPR;
      canvas.height = h * DPR;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      stars = Array.from({ length: COUNT }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.6,
        layer: Math.random() * 0.6 + 0.2,
        tw: Math.random() * Math.PI * 2,
        twSpeed: Math.random() * 0.03 + 0.008,
        color: palette[Math.floor(Math.random() * palette.length)],
        ox: 0,
        oy: 0,
      }));
    };

    const draw = () => {
      if (!running) { raf = requestAnimationFrame(draw); return; }
      ctx.clearRect(0, 0, w, h);
      const scroll = window.scrollY;
      const t = performance.now();

      for (const s of stars) {
        if (!reduced) s.tw += s.twSpeed;
        const alpha = reduced ? 0.85 : 0.45 + Math.sin(s.tw) * 0.4;
        let y = (s.y - scroll * s.layer * 0.25) % h;
        if (y < 0) y += h;

        // mouse repel (desktop only)
        if (!isMobile && !reduced) {
          const dx = s.x + s.ox - mouse.x;
          const dy = y + s.oy - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 90 * 90) {
            const d = Math.sqrt(d2) || 1;
            const f = (90 - d) / 90;
            s.ox += (dx / d) * f * 2.4;
            s.oy += (dy / d) * f * 2.4;
          }
          s.ox *= 0.9;
          s.oy *= 0.9;
        }

        ctx.globalAlpha = Math.max(alpha, 0.1);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x + s.ox, y + s.oy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // comet every ~14s
      if (!reduced && !comet && t - lastComet > 14000 && Math.random() < 0.02) {
        comet = { x: -60, y: Math.random() * h * 0.5 + 40, vx: 7 + Math.random() * 4, vy: 1.4 };
      }
      if (comet) {
        const grad = ctx.createLinearGradient(comet.x - 90, comet.y - 20, comet.x, comet.y);
        grad.addColorStop(0, "rgba(255,111,181,0)");
        grad.addColorStop(0.5, "rgba(83,232,245,0.5)");
        grad.addColorStop(1, "rgba(255,216,77,0.95)");
        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(comet.x - 90, comet.y - 20);
        ctx.lineTo(comet.x, comet.y);
        ctx.stroke();
        ctx.fillStyle = "#FFF6D8";
        ctx.beginPath();
        ctx.arc(comet.x, comet.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        comet.x += comet.vx;
        comet.y += comet.vy;
        if (comet.x > w + 120) { comet = null; lastComet = t; }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    const onMouse = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onVis = () => { running = document.visibilityState === "visible"; };

    resize();
    draw();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    if (!isMobile) window.addEventListener("mousemove", onMouse, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("mousemove", onMouse);
    };
  }, [isMobile, reduced]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }} aria-hidden="true" />;
};

/* Soft nebula blobs behind everything */
const Nebulas = () => (
  <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }} aria-hidden="true">
    <div className="absolute rounded-full" style={{ width: "48vw", height: "48vw", top: "-14vw", right: "-16vw", background: "radial-gradient(circle, var(--glow-purple), transparent 65%)", filter: "blur(50px)" }} />
    <div className="absolute rounded-full" style={{ width: "42vw", height: "42vw", top: "55vh", left: "-16vw", background: "radial-gradient(circle, var(--glow-cyan), transparent 65%)", filter: "blur(60px)", opacity: 0.6 }} />
    <div className="absolute rounded-full" style={{ width: "34vw", height: "34vw", bottom: "-10vw", right: "8vw", background: "radial-gradient(circle, rgba(255,111,181,0.22), transparent 65%)", filter: "blur(55px)" }} />
  </div>
);

/* A UFO that drifts across the sky once in a while */
const DriftingUfo = () => {
  const reduced = useReducedMotionPref();
  const isMobile = useIsMobile();
  if (reduced || isMobile) return null;
  return (
    <div
      className="fixed pointer-events-none"
      style={{ top: "22vh", left: 0, zIndex: 1, animation: "drift-across 55s linear infinite", animationDelay: "9s", opacity: 0.9 }}
      aria-hidden="true"
    >
      <UfoSVG size={54} />
    </div>
  );
};

const SpaceBackground = memo(() => (
  <>
    <Nebulas />
    <StarCanvas />
    <DriftingUfo />
  </>
));
SpaceBackground.displayName = "SpaceBackground";

export default SpaceBackground;
