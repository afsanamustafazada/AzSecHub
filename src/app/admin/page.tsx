'use client';

import { useEffect, useState, type ReactNode } from 'react';
import {
  Article,
  Mentor,
  MentorApplication,
  Lab,
  LabTask,
  Post,
  getData,
  keys,
  normalizeLab,
  seedArticles,
  seedLabs,
  seedMentors,
  seedMentorApplications,
  seedPosts,
  setData,
  uid,
} from '@/lib/data';

type Tab = 'articles' | 'mentors' | 'mentorApplications' | 'labs' | 'posts';
type Field = [string, string, string?];
type LabForm = Lab & {
  tagsText: string;
  toolsText: string;
  objectivesText: string;
  tasksText: string;
  hintsText: string;
  resourcesText: string;
};

const loginEmail = 'admin@azsechub.az';
const loginPass = 'admin123';

export default function Admin() {
  const [logged, setLogged] = useState(false);
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [tab, setTab] = useState<Tab>('articles');
  const [articles, setArticles] = useState<Article[]>([]);
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [mentorApplications, setMentorApplications] = useState<MentorApplication[]>([]);
  const [labs, setLabs] = useState<Lab[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    setLogged(localStorage.getItem('azsechub_admin') === 'yes');
    setArticles(getData(keys.articles, seedArticles));
    setMentors(getData(keys.mentors, seedMentors));
    setMentorApplications(getData(keys.mentorApplications, seedMentorApplications));
    setLabs(getData(keys.labs, seedLabs).map(normalizeLab));
    setPosts(getData(keys.posts, seedPosts));
  }, []);

  function saveAll() {
    setData(keys.articles, articles);
    setData(keys.mentors, mentors);
    setData(keys.mentorApplications, mentorApplications);
    setData(keys.labs, labs);
    setData(keys.posts, posts);
    alert('Yadda saxlanıldı');
  }

  if (!logged) {
    return (
      <div className="container login-shell">
        <div className="card stack">
          <h1>Admin giriş</h1>
          <p className="muted">Email: admin@azsechub.az · Şifrə: admin123</p>
          <input className="input" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
          <input
            className="input"
            placeholder="Şifrə"
            type="password"
            value={pass}
            onChange={(event) => setPass(event.target.value)}
          />
          <button
            className="btn"
            onClick={() => {
              if (email === loginEmail && pass === loginPass) {
                localStorage.setItem('azsechub_admin', 'yes');
                setLogged(true);
              } else {
                alert('Login yanlışdır');
              }
            }}
          >
            Daxil ol
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <aside className="sidebar stack">
        <div>
          <h2>AzSecHub Admin</h2>
          <p className="muted">Content idarə paneli</p>
        </div>
        <button className="btn secondary" onClick={() => setTab('articles')}>Məqalələr</button>
        <button className="btn secondary" onClick={() => setTab('mentors')}>Mentorlar</button>
        <button className="btn secondary" onClick={() => setTab('mentorApplications')}>Mentor müraciətləri</button>
        <button className="btn secondary" onClick={() => setTab('labs')}>Lablar</button>
        <button className="btn secondary" onClick={() => setTab('posts')}>Xəbər / Elan</button>
        <button className="btn success" onClick={saveAll}>Hamısını saxla</button>
        <button
          className="btn danger"
          onClick={() => {
            localStorage.removeItem('azsechub_admin');
            setLogged(false);
          }}
        >
          Çıxış
        </button>
        <a className="btn secondary" href="/">Sayta qayıt</a>
      </aside>
      <main className="admin-main">
        {tab === 'articles' && <ArticleAdmin items={articles} setItems={setArticles} />}
        {tab === 'mentors' && <MentorAdmin items={mentors} setItems={setMentors} />}
        {tab === 'mentorApplications' && (
          <MentorApplicationsAdmin
            items={mentorApplications}
            setItems={setMentorApplications}
            mentors={mentors}
            setMentors={setMentors}
          />
        )}
        {tab === 'labs' && <LabAdmin items={labs} setItems={setLabs} />}
        {tab === 'posts' && <PostAdmin items={posts} setItems={setPosts} />}
      </main>
    </div>
  );
}

