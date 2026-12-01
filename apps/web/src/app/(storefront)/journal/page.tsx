"use client";

import Link from "next/link";
import { BLOG_POSTS } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { MediaImg } from "@/components/ui/MediaImg";

/* L'ordre d'affichage est celui du journal d'origine, pas celui de data.ts. */
const JOURNAL_SLUGS = [
  "beauty-secrets-from-around-the-world-rituals-and-ingredients-you-need-to-try",
  "how-to-make-your-routine-more-eco-friendly",
  "is-a-toner-necessary-in-your-skincare-routine",
  "your-skincare-and-makeup-routine-impacts-your-well-being",
  "the-ultimate-guide-to-choosing-the-right-foundation-for-your-skin-tone",
] as const;

const JOURNAL_POSTS = JOURNAL_SLUGS.map(
  (slug) => BLOG_POSTS.find((post) => post.slug === slug)!,
);

/* Seuls ces articles ont un descriptif dans le journal d'origine. */
const WITH_DESCRIPTION = new Set<string>([
  JOURNAL_SLUGS[0],
  JOURNAL_SLUGS[3],
  JOURNAL_SLUGS[4],
]);

export default function JournalPage() {
  return (
    <div className="journal">
      <section id="blog" style={{ backgroundImage: "url('/blogbg.svg')" }}>
        <div className="container">
          <div className="blog__intro text-center">
            <h1 className="blog__intro-title">
              <span className="font-serif">clean</span>
              <br /> journal
            </h1>
            <p className="maxwidth text-center">
              Our simple philosophy in all that we do. We are passionate about
              skin care, we are truekind.
            </p>

            <svg
              className="arrow-text"
              width="260"
              height="568"
              viewBox="0 0 260 568"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <mask id="maskarrowtext_blog">
                <path
                  className="mask-path-intro"
                  strokeDashoffset="835"
                  strokeDasharray="835, 850"
                  d="M0.271018 563.471C0.0722111 563.702 0.0982756 564.051 0.329254 564.249L4.09319 567.489C4.32415 567.688 4.67257 567.662 4.8714 567.431C5.0702 567.2 5.04412 566.851 4.81314 566.653L1.46741 563.773L4.3472 560.427C4.54599 560.196 4.5199 559.848 4.28894 559.649C4.05796 559.45 3.70955 559.476 3.51074 559.707L0.271018 563.471ZM31.6107 1.53591C212.353 101.883 273.377 237.214 254.913 349.923C236.447 462.65 138.442 552.968 0.648044 563.281L0.730409 564.381C138.975 554.034 237.444 463.386 256.002 350.101C274.563 236.797 213.162 101.07 32.1464 0.571044L31.6107 1.53591Z"
                />
              </mask>
              <path
                mask="url(#maskarrowtext_blog)"
                d="M0.271018 563.471C0.0722111 563.702 0.0982756 564.051 0.329254 564.249L4.09319 567.489C4.32415 567.688 4.67257 567.662 4.8714 567.431C5.0702 567.2 5.04412 566.851 4.81314 566.653L1.46741 563.773L4.3472 560.427C4.54599 560.196 4.5199 559.848 4.28894 559.649C4.05796 559.45 3.70955 559.476 3.51074 559.707L0.271018 563.471ZM31.6107 1.53591C212.353 101.883 273.377 237.214 254.913 349.923C236.447 462.65 138.442 552.968 0.648044 563.281L0.730409 564.381C138.975 554.034 237.444 463.386 256.002 350.101C274.563 236.797 213.162 101.07 32.1464 0.571044L31.6107 1.53591Z"
                fill="black"
              />
            </svg>

            <a
              href="#blog-feed"
              className="arrowlong arrowlong-down icon-clone scale-intro"
              aria-label="Voir les articles"
            >
              <svg
                className="icon-down"
                width="8"
                height="36"
                viewBox="0 0 8 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3.66787 35.6599C3.8513 35.8433 4.1487 35.8433 4.33212 35.6599L7.32126 32.6708C7.50469 32.4873 7.50469 32.1899 7.32126 32.0065C7.13783 31.8231 6.84043 31.8231 6.65701 32.0065L4 34.6635L1.34299 32.0065C1.15956 31.8231 0.862167 31.8231 0.678739 32.0065C0.495311 32.1899 0.495311 32.4873 0.678739 32.6708L3.66787 35.6599ZM3.5303 0.769531L3.5303 35.3278L4.4697 35.3278L4.4697 0.769531L3.5303 0.769531Z"
                  fill="white"
                />
              </svg>
            </a>
          </div>

          <div id="blog-feed" className="blog__feed blog-scroll">
            {JOURNAL_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/journal/${post.slug}`}
                className="blog__feed-item article-card fade-bottom"
                aria-label={post.title}
              >
                <MediaImg
                  className="n-a"
                  src={post.image}
                  alt={post.title}
                  sizes="(max-width: 767.98px) 100vw, 50vw"
                />
                <h2 className="blog__title">{post.title}</h2>
                {WITH_DESCRIPTION.has(post.slug) && post.excerpt && (
                  <p className="blog__desc">{post.excerpt}</p>
                )}
                <span className="blog__date">{formatDate(post.date)}</span>
              </Link>
            ))}
            <div className="spacer" style={{ clear: "both" }} />
          </div>
        </div>
      </section>
    </div>
  );
}
