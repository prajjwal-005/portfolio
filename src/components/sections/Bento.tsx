import { profile } from "@/data/profile";
import { problemSolving } from "@/data/background";
import { hasResume, siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { RequestTrace } from "@/components/figures/RequestTrace";
import { MiniKanban, MiniMerge } from "@/components/figures/TileDemos";
import { Mascot } from "@/components/mascot/Mascot";

// The top of the page: a summary-first bento grid, so a recruiter gets the whole picture
// on one screen. Tiles are sage, white and one plum, with no shadows.
//
// Order on a phone: intro, then the quick facts in three rows (availability full width,
// open source and FlowBoard side by side, LeetCode full width), then the login trace
// (it's long on a small screen, so the facts come first). From 768px up: intro and trace side by side,
// facts underneath.
const factText = "serif text-[1rem] leading-snug sm:text-[1.125rem] md:text-[1.25rem]";
const factLink = "text-link mt-2 inline-flex min-h-11 items-center text-[0.9375rem] sm:text-base";

// Keeps hyphenated words like "6-month" and "new-grad" on one line, so narrow phone tiles
// don't break them at the hyphen.
function keepHyphens(text: string) {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export function Bento() {
  return (
    <section aria-labelledby="name" className="mx-auto max-w-page px-4 pb-12 pt-2 sm:px-10 md:pb-20 md:pt-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-12">
        <div className="tile tile-sage relative flex flex-col overflow-hidden col-span-2 md:col-span-7 md:row-span-2">
          <div className="name-box">
            <h1 id="name" className="serif display-name">
              {siteConfig.name}
            </h1>
          </div>
          <div className="md:mt-auto md:pt-10">
            <p className="mt-5 max-w-[26ch] text-[1.3125rem] font-medium leading-snug text-ink sm:text-summary">
              {profile.headline}
            </p>
            <p className="mt-3 max-w-[58ch]">{profile.about}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={`mailto:${siteConfig.email}`} data-mascot="happy" className="flex-1 sm:flex-none">
                Email me
              </ButtonLink>
              {hasResume ? (
                <ButtonLink href={siteConfig.resumeUrl} variant="secondary" className="flex-1 sm:flex-none">
                  View my resume
                </ButtonLink>
              ) : null}
              <ButtonLink href="#projects" variant="secondary" className="basis-full sm:basis-auto">
                See my projects
              </ButtonLink>
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-6">
              <li>
                <a className="text-link inline-flex min-h-11 items-center" href={siteConfig.github}>
                  GitHub
                </a>
              </li>
              <li>
                <a className="text-link inline-flex min-h-11 items-center" href={siteConfig.linkedin}>
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
          {/* The plum mascot standing on the tile's bottom edge. Decoration only. */}
          <Mascot easterEggs />
        </div>

        <figure className="order-last col-span-2 min-w-0 md:order-none md:col-span-5 md:row-span-2">
          <RequestTrace />
          <figcaption className="text-caption text-small">
            <span className="font-medium text-ink">Figure 1.</span> What happens inside FlowBoard&rsquo;s backend when
            someone logs in.
          </figcaption>
        </figure>

        <div className="tile tile-plum col-span-2 md:col-span-3">
          <p className={factText}>{keepHyphens(profile.looking)}</p>
        </div>

        <div className="tile tile-fact tile-white md:col-span-3">
          <MiniMerge />
          <p className={factText}>Two merged pull requests in Accord Project (apap).</p>
          <a className={factLink} href="#open-source">
            Read about my open source work
          </a>
        </div>

        <div className="tile tile-fact tile-white md:col-span-3">
          <MiniKanban />
          <p className={factText}>{keepHyphens(profile.proof)}</p>
          <a className={factLink} href="#projects">
            Read the FlowBoard case study
          </a>
        </div>

        <div className="tile tile-white col-span-2 md:col-span-3">
          <p className={factText}>{problemSolving.rating}, with 350+ DSA problems solved.</p>
          {siteConfig.leetcode ? (
            <a className={factLink} href={siteConfig.leetcode}>
              See my LeetCode profile
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
