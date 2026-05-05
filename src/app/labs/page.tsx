import Nav from '@/components/Nav';
import { LabGrid } from '@/components/DataViews';

export default function Labs() {
  return (
    <>
      <Nav />
      <main className="container section page-shell">
        <span className="eyebrow">Praktika meydançası</span>
        <h1 className="h1">Lablar</h1>
        <p className="lead">
          Web, SOC, Linux, forensics, cloud və GRC mövzularında Azərbaycan dilində praktik tapşırıqlar.
        </p>
        <LabGrid />
      </main>
    </>
  );
}