function ArticleAdmin({ items, setItems }: { items: Article[]; setItems: (items: Article[]) => void }) {
  const empty: Article = {
    id: '',
    title: '',
    category: '',
    excerpt: '',
    content: '',
    author: '',
    level: 'Beginner',
    createdAt: new Date().toISOString().slice(0, 10),
    sourceUrl: '',
    readTime: '5 dəq',
  };
  const [form, setForm] = useState(empty);

  function save() {
    if (!form.title) return alert('Başlıq yaz');
    const item = { ...form, id: form.id || uid('a') };
    setItems(form.id ? items.map((current) => (current.id === form.id ? item : current)) : [item, ...items]);
    setForm(empty);
  }

  return (
    <Panel title="Məqalələr" add={save} reset={() => setForm(empty)}>
      <Form
        fields={[
          ['title', 'Başlıq'],
          ['category', 'Kateqoriya'],
          ['excerpt', 'Qısa açıqlama'],
          ['author', 'Müəllif'],
          ['level', 'Səviyyə'],
          ['readTime', 'Oxuma vaxtı'],
          ['sourceUrl', 'Mənbə linki'],
        ]}
        f={form}
        setF={setForm}
      />
      <textarea placeholder="Məqalə mətni" value={form.content} onChange={(event) => setForm({ ...form, content: event.target.value })} />
      <List
        rows={items.map((item) => [item.id, item.title, item.category])}
        edit={(id) => setForm(items.find((item) => item.id === id) || empty)}
        del={(id) => setItems(items.filter((item) => item.id !== id))}
      />
    </Panel>
  );
}

function MentorAdmin({ items, setItems }: { items: Mentor[]; setItems: (items: Mentor[]) => void }) {
  const empty: Mentor = { id: '', name: '', role: '', bio: '', skills: '', price: '', contact: '', avatar: 'AZ' };
  const [form, setForm] = useState(empty);

  function save() {
    if (!form.name) return alert('Ad yaz');
    const item = { ...form, id: form.id || uid('m') };
    setItems(form.id ? items.map((current) => (current.id === form.id ? item : current)) : [item, ...items]);
    setForm(empty);
  }

  return (
    <Panel title="Mentorlar" add={save} reset={() => setForm(empty)}>
      <Form
        fields={[
          ['name', 'Ad Soyad'],
          ['role', 'Rol'],
          ['skills', 'Bacarıqlar'],
          ['price', 'Qiymət'],
          ['contact', 'Email/əlaqə'],
          ['avatar', 'Avatar hərfləri'],
        ]}
        f={form}
        setF={setForm}
      />
      <textarea placeholder="Bio" value={form.bio} onChange={(event) => setForm({ ...form, bio: event.target.value })} />
      <List
        rows={items.map((item) => [item.id, item.name, item.role])}
        edit={(id) => setForm(items.find((item) => item.id === id) || empty)}
        del={(id) => setItems(items.filter((item) => item.id !== id))}
      />
    </Panel>
  );
}

function MentorApplicationsAdmin({
  items,
  setItems,
  mentors,
  setMentors,
}: {
  items: MentorApplication[];
  setItems: (items: MentorApplication[]) => void;
  mentors: Mentor[];
  setMentors: (items: Mentor[]) => void;
}) {
  function approve(application: MentorApplication) {
    const mentor: Mentor = {
      id: uid('m'),
      name: application.name,
      role: application.role,
      bio: application.bio,
      skills: application.skills,
      price: application.price || 'Razılaşma yolu ilə',
      contact: application.contact,
      avatar: initials(application.name),
    };
    setMentors([mentor, ...mentors]);
    setItems(items.map((item) => (item.id === application.id ? { ...item, status: 'Approved' } : item)));
  }

  return (
    <div className="stack lg">
      <h1>Mentor müraciətləri</h1>
      <div className="grid cards-3">
        {items.map((application) => (
          <article className="card stack" key={application.id}>
            <div className="card-topline">
              <span className="tag">{application.status}</span>
              <span className="mini-tag">{application.createdAt}</span>
            </div>
            <h3>{application.name}</h3>
            <p><b>{application.role}</b></p>
            <p className="muted">{application.bio}</p>
            <p><b>Bacarıqlar:</b> {application.skills}</p>
            <p className="muted">{application.experience}</p>
            <p className="muted">{application.price} · {application.contact}</p>
            {application.linkedin && (
              <a className="btn secondary" href={application.linkedin} target="_blank" rel="noreferrer">Profil linki</a>
            )}
            <div className="actions">
              <button className="btn success" onClick={() => approve(application)} disabled={application.status === 'Approved'}>
                Təsdiqlə
              </button>
              <button
                className="btn danger"
                onClick={() => setItems(items.map((item) => (item.id === application.id ? { ...item, status: 'Rejected' } : item)))}
              >
                Rədd et
              </button>
            </div>
          </article>
        ))}
      </div>
      {!items.length && <div className="empty-state">Hələ mentor müraciəti yoxdur.</div>}
    </div>
  );
}

