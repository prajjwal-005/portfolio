import { navLinks } from "@/data/profile";
import { hasResume, siteConfig } from "@/config/site";

// A plain row of links. Not sticky, no blur: it scrolls away with the page.
export function Header() {
  return (
    <header className="mx-auto max-w-page px-5 pt-3 sm:px-10">
      <nav aria-label="Sections">
        <ul className="-ml-2 flex flex-wrap md:justify-end">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="flex min-h-11 items-center px-[0.4rem] text-[0.875rem] text-ink sm:px-3 sm:text-base underline-offset-[0.22em] hover:text-plum hover:underline">
                {link.label}
              </a>
            </li>
          ))}
          {hasResume ? (
            // On phones the resume button sits at the top of the page instead, so the menu fits one line.
            <li className="hidden sm:block">
              <a href={siteConfig.resumeUrl} className="flex min-h-11 items-center px-[0.4rem] text-[0.875rem] text-ink sm:px-3 sm:text-base underline-offset-[0.22em] hover:text-plum hover:underline">
                Resume
              </a>
            </li>
          ) : null}
        </ul>
      </nav>
    </header>
  );
}
