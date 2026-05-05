'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Briefcase, CheckCircle2, Clock, ExternalLink, Newspaper, Search, SlidersHorizontal, Trophy } from 'lucide-react';
import {
  Article,
  Mentor,
  Lab,
  Post,
  getData,
  getSolvedLabs,
  getTotalXp,
  keys,
  normalizeLab,
  seedArticles,
  seedMentors,
  seedLabs,
  seedPosts,
  SolvedLab,
} from '@/lib/data';

export function ArticleGrid({ limit }: { limit?: number }) {
  const [items, setItems] = useState<Article[]>([]);

  useEffect(() => setItems(getData(keys.articles, seedArticles)), []);

  return (
    <div className="grid cards-3">
      {items.slice(0, limit || 99).map((article) => (
        <article className={`card stack ${article.id === 'sql-injection-sevda-khidirova' ? 'featured-card' : ''}`} key={article.id}>
          <span className="tag">{article.category} · {article.level}</span>
          <h3>{article.title}</h3>
          <p className="muted">{article.excerpt}</p>
          <div className="lab-meta">
            <span>
              <Clock size={15} /> {article.readTime || '5 dəq'}
            </span>
            <span>{article.createdAt}</span>
          </div>
          <p className="muted">Müəllif: {article.author}</p>
          <Link className="btn secondary icon-btn" href={`/articles/${article.id}`}>
            Oxu <ArrowRight size={16} />
          </Link>
        </article>
      ))}
    </div>
  );
}

export function MentorGrid({ limit }: { limit?: number }) {
  const [items, setItems] = useState<Mentor[]>([]);

  useEffect(() => setItems(getData(keys.mentors, seedMentors)), []);

  return (
    <div className="grid cards-3">
      {items.slice(0, limit || 99).map((mentor) => (
        <article className="card stack" key={mentor.id}>
          <div className="avatar-mark">{mentor.avatar}</div>
          <h3>{mentor.name}</h3>
          <span className="tag">{mentor.role}</span>
          <p className="muted">{mentor.bio}</p>
          <p>
            <b>Bacarıqlar:</b> {mentor.skills}
          </p>
          <p className="muted">
            {mentor.price} · {mentor.contact}
          </p>
          <a className="btn secondary icon-btn" href={`mailto:${mentor.contact}`}>
            Əlaqə saxla <ArrowRight size={16} />
          </a>
        </article>
      ))}
    </div>
  );
}

export function LabGrid({ limit }: { limit?: number }) {
  const [items, setItems] = useState<Lab[]>([]);
  const [solved, setSolved] = useState<SolvedLab[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Hamısı');
  const [difficulty, setDifficulty] = useState('Hamısı');

  useEffect(() => {
    setItems(getData(keys.labs, seedLabs).map(normalizeLab));
    setSolved(getSolvedLabs());
  }, []);

  const solvedIds = useMemo(() => new Set(solved.map((item) => item.labId)), [solved]);
  const compact = Boolean(limit);
  const categories = useMemo(() => ['Hamısı', ...Array.from(new Set(items.map((item) => item.category)))], [items]);
  const difficulties = useMemo(
    () => ['Hamısı', ...Array.from(new Set(items.map((item) => item.difficulty)))],
    [items],
  );

  const visible = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return items.filter((lab) => {
      const matchesQuery =
        !normalizedQuery ||
        [lab.title, lab.description, lab.category, ...(lab.tags || [])]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesCategory = category === 'Hamısı' || lab.category === category;
      const matchesDifficulty = difficulty === 'Hamısı' || lab.difficulty === difficulty;
      return matchesQuery && matchesCategory && matchesDifficulty;
    });
  }, [items, query, category, difficulty]);

  const shown = visible.slice(0, limit || visible.length);

  return (
    <div className="stack lg">
      {!compact && (
        <>
          <div className="progress-strip">
            <div>
              <span className="eyebrow">Sənin progressin</span>
              <h2>{solved.length} lab tamamlandı</h2>
              <p className="muted">XP, solved status və flag nəticələri bu demo mərhələdə brauzerdə saxlanır.</p>
            </div>
            <div className="progress-metrics">
              <div>
                <Trophy size={18} />
                <b>{getTotalXp(solved)}</b>
                <span>XP</span>
              </div>
              <div>
                <CheckCircle2 size={18} />
                <b>{items.length ? Math.round((solved.length / items.length) * 100) : 0}%</b>
                <span>tamamlanıb</span>
              </div>
            </div>
          </div>

          <div className="lab-toolbar">
            <label className="search-box">
              <Search size={18} />
              <input
                placeholder="Lab axtar..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <div className="filter-group">
              <SlidersHorizontal size={18} />
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
                {difficulties.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>
        </>
      )}

      <div className="grid cards-3">
        {shown.map((lab) => {
          const isSolved = solvedIds.has(lab.id);
          return (
            <article className={`card lab-card stack ${isSolved ? 'is-solved' : ''}`} key={lab.id}>
              <div className="card-topline">
                <span className="tag">{lab.category} · {lab.difficulty}</span>
                {isSolved && <span className="solved-pill">Solved</span>}
              </div>
              <h3>{lab.title}</h3>
              <p className="muted">{lab.description}</p>
              <div className="lab-meta">
                <span>
                  <Trophy size={15} /> {lab.points} XP
                </span>
                <span>
                  <Clock size={15} /> {lab.estimatedTime}
                </span>
              </div>
              <div className="tag-row">
                {(lab.tags || []).slice(0, 3).map((tag) => (
                  <span className="mini-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <Link className="btn secondary icon-btn" href={`/labs/${lab.id}`}>
                Labı aç <ArrowRight size={16} />
              </Link>
            </article>
          );
        })}
      </div>

      {!shown.length && <div className="empty-state">Bu filtrə uyğun lab tapılmadı.</div>}
    </div>
  );
}

export function PostGrid({ limit }: { limit?: number }) {
  const [items, setItems] = useState<Post[]>([]);

  useEffect(() => setItems(getData(keys.posts, seedPosts)), []);

  return (
    <div className="grid cards-3">
      {items.slice(0, limit || 99).map((post) => (
        <article className={`card stack ${post.type === 'Elan' ? 'job-card' : ''}`} key={post.id}>
          <div className="card-topline">
            <span className="tag">{post.type}</span>
            {post.type === 'Elan' ? <Briefcase size={18} /> : <Newspaper size={18} />}
          </div>
          <h3>{post.title}</h3>
          <p className="muted">{post.body}</p>
          {!!post.tags?.length && (
            <div className="tag-row">
              {post.tags.slice(0, 3).map((tag) => (
                <span className="mini-tag" key={tag}>{tag}</span>
              ))}
            </div>
          )}
          <p className="muted">
            {post.author} · {post.createdAt}{post.location ? ` · ${post.location}` : ''}
          </p>
          {post.sourceUrl && (
            <a className="btn secondary icon-btn" href={post.sourceUrl} target="_blank" rel="noreferrer">
              Mənbəyə keç <ExternalLink size={16} />
            </a>
          )}
        </article>
      ))}
    </div>
  );
}
