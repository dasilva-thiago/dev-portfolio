import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope as faEnvelopeRegular, faFileLines as faFileLinesRegular } from "@fortawesome/free-regular-svg-icons";
import { faBriefcase, faEnvelope, faFileLines } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router";
import { projectPath } from "~/entities/project/model/slugs";
import { CvButton } from "~/features/open-cv/CvButton";
import { SITE } from "~/shared/config/site";
import { useLocalizedPath, useT } from "~/shared/i18n/useT";
import { Icon } from "~/shared/ui/Icon";
import { SECTION } from "~/shared/ui/section";
import { HeroFigure } from "./HeroFigure";
import { Typewriter } from "./Typewriter";

const SOCIAL_ICON =
  "inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-social-border bg-social-bg text-[1.05rem] text-social " +
  "transition-[transform,color,border-color,background-color] duration-[350ms] ease-soft " +
  "hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-surface active:translate-y-0 active:scale-95";

const BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-lg border-2 px-4 py-2.5 text-center text-[15px] font-semibold leading-[1.15] no-underline " +
  "transition-[transform,box-shadow,background-color,color] duration-[350ms] ease-soft hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] " +
  "max-bp600:gap-1.5 max-bp600:px-2 max-bp600:py-3 max-bp600:text-[14px] max-bp360:text-[13px]";

const PRIMARY_BUTTON = `${BUTTON} border-fill bg-fill text-on-fill hover:shadow-[0_8px_24px_var(--shadow-link-md)]`;

// Secondary actions carry the ink blue (the 30); only the primary CTA is amber (the 10).
const OUTLINE_BUTTON = `${BUTTON} cursor-pointer border-accent bg-transparent font-[inherit] text-accent hover:bg-accent/8 hover:shadow-[0_8px_24px_color-mix(in_srgb,var(--accent-secondary)_18%,transparent)]`;

// Wraps the figures of the eduAssets sentence (195, 286, 1,971 / 1.971 / 1971) so they read as data and count up;
// the sentence itself is rendered exactly as translated.
function withFigures(text: string) {
  return text.split(/(\d[\d.,]*\d|\d)/).map((part, i) =>
    i % 2 === 1 ? (
      <HeroFigure
        key={i}
        value={part}
        className="hero-figure font-[family-name:var(--font-mono)] font-medium tabular-nums text-text bg-[linear-gradient(transparent_60%,color-mix(in_srgb,var(--fill-color)_42%,transparent)_60%)] px-px dark:bg-[linear-gradient(transparent_74%,color-mix(in_srgb,var(--fill-color)_60%,transparent)_74%)] hc:bg-none hc:text-link"
      />
    ) : (
      part
    ),
  );
}

