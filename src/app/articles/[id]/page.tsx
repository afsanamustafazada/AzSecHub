'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ExternalLink, ShieldCheck } from 'lucide-react';
import Nav from '@/components/Nav';
import { Article, getData, keys, seedArticles } from '@/lib/data';

export default function ArticleDetail() {
  const params = useParams();
  const articleId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const [article, setArticle] = useState<Article | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const articles = getData(keys.articles, seedArticles);
    setArticle(articles.find((item) => item.id === articleId) || null);
    setLoaded(true);
  }, [articleId]);

  if (!loaded) {
    return (
      <>
        <Nav />
        <main className="container section">
          <div className="empty-state">Məqalə yüklənir...</div>
        </main>
      </>
    );
  }

  if (!article) {
    return (
      <>
        <Nav />
        <main className="container section">
          <Link className="link-row" href="/articles">
            <ArrowLeft size={16} /> Məqalələrə qayıt
          </Link>
          <div className="empty-state">Bu məqalə tapılmadı.</div>
        </main>
      </>
    );
  }

  return (
    <>
      <Nav />
      <main className="container section article-shell">
        <Link className="link-row" href="/articles">
          <ArrowLeft size={16} /> Məqalələrə qayıt
        </Link>

        <article className="article-layout">
          <header className="article-hero stack">
            <span className="tag">{article.category} · {article.level}</span>
            <h1 className="h1">{article.title}</h1>
            <p className="lead">{article.excerpt}</p>
            <div className="lab-meta hero-meta">
              <span>{article.author}</span>
              <span>{article.createdAt}</span>
              <span>{article.readTime || '5 dəq'}</span>
            </div>
            {article.sourceUrl && (
              <a className="btn secondary icon-btn source-cta" href={article.sourceUrl} target="_blank" rel="noreferrer">
                Orijinal məqalə <ExternalLink size={16} />
              </a>
            )}
          </header>

          <aside className="card stack article-summary">
            <span className="eyebrow">Qısa yadda saxla</span>
            <ul className="clean-list">
              {(article.summaryPoints || [article.excerpt]).map((item) => (
                <li key={item}>
                  <ShieldCheck size={16} /> {item}
                </li>
              ))}
            </ul>
          </aside>

          <section className="article-body stack lg">
            <div className="card stack">
              <span className="eyebrow">Xülasə</span>
              <p>{article.content}</p>
            </div>

            {(article.sections || []).map((section) => (
              <div className="card stack" key={section.title}>
                <span className="eyebrow">{section.title}</span>
                <p>{section.body}</p>
              </div>
            ))}

            {!!article.tags?.length && (
              <div className="tag-row">
                {article.tags.map((tag) => (
                  <span className="mini-tag" key={tag}>{tag}</span>
                ))}
              </div>
            )}
          </section>
        </article>
      </main>
    </>
  );
}
