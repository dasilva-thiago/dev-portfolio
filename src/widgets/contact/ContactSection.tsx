import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faFileLines } from "@fortawesome/free-solid-svg-icons";
import { useRef } from "react";
import { ContactForm } from "~/features/contact-form/ContactForm";
import { CvButton } from "~/features/open-cv/CvButton";
import { SITE } from "~/shared/config/site";
import { useT } from "~/shared/i18n/useT";
import { useMotion } from "~/shared/lib/motion";
import { useSectionFade } from "~/shared/lib/useSectionFade";
import { Icon } from "~/shared/ui/Icon";
import { SectionHeading } from "~/shared/ui/SectionHeading";
import { SECTION, SECTION_BLOCK } from "~/shared/ui/section";

const CV_BUTTON =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-link bg-transparent px-4 py-2.5 font-[family-name:var(--font-body)] text-[15px] font-semibold leading-none text-link " +
  "transition-[transform,box-shadow,background-color] duration-[350ms] ease-soft hover:-translate-y-0.5 hover:bg-link/8 hover:shadow-[0_8px_24px_var(--shadow-link-sm)] active:translate-y-0 active:scale-[0.98]";

const CHANNEL =
  "inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-[18px] text-text no-underline " +
  "transition-[transform,color,border-color] duration-[350ms] ease-soft hover:-translate-y-0.5 hover:border-link hover:text-link active:translate-y-0 active:scale-95";

export function ContactSection() {
  const { t } = useT();
  const section = useRef<HTMLElement>(null);
  useSectionFade(section);

  useMotion(section, ({ gsap }) => {
    const root = section.current;
    if (!root) return;
    const trigger = { trigger: root, start: "top 82%", once: true };
    gsap.from("h2", { scrollTrigger: trigger, opacity: 0, y: 20, duration: 0.6, ease: "power2.out", clearProps: "all" });
    gsap.from(".contact-form-wrapper", {
      scrollTrigger: trigger,
      opacity: 0,
      y: 24,
      duration: 0.7,
      ease: "power3.out",
      clearProps: "all",
    });
  });

  return (
    <section id="contact" className={`${SECTION} ${SECTION_BLOCK} band-blue !mb-0 border-t-0 cursor-default`} ref={section}>
      <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-16 max-bp1024:gap-10 max-bp850:grid-cols-1">
        <div>
          <SectionHeading className="!mb-6">{t("sections.contact.title")}</SectionHeading>
          <p className="max-w-[46ch] text-[1.05rem] font-medium leading-[1.75] text-muted max-bp600:text-[0.98rem]">
            {t("contact.intro")}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${SITE.email}`} className={CHANNEL} aria-label="Email">
              <Icon icon={faEnvelope} />
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className={CHANNEL} aria-label="LinkedIn">
              <Icon icon={faLinkedinIn} />
            </a>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className={CHANNEL} aria-label="GitHub">
              <Icon icon={faGithub} />
            </a>
            <CvButton id="contact-cv-btn" className={`${CV_BUTTON} ml-2`} ariaLabel={t("a11y.resume")}>
              <Icon icon={faFileLines} />
              <span>{t("nav.cv")}</span>
            </CvButton>
          </div>
        </div>

        <div className="contact-form-wrapper rounded-2xl border border-line bg-surface p-8 max-bp600:p-5">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