function LabAdmin({ items, setItems }: { items: Lab[]; setItems: (items: Lab[]) => void }) {
  const [form, setForm] = useState<LabForm>(labToForm());

  function save() {
    if (!form.title) return alert('Başlıq yaz');
    if (!form.flag) return alert('Flag yaz');
    const item = formToLab(form);
    setItems(form.id ? items.map((current) => (current.id === form.id ? item : current)) : [item, ...items]);
    setForm(labToForm());
  }

  return (
    <Panel title="Lablar" add={save} reset={() => setForm(labToForm())}>
      <Form
        fields={[
          ['title', 'Başlıq'],
          ['difficulty', 'Çətinlik: Easy/Medium/Hard'],
          ['category', 'Kateqoriya'],
          ['flag', 'Flag'],
          ['points', 'XP xal', 'number'],
          ['estimatedTime', 'Təxmini vaxt'],
          ['status', 'Status: Live/Draft'],
          ['author', 'Müəllif'],
        ]}
        f={form}
        setF={setForm}
      />
      <textarea placeholder="Qısa təsvir" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
      <textarea placeholder="Ssenari" value={form.scenario} onChange={(event) => setForm({ ...form, scenario: event.target.value })} />
      <textarea placeholder="Evidence / log / kod nümunəsi" value={form.evidence} onChange={(event) => setForm({ ...form, evidence: event.target.value })} />
      <div className="grid cards-3">
        <textarea placeholder="Məqsədlər: hər sətrə bir maddə" value={form.objectivesText} onChange={(event) => setForm({ ...form, objectivesText: event.target.value })} />
        <textarea placeholder="Tapşırıqlar: Başlıq - izah" value={form.tasksText} onChange={(event) => setForm({ ...form, tasksText: event.target.value })} />
        <textarea placeholder="Hint-lər: hər sətrə bir hint" value={form.hintsText} onChange={(event) => setForm({ ...form, hintsText: event.target.value })} />
      </div>
      <Form
        fields={[
          ['tagsText', 'Tag-lər: vergüllə'],
          ['toolsText', 'Alətlər: vergüllə'],
          ['resourcesText', 'Resurslar: vergüllə və ya sətrlə'],
        ]}
        f={form}
        setF={setForm}
      />
      <List
        rows={items.map((item) => [item.id, item.title, `${item.difficulty} · ${item.points} XP`])}
        edit={(id) => setForm(labToForm(items.find((item) => item.id === id)))}
        del={(id) => setItems(items.filter((item) => item.id !== id))}
      />
    </Panel>
  );
}

function PostAdmin({ items, setItems }: { items: Post[]; setItems: (items: Post[]) => void }) {
  const empty: Post = {
    id: '',
    title: '',
    type: 'Xəbər',
    body: '',
    author: 'Admin',
    createdAt: new Date().toISOString().slice(0, 10),
    sourceUrl: '',
    sourceName: '',
    category: '',
    location: '',
  };
  const [form, setForm] = useState(empty);

  function save() {
    if (!form.title) return alert('Başlıq yaz');
    const item = { ...form, id: form.id || uid('p') };
    setItems(form.id ? items.map((current) => (current.id === form.id ? item : current)) : [item, ...items]);
    setForm(empty);
  }

  return (
    <Panel title="Xəbər / Elan / Post" add={save} reset={() => setForm(empty)}>
      <Form
        fields={[
          ['title', 'Başlıq'],
          ['type', 'Tip: Xəbər/Elan/Post/Event'],
          ['author', 'Müəllif'],
          ['createdAt', 'Tarix'],
          ['sourceName', 'Mənbə adı'],
          ['sourceUrl', 'Mənbə linki'],
          ['category', 'Kateqoriya'],
          ['location', 'Məkan'],
        ]}
        f={form}
        setF={setForm}
      />
      <textarea placeholder="Mətn" value={form.body} onChange={(event) => setForm({ ...form, body: event.target.value })} />
      <List
        rows={items.map((item) => [item.id, item.title, item.type])}
        edit={(id) => setForm(items.find((item) => item.id === id) || empty)}
        del={(id) => setItems(items.filter((item) => item.id !== id))}
      />
    </Panel>
  );
}

