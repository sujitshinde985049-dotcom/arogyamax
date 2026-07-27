'use client';

import { FormEvent, useState } from 'react';

export default function Admin() {
  const [message, setMessage] = useState('');

  async function addDoctor(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const body = {
      name: fields.get('name'), speciality: fields.get('speciality'), city: fields.get('city'),
      experience: Number(fields.get('experience')), fee: Number(fields.get('fee')),
      languages: String(fields.get('languages')).split(',').map((item) => item.trim()).filter(Boolean),
      active: true, available: true, image_url: fields.get('image_url'),
    };
    const response = await fetch('/api/doctors', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    setMessage(response.ok ? 'Doctor added successfully.' : 'Could not add the doctor. Check the Supabase connection.');
    if (response.ok) form.reset();
  }

  return (
    <main>
      <section className="page-hero"><div className="container"><span className="eyebrow">AROGYAMAX ADMIN</span><h1>Add a doctor</h1><p>Publish a new professional profile to the live doctor directory.</p></div></section>
      <section className="section"><div className="container" style={{ maxWidth: 820 }}>
        <div className="notice">Protect this page with authentication and role-based access before a public launch.</div>
        {message && <p role="status">{message}</p>}
        <form className="card form" onSubmit={addDoctor}>
          <div className="two"><input className="input" name="name" placeholder="Doctor name" required /><input className="input" name="speciality" placeholder="Speciality" required /></div>
          <div className="two"><input className="input" name="city" placeholder="City" required /><input className="input" name="languages" placeholder="Marathi, Hindi, English" required /></div>
          <div className="two"><input className="input" type="number" min="0" name="experience" placeholder="Years of experience" required /><input className="input" type="number" min="0" name="fee" placeholder="Consultation fee" required /></div>
          <input className="input" name="image_url" type="url" placeholder="Profile image URL (optional)" />
          <button className="btn btn-primary">Add doctor</button>
        </form>
      </div></section>
    </main>
  );
}
