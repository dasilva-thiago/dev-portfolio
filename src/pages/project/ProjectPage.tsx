import { getProject } from "~/entities/project/model/projects";
import type { ProjectSlug } from "~/entities/project/model/slugs";
import { useLocalizedPath, useResources, useT } from "~/shared/i18n/useT";
import { BackLink } from "~/shared/ui/BackLink";
import { AccessButton, GithubButton } from "~/shared/ui/ProjectLinks";
import { ProjectTag } from "~/shared/ui/ProjectTag";
import { SkipLink } from "~/shared/ui/SkipLink";
import { SiteNav } from "~/widgets/site-nav/SiteNav";

const INTRO_P = "mb-5 max-w-[38rem] text-[1.125rem] font-medium leading-[1.75] text-muted last:mb-0";
const SECTION_P = "mb-4 max-w-[35rem] text-[1rem] font-medium leading-[1.75] text-muted last:mb-0";
const SECTION_H2 =
  "mb-3.5 font-[family-name:var(--font-hero)] text-[1.5rem] font-bold leading-[1.15] tracking-[-0.02em] text-text max-bp480:text-[1.3rem]";

const TECH_CHIP =
  "border border-l-2 border-line border-l-accent bg-surface px-2.5 py-[3px] font-[family-name:var(--font-mono)] text-[12.5px] tracking-[0.04em] text-text";

export function ProjectPage({ slug }: { slug: ProjectSlug }) {
  const { t } = useT();
  const localize = useLocalizedPath();
  const project = getProject(slug);
  const key = `projects.${slug}` as const;
  const article = useResources().projects[slug].article;
  const galleriesCopy = "galleries" in article ? article.galleries : undefined;

  return (
    <>
      <SkipLink />
      <SiteNav floating />

      <main id="main-content" className="min-h-screen bg-page">
        <BackLink to={localize("/#projects")} label={t("projectArticle.back")} />

        <div className="mx-auto max-w-[1400px]">
          <article>
            <div
              data-nav-hero
              className={
                "relative h-[clamp(220px,48vh,480px)] w-full overflow-hidden bg-surface [view-transition-name:project-cover] " +
                "after:pointer-events-none after:absolute after:inset-0 after:content-[''] hc:after:hidden " +
                "after:bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--background-color)_15%,transparent)_0%,transparent_25%,transparent_45%,color-mix(in_srgb,var(--background-color)_65%,transparent)_75%,var(--background-color)_100%)]"
              }
            >
              <img
                src={project.heroImage.src}
                alt={t(`${key}.alt`)}
                width={project.heroImage.width}
                height={project.heroImage.height}
                className="block size-full object-cover object-center"
              />
            </div>

            <div className="mx-auto max-w-[1120px] px-[clamp(1.25rem,5vw,2.5rem)] pb-24 text-text max-bp640:pb-16">
              <header className="relative z-[1] -mt-10 mb-10 max-bp640:-mt-6 hc:mt-6">
                <ProjectTag className="mb-3">{t(`${key}.tag`)}</ProjectTag>
                <h1 className="block font-[family-name:var(--font-hero)] text-[clamp(2.4rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-text">
                  {t(`${key}.title`)}
                </h1>
              </header>

              {/* Article on the left; links and the full stack stay in view on the right from 1025px. */}
              <div className="grid grid-cols-[minmax(0,680px)_260px] justify-between gap-x-16 max-bp1024:grid-cols-1">
              <aside className="col-start-2 row-start-1 max-bp1024:col-start-1 max-bp1024:mb-10 max-bp1024:border-b max-bp1024:border-line max-bp1024:pb-8">
                <div className="sticky top-28 flex flex-col gap-6">
                  <div className="flex flex-wrap gap-3 bp1024:flex-col bp1024:items-stretch">
                    {project.links.live ? <AccessButton href={project.links.live} /> : null}
                    {project.links.github ? <GithubButton href={project.links.github} /> : null}
                  </div>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0 max-bp1024:hidden">
                    {project.tech.map((name) => (
                      <li key={name} className={TECH_CHIP}>
                        {name}
                      </li>
                    ))}
                  </ul>
                  {/* Below 1025px the stack shrinks to one mono paragraph so the article starts sooner. */}
                  <p className="hidden font-[family-name:var(--font-mono)] text-[13px] font-medium leading-[1.75] text-text max-bp1024:block">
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
                </div>
              </aside>

              <div className="col-start-1 row-start-1 max-bp1024:row-start-2">
              <div className="mb-12">
                {article.intro.map((paragraph) => (
                  <p key={paragraph} className={INTRO_P}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {article.sections.map((section) => (
                <section key={section.heading} className="mb-11">
                  <h2 className={SECTION_H2}>
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className={SECTION_P}>
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}

              {project.galleries?.map((images, g) => {
                const copy = galleriesCopy?.[g];
                if (!copy) return null;
                return (
                  <section key={copy.heading} className="mb-11">
                    <h2 className={SECTION_H2}>{copy.heading}</h2>
                    <div className="grid grid-cols-2 gap-4 max-bp480:gap-3">
                      {images.map((image, i) => (
                        <figure key={image.src} className={`m-0 ${image.height > image.width ? "" : "col-span-2"}`}>
                          <img
                            src={image.src}
                            alt={copy.items[i]?.alt ?? ""}
                            width={image.width}
                            height={image.height}
                            loading="lazy"
                            decoding="async"
                            className={`block h-auto w-full rounded-xl border border-line ${image.render ? "bg-[#1d2127]" : "bg-surface"}`}
                          />
                          <figcaption className="mt-2 text-[0.875rem] font-medium leading-[1.6] text-muted">
                            {copy.items[i]?.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </section>
                );
              })}
              </div>
              </div>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}
