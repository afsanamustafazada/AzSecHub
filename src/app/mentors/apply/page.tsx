'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Send } from 'lucide-react';
import Nav from '@/components/Nav';
import { MentorApplication, getData, keys, seedMentorApplications, setData, uid } from '@/lib/data';

const emptyForm = {
  name: '',
  role: '',
  bio: '',
  skills: '',
  experience: '',
  price: '',
  contact: '',
  linkedin: '',
};

export default function MentorApply() {
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name || !form.role || !form.contact || !form.skills) {
      setMessage('Ad, rol, bacarıqlar və əlaqə sahələri mütləqdir.');
      return;
    }

    const applications = getData(keys.mentorApplications, seedMentorApplications);
    const next: MentorApplication = {
      id: uid('ma'),
      ...form,
      status: 'Pending',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setData(keys.mentorApplications, [next, ...applications]);
    setForm(emptyForm);
    setMessage('Müraciət göndərildi. Admin paneldə “Mentor müraciətləri” bölməsində görünəcək.');
  }

  return (
    <>
      <Nav />
      <main className="container section detail-shell">
        <Link className="link-row" href="/mentors">
          <ArrowLeft size={16} /> Mentor siyahısına qayıt
        </Link>
        <section className="detail-header">
          <div className="stack">
            <span className="eyebrow">Mentor qeydiyyatı</span>
            <h1 className="h1">Öz profilini göndər</h1>
            <p className="lead">
              Təcrübəni, öyrədə biləcəyin mövzuları və əlaqə məlumatını yaz. Admin təsdiq edəndən sonra profil mentorlar
              bölməsində görünə bilər.
            </p>
          </div>

          <div className="card stack">
            <h2>Nümunə profil</h2>
            <p className="muted">Web Security Mentor · OWASP Top 10 · Burp Suite · 35 AZN / saat</p>
          </div>
        </section>

        <form className="card stack mentor-form" onSubmit={submit}>
          <div className="grid cards-3">
            <input className="input" placeholder="Ad Soyad" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            <input className="input" placeholder="Rol: SOC Mentor, Web Security Mentor..." value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} />
            <input className="input" placeholder="Qiymət: 35 AZN / saat" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} />
          </div>
          <textarea placeholder="Haqqında qısa bio" value={form.bio} onChange={(event) => setForm({ ...form, bio: event.target.value })} />
          <div className="grid cards-3">
            <textarea placeholder="Bacarıqlar: OWASP, SIEM, Linux..." value={form.skills} onChange={(event) => setForm({ ...form, skills: event.target.value })} />
            <textarea placeholder="Təcrübə: neçə il, hansı layihələr, sertifikatlar" value={form.experience} onChange={(event) => setForm({ ...form, experience: event.target.value })} />
            <textarea placeholder="LinkedIn / portfolio linki" value={form.linkedin} onChange={(event) => setForm({ ...form, linkedin: event.target.value })} />
          </div>
          <input className="input" placeholder="Email və ya əlaqə" value={form.contact} onChange={(event) => setForm({ ...form, contact: event.target.value })} />
          <button className="btn icon-btn" type="submit">
            Müraciəti göndər <Send size={16} />
          </button>
          {message && <p className="notice success-note">{message}</p>}
        </form>
      </main>
    </>
  );
}
