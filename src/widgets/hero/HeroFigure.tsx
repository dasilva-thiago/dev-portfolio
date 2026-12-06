import { useEffect, useState } from "react";
import { useReducedMotion } from "~/shared/lib/useReducedMotion";

const DURATION_MS = 1600;
const DELAY_MS = 550;
const LATE_MS = 1200;

// Width reserved for the final figure, so counting up never moves the rest of the sentence (DM Mono: 1ch per glyph).
const WIDTH: Record<number, string> = {
  1: "min-w-[1ch]",
  2: "min-w-[2ch]",
  3: "min-w-[3ch]",
  4: "min-w-[4ch]",
  5: "min-w-[5ch]",
  6: "min-w-[6ch]",
  7: "min-w-[7ch]",
};

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));

// Renders `value` as translated ("1,971", "1.971", "1971") with the same separator while it counts up.
function format(n: number, value: string): string {
  const separator = value.match(/\D/)?.[0];
  const digits = String(n);
  if (!separator) return digits;
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

// A figure from the hero sentence that counts up once after the entrance. The pre-rendered HTML and reduced-motion
// visitors get the final value; assistive tech reads only the final value.
export function HeroFigure({ value, className }: { value: string; className: string }) {
  const reduced = useReducedMotion();
  const target = Number(value.replace(/\D/g, ""));
  const [shown, setShown] = useState(value);

  useEffect(() => {
    // A late hydration means the visitor has already read the final figure: never reset it to 0 under their eyes.
    if (reduced || !Number.isFinite(target) || performance.now() > LATE_MS) {
      setShown(value);
      return;
    }
    let frame = 0;
    let start = 0;
    const step = (now: number) => {
      if (!start) start = now;
      const progress = Math.min((now - start) / DURATION_MS, 1);
      setShown(format(Math.round(target * easeOutExpo(progress)), value));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    setShown(format(0, value));
    const timer = window.setTimeout(() => (frame = requestAnimationFrame(step)), DELAY_MS);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [value, target, reduced]);

  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className={`inline-block text-right ${WIDTH[value.length] ?? ""}`}>
        {shown}
      </span>
    </span>
  );
}
