import { hasResume, siteConfig } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Mascot } from "@/components/mascot/Mascot";

export function Contact() {
  return (
    <Section id="contact" title="Contact" decoration={<Mascot variant="wave" />}>
      <p className="text-lead text-ink">
        Email is the fastest way to reach me. I&rsquo;m based in {siteConfig.location}.
      </p>
      <p className="mt-4">
        <a
          href={`mailto:${siteConfig.email}`}
          className="text-link text-[clamp(1.125rem,4.2vw,1.75rem)] font-medium leading-tight"
        >
          {siteConfig.email.split("@")[0]}@<wbr />
          {siteConfig.email.split("@")[1]}
        </a>
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href={`mailto:${siteConfig.email}`} data-mascot="happy" className="flex-1 sm:flex-none">
          Email me
        </ButtonLink>
        <CopyEmail email={siteConfig.email} />
      </div>

      <ul className="mt-5 flex flex-wrap gap-x-6">
        <li>
          <a className="text-link inline-flex min-h-11 items-center" href={siteConfig.github}>
            GitHub profile
          </a>
        </li>
        <li>
          <a className="text-link inline-flex min-h-11 items-center" href={siteConfig.linkedin}>
            LinkedIn profile
          </a>
        </li>
        {hasResume ? (
          <li>
            <a className="text-link inline-flex min-h-11 items-center" href={siteConfig.resumeUrl}>
              View my resume
            </a>
          </li>
        ) : null}
      </ul>
    </Section>
  );
}
