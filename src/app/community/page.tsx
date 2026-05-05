import Nav from '@/components/Nav';
import { PostGrid } from '@/components/DataViews';

export default function Community() {
  return (
    <>
      <Nav />
      <main className="container section page-shell">
        <span className="eyebrow">Feed</span>
        <h1 className="h1">Community feed</h1>
        <p className="lead">Xəbərlər, vakansiyalar, eventlər və istifadəçi postları.</p>
        <PostGrid />
      </main>
    </>
  );
}
