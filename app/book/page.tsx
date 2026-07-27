'use client';

import { useSearchParams } from 'next/navigation';
import { FormEvent, Suspense, useState } from 'react';
import { Check, LockKeyhole, MessageCircle, Stethoscope } from 'lucide-react';

function BookingForm() {
  const params = useSearchParams();
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setMessage('');
    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch('/api/appointments', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      setMessage(response.ok ? 'Your appointment request is confirmed. Our team will contact you shortly.' : 'We could not save your request. Please try again after the clinic connection is configured.');
      if (response.ok) form.reset();
    } catch {
      setMessage('We could not send your request. Please check your connection and try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="card form" onSubmit={submit}>
      {message && <div className={message.startsWith('Your') ? 'notice success' : 'notice'} role="status">{message}</div>}
      <div className="two"><input className="input" name="patient_name" placeholder="Full name" required /><input className="input" name="phone" inputMode="tel" placeholder="Mobile number" required /></div>
      <div className="two"><input className="input" name="doctor_name" defaultValue={params.get('doctor') || ''} placeholder="Preferred doctor" /><select name="consultation_type" aria-label="Consultation type"><option>Video consultation</option><option>Audio consultation</option><option>Clinic visit</option></select></div>
      <div className="two"><input className="input" type="date" name="appointment_date" required aria-label="Appointment date" /><input className="input" type="time" name="appointment_time" required aria-label="Appointment time" /></div>
      <textarea name="symptoms" placeholder="Briefly describe your concern" rows={5} />
      <label className="consent"><input type="checkbox" required /> I consent to teleconsultation and the secure processing of my information.</label>
      <button className="btn btn-primary" disabled={sending}>{sending ? 'Sending request…' : 'Request appointment'}</button>
    </form>
  );
}

export default function Book() {
  return (
    <main>
      <section className="page-hero"><div className="container"><span className="eyebrow">BOOK A CONSULTATION</span><h1>Care that fits your day</h1><p>Choose a convenient time and tell us what you need. Our team will confirm your appointment.</p></div></section>
      <section className="section"><div className="container form-shell">
        <div><span className="eyebrow">WHAT TO EXPECT</span><h2>A simple, private booking experience</h2><div className="check-list"><span><Stethoscope size={18} /> Qualified clinical guidance</span><span><MessageCircle size={18} /> Clear follow-up communication</span><span><LockKeyhole size={18} /> Secure health information</span><span><Check size={18} /> Support in local languages</span></div><div className="notice"><strong>Medical notice:</strong> This service is not for emergencies. Contact local emergency services for urgent care.</div></div>
        <Suspense fallback={<div className="card">Loading booking form…</div>}><BookingForm /></Suspense>
      </div></section>
    </main>
  );
}
