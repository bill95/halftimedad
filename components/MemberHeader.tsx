import Link from "next/link";
import SignOutButton from "@/components/SignOutButton";

/**
 * Header for pages behind the door.
 *
 * The marketing header sells the membership. Showing "Join the village" to a
 * man who already joined reads as though the site does not know him.
 *
 * The script sits outside the paid block on purpose: a free account gets one
 * rewrite, and a tool he cannot find is a conversion lever that never fires.
 */
export default function MemberHeader({
  founderNumber,
  tier = "paid",
}: {
  founderNumber?: number | null;
  tier?: "free" | "paid";
}) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand" href="/member">
          <picture><source media="(max-width: 480px)" srcSet="/brand/htd-mark.svg" /><img className="brand-lockup" src="/brand/htd-lockup-on-light.svg" alt="HalfTimeDad" width={191} height={30} /></picture>
        </Link>
        {/* Deliberately not .site-header nav: that element is hidden below
            940px, which left members with no navigation at all on a phone. */}
        <nav className="member-nav" aria-label="Member navigation">
          <Link href="/member/script">Script</Link>
          {tier === "paid" ? (
            <>
              <Link href="/member/check-in">Check-in</Link>
              <Link href="/member/library">Library</Link>
              <Link href="/member/record">Record</Link>
              <Link href="/member/passages">Passages</Link>
            </>
          ) : null}
          <Link href="/peace-monitor">Monitor</Link>
        </nav>
        <div className="member-header-right">
          {founderNumber ? (
            <span className="member-header-number">
              Founder #{String(founderNumber).padStart(3, "0")}
            </span>
          ) : null}
          <Link className="member-header-signout" href="/member/settings">
            Settings
          </Link>
          <SignOutButton />
        </div>
      </div>
    </header>
  );
}
