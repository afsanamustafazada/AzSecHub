import Link from 'next/link';
import Nav from '@/components/Nav';
import { ArticleGrid, LabGrid, MentorGrid, PostGrid } from '@/components/DataViews';

export default function Home() {
  return (
    <>
      <Nav />
      <main className="container">
        <section className="hero grid hero-grid">
          <div className="stack">
            <span className="eyebrow">Azərbaycan dilində cybersecurity ekosistemi</span>
            <h1 className="h1">Öyrən, lab həll et, XP topla və community-yə qoşul.</h1>
            <p className="lead">
              AzSecHub praktik lablar, məqalələr, mentor profilləri və community elanlarını bir araya gətirən
              Azərbaycan dilli cybersecurity platformasıdır.
            </p>
            <div className="actions">
              <Link className="btn" href="/labs">Labları aç</Link>
              <Link className="btn secondary" href="/community">Community-yə bax</Link>
            </div>
          </div>

          <div className="card stack">
            <h2>Başlanğıc meydança</h2>
            <p className="muted">
              Web, SOC, Linux, forensics, cloud və GRC üzrə ilk lablar artıq flag submit və progress ilə işləyir.
            </p>
            <div className="grid stats">
              <div className="stat">
                <b>10</b>
                <p>Lab</p>
              </div>
              <div className="stat">
                <b>XP</b>
                <p>Progress</p>
              </div>
              <div className="stat">
                <b>AZ</b>
                <p>Kontent</p>
              </div>
              <div className="stat">
                <b>1:1</b>
                <p>Mentor</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Praktiki lablar</h2>
            <Link className="btn secondary" href="/labs">Hamısı</Link>
          </div>
          <LabGrid limit={3} />
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Populyar məqalələr</h2>
            <Link className="btn secondary" href="/articles">Hamısı</Link>
          </div>
          <ArticleGrid limit={3} />
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Son xəbərlər və elanlar</h2>
            <Link className="btn secondary" href="/community">Hamısı</Link>
          </div>
          <PostGrid limit={3} />
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Mentorlar</h2>
            <Link className="btn secondary" href="/mentors">Hamısı</Link>
          </div>
          <MentorGrid limit={3} />
        </section>
      </main>
      <footer className="footer">
        <div className="container">AzSecHub demo · production üçün backend, real auth və server-side flag validation əlavə edilməlidir.</div>
      </footer>
    </>
  );
}
