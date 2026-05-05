import Link from 'next/link';

export default function Nav() {
  return (
    <div className="nav">
      <div className="container nav-inner public-nav">
        <Link className="brand" href="/">
          AzSec<span>Hub</span>
        </Link>
        <div className="nav-links">
          <Link href="/community">Community</Link>
          <Link href="/articles">Məqalələr</Link>
          <Link href="/labs">Lablar</Link>
          <Link href="/mentors">Mentorlar</Link>
        </div>
      </div>
    </div>
  );
}
