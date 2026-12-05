import type { SkillGlyph } from "../model/skills";
import { SkillGlyphSvg } from "./SkillGlyphSvg";

// One row per skill: glyph well beside the name. `learning` marks a skill still being studied: same tile, dashed outline.
export function SkillIconCard({ skill, learning = false }: { skill: SkillGlyph; learning?: boolean }) {
  return (
    <div
      className={
        "skill-icon-card group flex cursor-default items-center gap-3 rounded-xl border bg-surface py-2.5 pl-2.5 pr-3.5 " +
        (learning ? "border-dashed border-link/55 " : "border-line ") +
        "transition-[transform,border-color,box-shadow] duration-[350ms] ease-soft " +
        "hover:-translate-y-0.5 hover:border-link/45 hover:delay-75 hover:shadow-[0_8px_22px_color-mix(in_srgb,var(--link-color)_12%,transparent)]"
      }
    >
      <div
        className={
          "flex size-10 shrink-0 items-center justify-center rounded-[10px] border-[0.5px] border-accent/[.18] bg-accent/[.08] " +
          "transition-[background-color,border-color] duration-[350ms] ease-soft group-hover:border-accent/35 group-hover:bg-accent/[.16] " +
          "[&_svg]:size-[22px] [&_svg]:text-accent [&_svg]:opacity-80 [&_svg]:transition-opacity [&_svg]:duration-[350ms] ease-soft group-hover:[&_svg]:opacity-100"
        }
      >
        <SkillGlyphSvg path={skill.path} />
      </div>
      <span className="min-w-0 text-[14.5px] font-semibold leading-tight text-text transition-colors duration-[350ms] ease-soft group-hover:text-link max-bp360:text-[13.5px]">
        {skill.name}
      </span>
    </div>
  );
}
