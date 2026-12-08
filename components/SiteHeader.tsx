import Link from "next/link";

/**
 * Marketing header.
 *
 * The sign-in link is not optional furniture. Without it a member who lands
 * on the homepage has no way back into his own account except by knowing to
 * type /login, and a man who made a free account from the Peace Monitor has
 * no way back at all.
 */
export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand" href="/">
          <picture><source media="(max-width: 480px)" srcSet="/brand/htd-mark.svg" /><img className="brand-lockup" src="/brand/htd-lockup-on-light.svg" alt="HalfTimeDad" width={191} height={30} /></picture>
        </Link>
        <nav aria-label="Primary navigation">
          <Link href="/#story">Our story</Link>
          <Link href="/#tools">Tools</Link>
          <Link href="/peace-monitor">Peace Monitor</Link>
          <Link href="/#join">Founding Hundred</Link>
        </nav>
        <div className="site-header-actions">
          <a
            className="site-header-social"
            href="https://www.instagram.com/half_time_dad/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="HalfTimeDad on Instagram"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
            </svg>
          </a>
          <Link className="site-header-signin" href="/login">
            Sign in
          </Link>
          <Link className="button button-small" href="/login">
            Start free
          </Link>
        </div>
      </div>
    </header>
  );
}
