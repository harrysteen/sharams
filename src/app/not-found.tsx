import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found – sharmasthfilms.in" };

// Mirrors the live site's 404 page. Its search box sends people to the Team
// directory, which filters by the term (the only searchable content here).
export default function NotFound() {
  return (
    <div className="nf-page">
      <section className="nf">
        <h1>This page doesn&apos;t seem to exist.</h1>
        <form className="nf-search" action="/team" role="search">
          <label className="sr-only" htmlFor="nf-q">
            Search for:
          </label>
          <input id="nf-q" type="search" name="q" placeholder="Search..." />
          <button type="submit" aria-label="Search">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path
                fill="currentColor"
                d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
              />
            </svg>
          </button>
        </form>
      </section>
    </div>
  );
}
