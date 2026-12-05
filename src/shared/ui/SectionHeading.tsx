import type { ReactNode } from "react";

// Section header: the title in the display face with the short accent bar underneath, and an optional
// subtitle that sits beside it on wide screens and below it on narrow ones.
export function SectionHeading({
  children,
  subtitle,
  subtitleClassName = "",
  className = "",
}: {
  children: ReactNode;
  subtitle?: ReactNode;
  subtitleClassName?: string;
  className?: string;
}) {
  return (
    <header className={`mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 max-bp600:mb-9 ${className}`}>
      <h2 className="font-[family-name:var(--font-hero)] text-[clamp(34px,4.2vw,54px)] font-bold leading-[1.05] tracking-[-0.03em] after:mt-3.5 after:block after:h-[3px] after:w-12 after:rounded-[2px] after:bg-fill after:content-['']">
        {children}
      </h2>
      {subtitle ? (
        <p className={`max-w-[46ch] text-pretty pb-[18px] font-medium leading-[1.6] text-muted max-bp740:pb-0 ${subtitleClassName}`}>
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
