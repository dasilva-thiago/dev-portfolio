import { useRef } from "react";
import { PROJECTS } from "~/entities/project/model/projects";
import { ProjectCard } from "~/entities/project/ui/ProjectCard";
import { useT } from "~/shared/i18n/useT";
import { useMotion } from "~/shared/lib/motion";
import { useSectionFade } from "~/shared/lib/useSectionFade";
import { SectionHeading } from "~/shared/ui/SectionHeading";
import { SECTION, SECTION_BLOCK } from "~/shared/ui/section";

export function ProjectsShowcase() {
  const { t } = useT();
  const section = useRef<HTMLElement>(null);
  useSectionFade(section);

  useMotion(section, ({ gsap }) => {
    const root = section.current;
    if (!root) return;
    gsap.from(["h2", ".section-subtitle"], {
      scrollTrigger: { trigger: root, start: "top 82%", once: true },
      opacity: 0,
      y: 24,
      duration: 0.65,
      stagger: 0.14,
      ease: "power2.out",
      clearProps: "all",
    });
  });

  const featured = PROJECTS.filter((p) => p.variant === "featured");
  const secondary = PROJECTS.filter((p) => p.variant === "secondary");
  const compact = PROJECTS.filter((p) => p.variant === "compact");

  return (
    <section id="projects" className={`${SECTION} ${SECTION_BLOCK} relative z-[1] cursor-default`} ref={section}>
      <SectionHeading subtitle={t("sections.projects.subtitle")} subtitleClassName="section-subtitle">
        {t("sections.projects.title")}
      </SectionHeading>

      {/* Featured full width, then a wide secondary card beside the first compact one, then three compact cards. */}
      <div className="grid grid-cols-12 gap-6 max-bp600:gap-5">
        {featured.map((project) => (
          <div key={project.slug} className="col-span-12 flex">
            <ProjectCard project={project} />
          </div>
        ))}
        {secondary.map((project) => (
          <div key={project.slug} className="col-span-7 flex max-bp1024:col-span-12">
            <ProjectCard project={project} />
          </div>
        ))}
        {compact.map((project, i) => (
          <div
            key={project.slug}
            className={`flex max-bp740:col-span-12 ${i === 0 ? "col-span-5 max-bp1024:col-span-6" : "col-span-4 max-bp1024:col-span-6"}`}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}
