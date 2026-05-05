import Link from 'next/link';
import Nav from '@/components/Nav';
import { MentorGrid } from '@/components/DataViews';

export default function Mentors() {
  return (
    <>
      <Nav />
      <main className="container section page-shell">
        <div className="section-head">
          <div>
            <span className="eyebrow">Mentorluq şəbəkəsi</span>
            <h1 className="h1">Mentorlar</h1>
            <p className="lead">Pentest, SOC, Linux və DevSecOps üzrə mentor profilləri.</p>
          </div>
          <Link className="btn" href="/mentors/apply">Mentor ol</Link>
        </div>
        <MentorGrid />
      </main>
    </>
  );
}
