import { projects } from "@/data/projects";
import type { FigureKind } from "@/types";
import { Section } from "@/components/ui/Section";
import { Architecture } from "@/components/figures/Architecture";
import { RaceFix } from "@/components/figures/RaceFix";
import { TestMatrix } from "@/components/figures/TestMatrix";
import { Checks } from "@/components/figures/Checks";

const figures: Record<FigureKind, () => React.ReactNode> = {
  architecture: Architecture,
  race: RaceFix,
  matrix: TestMatrix,
  checks: Checks,
};

// Each project is a short case study: a header with the facts beside it, then chapters,
// each with a figure. Figure numbers run in page order and start at 2.
export function Projects() {

  return (
    <Section id="projects" title="Projects" note="Two projects, written up as short case studies.">
      <div className="space-y-20 md:space-y-28">
        {projects.map((project, i) => {
          const hasLinks = Boolean(project.links.live || project.links.code);
          return (
            <article
              key={project.slug}
              aria-labelledby={`${project.slug}-title`}
              className={i > 0 ? "border-t border-line pt-16 md:pt-20" : undefined}
            >
              <header className="grid gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1fr)_13rem]">
                <div>
                  <h3 id={`${project.slug}-title`} className="serif project-name">
                    {project.name}
                  </h3>
                  <p className="mt-4 max-w-[46ch] text-lead text-ink">{project.summary}</p>
                </div>
                <dl className="fact-sheet grid content-start gap-y-3 text-caption lg:border-l lg:border-line lg:pl-6">
                  <div>
                    <dt className="text-small">Built with</dt>
                    <dd className="text-ink">{project.stack.join(", ")}</dd>
                  </div>
                  <div>
                    <dt className="text-small">Where it runs</dt>
                    <dd className="text-ink">{project.hosting}</dd>
                  </div>
                  {hasLinks ? (
                    <div>
                      <dt className="text-small">Links</dt>
                      <dd>
                        {project.links.live ? (
                          <a className="text-link block py-1" href={project.links.live}>
                            Open the live demo
                          </a>
                        ) : null}
                        {project.links.code ? (
                          <a className="text-link block py-1" href={project.links.code}>
                            Read the code on GitHub
                          </a>
                        ) : null}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </header>

              <div className="mt-10 space-y-12">
                {project.chapters.map((chapter) => {
                  const Figure = chapter.figure ? figures[chapter.figure.kind] : null;
                  return (
                    <section key={chapter.heading} aria-label={`${project.name}: ${chapter.heading}`}>
                      <h4 className="serif chapter-heading">{chapter.heading}</h4>
                      {chapter.text.map((t) => (
                        <p key={t} className="mt-3 max-w-[68ch]">
                          {t}
                        </p>
                      ))}
                      {Figure && chapter.figure ? (
                        <figure className="mt-6">
                          <div className="frame rounded-frame border border-line bg-surface px-4 py-6 sm:px-8 sm:py-8">
                            <Figure />
                          </div>
                          <figcaption className="mt-3 text-caption italic  font-medium text-ink">
                            {chapter.figure.caption}
                          </figcaption>
                        </figure>
                      ) : null}
                    </section>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