function Panel({ title, children, add, reset }: { title: string; children: ReactNode; add: () => void; reset: () => void }) {
  return (
    <div className="stack lg">
      <h1>{title}</h1>
      <div className="card stack">
        <h3>Əlavə et / Redaktə et</h3>
        {children}
        <div className="actions">
          <button className="btn" onClick={add}>Yadda saxla</button>
          <button className="btn secondary" onClick={reset}>Formu təmizlə</button>
        </div>
      </div>
    </div>
  );
}

function Form({ fields, f, setF }: { fields: Field[]; f: Record<string, any>; setF: (value: any) => void }) {
  return (
    <div className="grid cards-3">
      {fields.map(([key, placeholder, type]) => (
        <input
          key={key}
          className="input"
          placeholder={placeholder}
          type={type || 'text'}
          value={f[key] ?? ''}
          onChange={(event) => setF({ ...f, [key]: event.target.value })}
        />
      ))}
    </div>
  );
}

function List({ rows, edit, del }: { rows: string[][]; edit: (id: string) => void; del: (id: string) => void }) {
  return (
    <div className="card stack admin-list">
      <h3>Siyahı</h3>
      <table className="table">
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              <td>{row[1]}</td>
              <td>{row[2]}</td>
              <td>
                <button className="btn secondary" onClick={() => edit(row[0])}>Düzəliş</button>
                <button className="btn danger" onClick={() => del(row[0])}>Sil</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function labToForm(lab?: Lab): LabForm {
  const normalized = normalizeLab(
    lab || {
      id: '',
      title: '',
      difficulty: 'Easy',
      category: '',
      description: '',
      flag: '',
      points: 100,
      estimatedTime: '20 dəq',
      status: 'Live',
      author: 'AzSecHub Team',
    },
  );
  return {
    ...normalized,
    tagsText: (normalized.tags || []).join(', '),
    toolsText: (normalized.tools || []).join(', '),
    objectivesText: (normalized.objectives || []).join('\n'),
    tasksText: (normalized.tasks || []).map((task) => `${task.title} - ${task.body}`).join('\n'),
    hintsText: (normalized.hints || []).join('\n'),
    resourcesText: (normalized.resources || []).join('\n'),
  };
}

function formToLab(form: LabForm): Lab {
  const fallbackId = form.title
    .toLowerCase()
    .replace(/[^a-z0-9əöğüşıç]+/gi, '-')
    .replace(/^-|-$/g, '');

  return normalizeLab({
    id: form.id || fallbackId || uid('l'),
    title: form.title,
    difficulty: form.difficulty || 'Easy',
    category: form.category,
    description: form.description,
    flag: form.flag,
    points: Number(form.points) || 100,
    estimatedTime: form.estimatedTime,
    tags: splitComma(form.tagsText),
    tools: splitComma(form.toolsText),
    objectives: splitLines(form.objectivesText),
    scenario: form.scenario,
    evidence: form.evidence,
    tasks: parseTasks(form.tasksText),
    hints: splitLines(form.hintsText),
    resources: splitLoose(form.resourcesText),
    author: form.author,
    status: form.status,
  });
}

function splitLines(value = '') {
  return value
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
}

function splitComma(value = '') {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function splitLoose(value = '') {
  return value
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'AZ';
}

function parseTasks(value = ''): LabTask[] {
  return splitLines(value).map((line, index) => {
    const [title, ...rest] = line.split(' - ');
    return {
      id: `task-${index + 1}`,
      title: title.trim() || `Tapşırıq ${index + 1}`,
      body: rest.join(' - ').trim() || line.trim(),
    };
  });
}
