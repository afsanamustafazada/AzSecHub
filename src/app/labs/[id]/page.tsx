'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Clock, Flag, Lightbulb, Terminal, Trophy } from 'lucide-react';
import Nav from '@/components/Nav';
import {
  Lab,
  getData,
  isLabSolved,
  keys,
  markLabSolved,
  normalizeLab,
  seedLabs,
} from '@/lib/data';

export default function LabDetail() {
  const params = useParams();
  const labId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const [lab, setLab] = useState<Lab | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [flag, setFlag] = useState('');
  const [solved, setSolved] = useState(false);
  const [message, setMessage] = useState('');
  const [revealedHints, setRevealedHints] = useState<number[]>([]);

  useEffect(() => {
    const labs = getData(keys.labs, seedLabs).map(normalizeLab);
    const current = labs.find((item) => item.id === labId) || null;
    setLab(current);
    setSolved(current ? isLabSolved(current.id) : false);
    setLoaded(true);
  }, [labId]);

  const tools = useMemo(() => lab?.tools || [], [lab]);

  function submitFlag(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!lab) return;
    const submitted = flag.trim();
    if (!submitted) {
      setMessage('Flag boş ola bilməz.');
      return;
    }
    if (submitted === lab.flag.trim()) {
      markLabSolved(lab);
      setSolved(true);
      setMessage(`Düzdür! ${lab.points} XP qazandın.`);
      return;
    }
    setMessage('Flag uyğun gəlmədi. Evidence və hint-ləri bir daha yoxla.');
  }

  function revealHint(index: number) {
    setRevealedHints((current) => (current.includes(index) ? current : [...current, index]));
  }

  if (!loaded) {
    return (
      <>
        <Nav />
        <main className="container section">
          <div className="empty-state">Lab yüklənir...</div>
        </main>
      </>
    );
  }

  if (!lab) {
    return (
      <>
        <Nav />
        <main className="container section">
          <Link className="link-row" href="/labs">
            <ArrowLeft size={16} /> Lab siyahısına qayıt
          </Link>
          <div className="empty-state">Bu lab tapılmadı.</div>
        </main>
      </>
    );
  }

  return (
    <>
      <Nav />
      <main className="container section detail-shell">
        <Link className="link-row" href="/labs">
          <ArrowLeft size={16} /> Lab siyahısına qayıt
        </Link>

        <section className="detail-header">
          <div className="stack">
            <div className="card-topline">
              <span className="tag">{lab.category} · {lab.difficulty}</span>
              {solved && <span className="solved-pill">Solved</span>}
            </div>
            <h1 className="h1">{lab.title}</h1>
            <p className="lead">{lab.description}</p>
            <div className="lab-meta hero-meta">
              <span>
                <Trophy size={16} /> {lab.points} XP
              </span>
              <span>
                <Clock size={16} /> {lab.estimatedTime}
              </span>
              <span>
                <Flag size={16} /> {lab.status}
              </span>
            </div>
          </div>

          <form className="flag-box" onSubmit={submitFlag}>
            <h2>Flag submit</h2>
            <p className="muted">Tapşırığı həll edəndə flag-i bura yaz.</p>
            <input
              className="input"
              placeholder="AZSEC{...}"
              value={flag}
              onChange={(event) => setFlag(event.target.value)}
            />
            <button className="btn icon-btn" type="submit">
              Yoxla <CheckCircle2 size={16} />
            </button>
            {message && <p className={`notice ${solved ? 'success-note' : 'error-note'}`}>{message}</p>}
          </form>
        </section>

        <section className="detail-grid">
          <div className="stack lg">
            <article className="card stack">
              <span className="eyebrow">Ssenari</span>
              <p>{lab.scenario}</p>
            </article>

            <article className="card stack">
              <span className="eyebrow">Tapşırıqlar</span>
              <div className="task-list">
                {(lab.tasks || []).map((task, index) => (
                  <div className="task-item" key={task.id || task.title}>
                    <b>{index + 1}. {task.title}</b>
                    <p className="muted">{task.body}</p>
                  </div>
                ))}
              </div>
            </article>

            {lab.evidence && (
              <article className="card stack">
                <span className="eyebrow">Evidence</span>
                <pre className="code-panel">{lab.evidence}</pre>
              </article>
            )}
          </div>

          <aside className="stack lg">
            <article className="card stack">
              <span className="eyebrow">Məqsədlər</span>
              <ul className="clean-list">
                {(lab.objectives || []).map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} /> {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="card stack">
              <span className="eyebrow">Alətlər</span>
              <div className="tag-row">
                {tools.map((tool) => (
                  <span className="mini-tag" key={tool}>
                    <Terminal size={14} /> {tool}
                  </span>
                ))}
              </div>
            </article>

            {!!lab.hints?.length && (
              <article className="card stack">
                <span className="eyebrow">Hint-lər</span>
                <div className="hint-list">
                  {lab.hints.map((hint, index) => (
                    <button className="hint-button" key={hint} onClick={() => revealHint(index)}>
                      <Lightbulb size={16} />
                      {revealedHints.includes(index) ? hint : `Hint ${index + 1}`}
                    </button>
                  ))}
                </div>
              </article>
            )}

            {!!lab.resources?.length && (
              <article className="card stack">
                <span className="eyebrow">Resurslar</span>
                <ul className="clean-list">
                  {lab.resources.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            )}
          </aside>
        </section>
      </main>
    </>
  );
}
