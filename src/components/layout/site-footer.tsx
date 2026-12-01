import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  GitHubIcon,
  LinkedInIcon,
  RssIcon,
  XIcon,
  YouTubeIcon,
} from "@/components/icons/social-icons";
import { BrandMark } from "@/components/layout/brand-mark";
import { author, footerColumns, footerSocials, routes, site } from "@/lib/content";

const socialIcons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
  youtube: YouTubeIcon,
  rss: RssIcon,
} as const;

const linkClass =
  "tap-target text-[14.5px] text-white/65 transition-colors duration-300 ease-expo hover:text-cornflower-200";

/**
 * Dark in both themes. In light mode it is the inverse surface; in dark mode
 * it takes the header's chrome colour instead, so the two ends of the page
 * match. The rounded top edge is what separates it from the page, so it
 * carries a hairline in dark mode, where both are near-black.
 */
export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden rounded-t-[clamp(28px,4.5vw,56px)] bg-bg-inverse text-white dark:border dark:border-b-0 dark:border-white/10 dark:bg-chrome-night">
      <div
        aria-hidden
        className="pointer-events-none absolute top-[-260px] right-[-200px] -z-10 size-[560px] opacity-60"
        style={{ background: "var(--glow-violet)" }}
      />

      <div className="mx-auto max-w-page px-gutter pt-[clamp(44px,6vw,80px)] pb-[calc(env(safe-area-inset-bottom,0px)+2rem)]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Link href={routes.home} className="inline-flex w-fit items-center gap-2.5">
            <BrandMark size={26} glow />
            <span className="font-display text-[20px] font-bold tracking-[-0.02em]">
              {site.name}
            </span>
          </Link>
          <Link
            href={routes.articles}
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-brand px-[22px] py-[11px] text-[14px] font-semibold text-on-brand shadow-glow-sm transition-[transform,box-shadow] duration-300 ease-bounce hover:-translate-y-0.5 hover:shadow-glow-md active:scale-[0.96]"
          >
            Read the archive
            <ArrowRight className="size-4 transition-transform duration-300 ease-expo group-hover:translate-x-0.5" />
          </Link>
        </div>

        <p className="mt-4 max-w-[420px] text-[15px] leading-[1.65] text-white/60">
          {site.description}
        </p>

        <nav
          aria-label="Footer"
          className="mt-[clamp(40px,5vw,64px)] grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:gap-x-[clamp(32px,6vw,96px)]"
        >
          {footerColumns.map((column) => (
            <div key={column.title}>
              <p className="text-[15px] font-bold text-white">{column.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-[clamp(40px,5vw,64px)] flex flex-col-reverse gap-5 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1.5 text-[13px] text-white/50 sm:flex-row sm:gap-x-6">
            <span>
              © {new Date().getUTCFullYear()} {author.name}. All rights reserved.
            </span>
            <span>Engineering publication on AI & Systems</span>
          </div>

          {/* Right padding on wide layouts keeps the last icon clear of the fixed
              scroll-to-top button, which sits over this corner at the page end. */}
          <ul className="-ml-2 flex items-center gap-1 md:mr-14 md:ml-0">
            {footerSocials.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex size-10 items-center justify-center rounded-full text-white/65 transition-colors duration-300 ease-expo hover:bg-white/10 hover:text-cornflower-200"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
