import { useEffect, useRef, useState } from "react";

import { createPortal } from "react-dom";
const end = Date.parse("2027-01-01T00:00:00+07:00");
const key = "snow-disabled";
const hintKey = "snow-hint-seen";
export function SnowToggle() {
  const [hint, setHint] = useState(() => {
    try {
      return !localStorage.getItem(hintKey) && !localStorage.getItem(key);
    } catch {
      return false;
    }
  });
  const [active, setActive] = useState(Date.now() < end);
  const [enabled, setEnabled] = useState(() => {
    try {
      return localStorage.getItem(key) !== "true";
    } catch {
      return true;
    }
  });
  useEffect(() => {
    if (!active) return;
    const expire = () => {
      if (Date.now() >= end) setActive(false);
    };
    const timer = window.setTimeout(expire, end - Date.now());
    window.addEventListener("pageshow", expire);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", expire);
    };
  }, [active]);
  if (!active) return null;
  const label = enabled ? "Выключить снежинки" : "Включить снежинки";
  return (
    <>
      <button
        type="button"
        className="snow-toggle"
        title={label}
        aria-label={label}
        onClick={() => {
          setHint(false);
          setEnabled(!enabled);
          try {
            localStorage.setItem(key, String(enabled));
          } catch {
            /* Storage may be disabled. */
          }
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {[0, 60, 120].map((angle) => (
            <path
              key={angle}
              transform={"rotate(" + angle + " 12 12)"}
              d="M12 2v20 M9 4l3 3 3-3 M9 20l3-3 3 3"
            />
          ))}
          {!enabled && <path d="M3 3l18 18" strokeWidth="2.4" />}
        </svg>
        {enabled && hint && (
          <span
            className="snow-hint"
            aria-hidden="true"
            onAnimationStart={() => {
              try {
                localStorage.setItem(hintKey, "1");
              } catch {
                /* Private browsing */
              }
            }}
            onAnimationEnd={() => setHint(false)}
          >
            Здесь можно выключить снежинки
          </span>
        )}
      </button>
      {enabled && createPortal(<Snow />, document.body)}
    </>
  );
}
function Snow() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const flakes = Array.from({ length: 48 }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      vx: 0,
      vy: 0,
      r: 3 + Math.random() * 4,
      phase: Math.random() * 6.28,
    }));
    const shape = new Path2D();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3,
        x = Math.cos(a),
        y = Math.sin(a);
      shape.moveTo(0, 0);
      shape.lineTo(x, y);
      for (const side of [-0.23, 0.23]) {
        shape.moveTo(0.52 * x, 0.52 * y);
        shape.lineTo(0.76 * x - side * y, 0.76 * y + side * x);
      }
    }
    let frame = 0,
      last = 0;
    function repel(e: PointerEvent) {
      for (const f of flakes) {
        const dx = f.x - e.clientX,
          dy = f.y - e.clientY,
          d = Math.hypot(dx, dy);
        if (d >= 105) continue;
        const impulse = ((105 - d) * 3) / Math.max(1, d);
        f.vx = dx * impulse;
        f.vy = dy * impulse;
      }
    }
    const draw = (time: number) => {
      if (Date.now() >= end) {
        stop();
        return;
      }
      frame = requestAnimationFrame(draw);
      if (time - last < 32) return;
      const dt = Math.min(0.05, (time - last) / 1000);
      last = time;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.lineCap = "round";
      ctx.strokeStyle = "#79b8f5";
      const count = Math.min(
        flakes.length,
        Math.ceil((innerWidth * innerHeight) / 32000),
      );
      for (const f of flakes.slice(0, count)) {
        const phase = f.phase + time * 0.001;
        f.x += dt * (f.vx + 6 * Math.sin(phase));
        f.y += dt * (f.vy + f.r * 2.7);
        f.vx *= Math.exp(-4 * dt);
        f.vy *= Math.exp(-4 * dt);
        if (f.y > innerHeight + 8 || f.x < -10 || f.x > innerWidth + 10) {
          f.y = -7;
          f.x = Math.random() * innerWidth;
        }
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(phase * 0.32);
        ctx.scale(f.r, f.r);
        ctx.globalAlpha = 0.38 + 0.25 * Math.sin(phase * 1.9);
        ctx.lineWidth = 1.15 / f.r;
        ctx.stroke(shape);
        ctx.restore();
      }
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", repel);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
    };
    const start = () => {
      stop();
      if (reduced.matches || document.hidden || Date.now() >= end) return;
      const scale = Math.min(devicePixelRatio, 2);
      el.width = innerWidth * scale;
      el.height = innerHeight * scale;
      ctx.scale(scale, scale);
      window.addEventListener("pointermove", repel, { passive: true });
      frame = requestAnimationFrame(draw);
    };
    start();
    window.addEventListener("resize", start);
    document.addEventListener("visibilitychange", start);
    reduced.addEventListener("change", start);
    return () => {
      stop();
      window.removeEventListener("resize", start);
      document.removeEventListener("visibilitychange", start);
      reduced.removeEventListener("change", start);
    };
  }, []);
  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="snow fixed inset-0 w-full h-full pointer-events-none z-20"
    />
  );
}
