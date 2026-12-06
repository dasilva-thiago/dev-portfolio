import { useRef } from "react";
import { Link } from "react-router";
import { useLocalizedPath, useResources, useT } from "~/shared/i18n/useT";
import { AccessButton, GithubButton } from "~/shared/ui/ProjectLinks";
import { ProjectTag } from "~/shared/ui/ProjectTag";
import type { Project } from "../model/projects";
import { projectPath } from "../model/slugs";
import { CardCarousel, type CardSlide } from "./CardCarousel";

type Variant = Project["variant"];

// The featured card lies on its side from 1025px: image left, text right.
const CARD: Record<Variant, string> = {
  featured:
    "border-[1.5px] border-link/55 bg-surface shadow-[0_8px_24px_var(--shadow-dark-md)] hover:shadow-[0_14px_36px_var(--shadow-dark-md)] bp1024:flex-row",
  secondary:
    "border border-line bg-[color-mix(in_srgb,var(--text-color)_4%,var(--white-color))]",
  compact: "border border-line bg-surface",
};

const IMAGE: Record<Variant, string> = {
  featured: "h-[340px] bg-text/6 bp1024:h-auto bp1024:min-h-[460px] bp1024:w-[56%] bp1024:shrink-0",
  secondary: "h-[340px] bg-text/6 bp1024:h-[420px] max-bp600:h-[260px]",
  compact: "aspect-[16/10] bg-text/6",
};

const INFO: Record<Variant, string> = {
  featured:
    "bg-[color-mix(in_srgb,var(--accent-secondary)_14%,var(--white-color))] px-10 pb-10 pt-9 bp1024:justify-center max-bp740:px-6 max-bp740:pb-8 max-bp740:pt-[26px]",
  secondary: "px-8 pb-8 pt-7 max-bp740:px-[22px] max-bp740:pb-7 max-bp740:pt-6",
  compact: "px-7 pb-7 pt-6 max-bp740:px-[22px] max-bp740:pb-7 max-bp740:pt-6",
};

const TITLE: Record<Variant, string> = {
  featured: "font-[family-name:var(--font-hero)] text-[clamp(30px,3vw,40px)] font-bold tracking-[-0.03em]",
  secondary: "font-[family-name:var(--font-hero)] text-[26px] font-bold tracking-[-0.02em]",
  compact: "text-[20px]",
};

const TEXT: Record<Variant, string> = {
  featured: "text-[15.5px]",
  secondary: "text-[14.5px]",
  compact: "text-[13.5px]",
};

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useT();
  const localize = useLocalizedPath();
  const key = `projects.${project.slug}` as const;
  const { variant } = project;
  const media = useRef<HTMLDivElement>(null);
  const article = useResources().projects[project.slug].article;
  const galleriesCopy = "galleries" in article ? article.galleries : undefined;
  const slides: CardSlide[] = (project.cardSlides ?? []).flatMap(([g, i]) => {
    const image = project.galleries?.[g]?.[i];
    const alt = galleriesCopy?.[g]?.items[i]?.alt;
    return image && alt ? [{ image, alt }] : [];
  });

  return (
    <article
      data-slug={project.slug}
      className={
        `group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl text-inherit ${CARD[variant]} ` +
        "transition-[transform,box-shadow,border-color] duration-500 ease-soft hover:-translate-y-1 hover:delay-75 hover:border-link/40"
      }
    >
      <div ref={media} className={`w-full overflow-hidden ${IMAGE[variant]}`}>
        {slides.length > 0 ? (
          <CardCarousel slides={slides} />
        ) : (
          <img
            src={project.cardImage.src}
            alt={t(`${key}.alt`)}
            width={project.cardImage.width}
            height={project.cardImage.height}
            loading="lazy"
            className={
              `block size-full ${project.cardFit === "contain" ? "object-contain" : "object-cover"} ` +
              "transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            }
          />
        )}
      </div>
      <div className={`flex flex-1 flex-col ${INFO[variant]}`}>
        <span className="mb-2 font-[family-name:var(--font-mono)] text-[12px] font-bold text-link">
          {String(project.order).padStart(2, "0")}
        </span>
        <ProjectTag className="mb-3">{t(`${key}.tag`)}</ProjectTag>
        <h3 className={`mb-2.5 ${TITLE[variant]}`}>
          <Link
            to={localize(projectPath(project.slug))}
            viewTransition
            // Only the clicked card's image morphs into the project cover.
            onClick={() => media.current?.style.setProperty("view-transition-name", "project-cover")}
            className="text-inherit after:absolute after:inset-0 after:z-[1] after:content-['']"
          >
            {t(`${key}.title`)}
          </Link>
        </h3>
        <p className={`mb-4 max-w-[34rem] font-medium leading-[1.6] text-muted ${TEXT[variant]}`}>{t(`${key}.description`)}</p>
        {/* The stack reads as one mono line here; the project page lists every technology. */}
        <p className="mt-auto line-clamp-2 border-t border-line pt-3.5 font-[family-name:var(--font-mono)] text-[13px] font-medium leading-[1.75] text-text">
          {project.tech.map((name, i) => (
            <span key={name}>
              {/* Real spaces around the dot give the line its break points. */}
              {i > 0 ? (
                <>
                  {" "}
                  <span className="text-fill hc:text-link" aria-hidden="true">
                    ·
                  </span>{" "}
                </>
              ) : null}
              <span className="whitespace-nowrap">{name}</span>
            </span>
          ))}
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {project.links.live ? <AccessButton href={project.links.live} /> : null}
          {project.links.github ? <GithubButton href={project.links.github} /> : null}
        </div>
      </div>
    </article>
  );
}