export function Hero() {
  const { t } = useT();
  const localize = useLocalizedPath();

  return (
    <section
      className={`hero-section ${SECTION} relative flex min-h-[calc(100svh-110px)] cursor-default items-center max-bp1024:min-h-[calc(100svh-90px)] max-bp600:mb-0 max-bp600:min-h-0 max-bp600:pb-10 max-bp600:pt-[78px]`}
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <h1 className="animate-fade-up motion-reduce:animate-none whitespace-nowrap font-[family-name:var(--font-hero)] text-[clamp(44px,8.6vw,128px)] font-bold leading-[0.98] tracking-[-0.035em] text-text max-bp600:text-[11.5vw] hc:text-link hc:[-webkit-text-fill-color:var(--link-color)]">
          {t("hero.title")}
        </h1>

        {/* The rule draws itself from the left right after the name lands; the two columns follow it. */}
        <span
          aria-hidden="true"
          className="mt-10 block h-px origin-left animate-draw bg-line [animation-delay:120ms] motion-reduce:animate-none max-bp600:mt-6"
        />
        <div className="grid grid-cols-[1.15fr_1fr] gap-x-16 gap-y-8 pt-9 max-bp1024:grid-cols-1 max-bp600:pt-6">
          <div className="flex flex-col items-start">
            <p className="hero-subtitle animate-fade-up [animation-delay:220ms] motion-reduce:animate-none text-[clamp(22px,2.4vw,32px)] font-semibold italic leading-[1.25] tracking-[0.2px] text-muted max-bp600:text-[min(5.4vw,24px)]">
              <Typewriter />
            </p>
            <p className="hero-stack animate-fade-up [animation-delay:280ms] motion-reduce:animate-none mt-3 font-[family-name:var(--font-mono)] text-[15px] font-medium tracking-[0.04em] text-text max-bp480:text-[13px]">
              {t("hero.stack")}
            </p>

            <div className="hero-buttons animate-fade-up [animation-delay:340ms] motion-reduce:animate-none mt-8 flex flex-wrap gap-3 max-bp600:mt-6 max-bp600:grid max-bp600:w-full max-bp600:grid-cols-2 max-bp600:gap-2.5">
              <Link to={localize(projectPath("eduassets"))} className={`${PRIMARY_BUTTON} max-bp600:col-span-2`}>
                <Icon icon={faBriefcase} />
                <span>{t("hero.cta")}</span>
              </Link>
              <CvButton id="hero-cv-button" className={OUTLINE_BUTTON}>
                <Icon icon={faFileLines} /> <span>{t("nav.cv")}</span>
              </CvButton>
              <Link to={localize("/#contact")} className={OUTLINE_BUTTON}>
                <Icon icon={faEnvelope} /> <span>{t("nav.contact")}</span>
              </Link>
            </div>
          </div>

          <div className="hero-description animate-fade-up [animation-delay:420ms] motion-reduce:animate-none flex flex-col items-start self-start rounded-2xl bg-[color-mix(in_srgb,var(--accent-secondary)_14%,var(--white-color))] px-9 py-8 hc:border hc:border-line max-bp600:px-6 max-bp600:py-6">
            {/* Availability as a highlighter stroke, the same marker the figures below use. */}
            <p className="hero-greeting text-[15.5px] font-semibold text-text">
              <span className="bg-[linear-gradient(transparent_58%,color-mix(in_srgb,var(--fill-color)_50%,transparent)_58%)] px-0.5 dark:bg-[linear-gradient(transparent_74%,color-mix(in_srgb,var(--fill-color)_60%,transparent)_74%)] hc:bg-none hc:underline hc:decoration-link hc:underline-offset-4">{t("hero.availability")}</span>
            </p>
            <p className="mt-4 max-w-[46ch] text-[1.075rem] leading-[1.75] text-muted max-bp600:text-[1rem] max-bp600:leading-[1.7]">
              {withFigures(t("hero.description"))}
            </p>
            <p className="mt-3 font-semibold text-accent">{t("hero.location")}</p>

            <div className="hero-social-links mt-6 flex items-center gap-3">
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" className={SOCIAL_ICON} aria-label="GitHub">
                <Icon icon={faGithub} />
              </a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className={SOCIAL_ICON} aria-label="LinkedIn">
                <Icon icon={faLinkedinIn} />
              </a>
              <a href={`mailto:${SITE.email}`} className={SOCIAL_ICON} aria-label="Email">
                <Icon icon={faEnvelopeRegular} />
              </a>
              <CvButton id="hero-cv-icon" className={SOCIAL_ICON} ariaLabel={t("nav.aria.cv")}>
                <Icon icon={faFileLinesRegular} />
              </CvButton>
            </div>
          </div>
        </div>
      </div>

      {/* Discreet scroll cue: a hairline with an amber segment sliding down, wide screens only. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-7 left-1/2 hidden h-12 w-px -translate-x-1/2 animate-fade-up overflow-hidden bg-line [animation-delay:900ms] motion-reduce:animate-none bp1024:block"
      >
        <span className="absolute inset-x-0 top-0 h-3 animate-scroll-cue bg-link motion-reduce:animate-none" />
      </span>
    </section>
  );
}
