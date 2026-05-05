import Nav from '@/components/Nav';
import { ArticleGrid } from '@/components/DataViews';

export default function Articles() {
  return (
    <>
      <Nav />
      <main className="container section page-shell">
        <span className="eyebrow">Oxu və tətbiq et</span>
        <h1 className="h1">Məqalələr</h1>
        <p className="lead">Azərbaycan dilində cybersecurity məqalələri, roadmap-lər və real nümunələr.</p>
        <ArticleGrid />
      </main>
    </>
  );
}
