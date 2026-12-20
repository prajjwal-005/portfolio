import { education, experience, openSource, problemSolving, skills } from "@/data/background";
import { siteConfig } from "@/config/site";
import { listToSentence } from "@/lib/utils";
import { Section } from "@/components/ui/Section";

const row = "grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[7rem_1fr]";

export function OpenSource() {
  return (
    <Section id="open-source" title="Open source">
      <div className="max-w-[68ch]">
        <p className="text-lead text-ink">{openSource.title}</p>
        <p className="mt-1 text-caption text-small">
          {openSource.when}. Written in {listToSentence(openSource.stack)}.
        </p>
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {openSource.prs.map((pr) => (
            <li key={pr.href} className="py-4">
              <p>{pr.text}</p>
              <a className="text-link mt-1 inline-flex min-h-11 items-center" href={pr.href}>
                {pr.label} on GitHub
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function ProblemSolving() {
  return (
    <Section id="problem-solving" title="Problem solving">
      <div className="max-w-[68ch]">
        <p className="serif text-[clamp(1.75rem,4vw,2.5rem)] leading-tight">{problemSolving.rating}</p>
        <p className="mt-2">{problemSolving.detail}</p>
        {siteConfig.leetcode ? (
          <a className="text-link mt-2 inline-flex min-h-11 items-center" href={siteConfig.leetcode}>
            See my LeetCode profile
          </a>
        ) : null}
      </div>
    </Section>
  );
}

// Experience and education share one section: both are short.
export function Experience() {
  return (
    <Section id="experience" title="Experience and education">
      <dl className="max-w-[68ch] divide-y divide-line border-y border-line">
        {experience.map((item) => (
          <div key={item.title} className={row}>
            <dt className="text-small">{item.when}</dt>
            <dd>
              <p className="font-medium text-ink">{item.title}</p>
              <p>{item.org}</p>
              <p className="mt-2">{item.detail}</p>
            </dd>
          </div>
        ))}
        <div className={row}>
          <dt className="text-small">{education.when}</dt>
          <dd>
            <p className="font-medium text-ink">{education.degree}</p>
            <p>
              {education.school}. {education.cgpa}.
            </p>
            <p className="mt-2">{education.school2}</p>
          </dd>
        </div>
      </dl>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="max-w-[68ch] divide-y divide-line border-y border-line">
        {skills.map((s) => (
          <div key={s.group} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[9.5rem_1fr]">
            <dt className="font-medium text-ink">{s.group}</dt>
            <dd>{listToSentence(s.items)}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
