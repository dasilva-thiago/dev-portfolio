import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { useRef } from "react";
import { Link } from "react-router";
import { EXPERIENCE, FEATURED_EXPERIENCE, type ExperienceEntry } from "~/entities/experience/model/experience";
import { EXPERIENCE_PATH } from "~/entities/experience/model/paths";
import { ExperienceCard } from "~/entities/experience/ui/ExperienceCard";
import profile from "~/shared/assets/img/profile-about.webp";
import { SITE } from "~/shared/config/site";
import { useLocalizedPath, useT } from "~/shared/i18n/useT";
import { Rich } from "~/shared/lib/Rich";
import { useMotion } from "~/shared/lib/motion";
import { Icon } from "~/shared/ui/Icon";
import { SectionHeading } from "~/shared/ui/SectionHeading";
import { SECTION, SECTION_BLOCK } from "~/shared/ui/section";
import { FeaturedExperience } from "./FeaturedExperience";

const COPY =
  "mt-5 max-w-[475px] text-left text-[18px] font-medium leading-[1.75] tracking-[0.01em] text-muted max-bp480:text-center";

const GROUP_LABEL = "text-[12px] font-semibold uppercase tracking-[0.07em] text-muted";

// Each entry hangs from the rail by a small ring; the current role's ring is filled.
const RAIL = "relative ml-[5px]";
const STOP =
  "relative pl-5 before:absolute before:-left-[6px] before:top-[17px] before:size-[11px] before:rounded-full before:border-2 before:border-link before:content-['']";

function Timeline({ entries, linkTo }: { entries: ExperienceEntry[]; linkTo?: (id: string) => string }) {
  return (
    <div className={`timeline ${RAIL}`}>
      <span aria-hidden="true" className="timeline-rail absolute inset-y-0 left-0 w-px origin-top bg-line" />
      <ol className="m-0 list-none p-0">
      {entries.map((entry) => (
        <li key={entry.id} className={`timeline-stop ${STOP} ${entry.id === FEATURED_EXPERIENCE ? "before:bg-fill" : "before:bg-page"}`}>
          <ExperienceCard entry={entry} variant="row" to={linkTo?.(entry.id)} />
        </li>
      ))}
      </ol>
    </div>
  );
}

export function AboutSection() {
  const { t } = useT();
  const localize = useLocalizedPath();
  const section = useRef<HTMLElement>(null);
  // The rails draw downward and each entry slides in after them; the featured role rises on its own.
  useMotion(section, ({ gsap }) => {
    const root = section.current;
    if (!root) return;
    root.querySelectorAll(".timeline").forEach((list) => {
      const trigger = { trigger: list, start: "top 85%", once: true };
      gsap.from(list.querySelector(".timeline-rail"), {
        scrollTrigger: trigger,
        scaleY: 0,
        duration: 1.1,
        ease: "expo.out",
        clearProps: "all",
      });
      gsap.from(list.querySelectorAll(".timeline-stop"), {
        scrollTrigger: trigger,
        opacity: 0,
        x: -16,
        duration: 0.7,
        stagger: 0.09,
        delay: 0.15,
        ease: "expo.out",
        clearProps: "all",
      });
    });
    gsap.from("#current-experience", {
      scrollTrigger: { trigger: "#current-experience", start: "top 88%", once: true },
      opacity: 0,
      y: 40,
      duration: 0.9,
      ease: "expo.out",
      clearProps: "all",
    });
  });

  return (
    <section id="about" className={`${SECTION} ${SECTION_BLOCK} cursor-default`} ref={section}>
      <SectionHeading>{t("sections.about.title")}</SectionHeading>

      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-start gap-16 max-bp1024:gap-10 max-bp740:grid-cols-1">
        <div className="flex flex-col gap-5 max-bp740:items-center max-bp740:text-center">
          <div className="flex items-center gap-4 max-bp740:flex-col max-bp740:text-center">
            <img
              src={profile}
              alt={SITE.author}
              width={400}
              height={400}
              loading="lazy"
              className={
                "mt-[15px] size-[175px] shrink-0 rounded-full border-2 border-link/50 object-cover " +
                "shadow-[0_0_0_3px_var(--background-color),0_0_0_5px_color-mix(in_srgb,var(--link-color)_40%,transparent),0_20px_60px_var(--shadow-link-md)] " +
                "transition-[transform,box-shadow] duration-[400ms] ease-soft hover:-translate-y-1 " +
                "hover:shadow-[0_0_0_3px_var(--background-color),0_0_0_5px_color-mix(in_srgb,var(--link-color)_40%,transparent),0_20px_60px_var(--shadow-link-lg)]"
              }
            />
            <div>
              <p className="mb-[3px] text-[26px] font-semibold text-text">{SITE.author}</p>
              <p className="text-[13px] font-medium text-link">{t("about.role")}</p>
            </div>
          </div>

          <p className={COPY}>
            <Rich text={t("about.quote")} emClassName="font-semibold text-link" />
          </p>
          <p className={COPY}>{t("about.bio")}</p>
        </div>

        <div className="flex w-full flex-col gap-3">
          <p className={GROUP_LABEL}>{t("sections.about.education")}</p>
          <Timeline entries={EXPERIENCE.filter((entry) => entry.group === "education")} />

          <p className={`${GROUP_LABEL} pt-4`}>{t("sections.about.experience")}</p>
          <Timeline
            entries={EXPERIENCE.filter((entry) => entry.group === "experience")}
            linkTo={(id) => localize(`${EXPERIENCE_PATH}#${id}`)}
          />

          <Link
            to={localize(EXPERIENCE_PATH)}
            className="mt-2 inline-flex items-center gap-2 self-start text-[14px] font-semibold text-link no-underline transition-[gap] duration-[350ms] ease-soft hover:gap-3 max-bp740:self-center"
          >
            <span>{t("about.featured.all")}</span>
            <Icon icon={faArrowRight} />
          </Link>
        </div>
      </div>

      <FeaturedExperience />
    </section>
  );
}
