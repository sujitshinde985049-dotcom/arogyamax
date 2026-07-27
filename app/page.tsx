import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, Check, Gauge, ShieldCheck, Stethoscope, Target } from 'lucide-react';
import DoctorCard, { Doctor } from '@/components/DoctorCard';
import { supabase } from '@/lib/supabase';
import PremiumHero from '@/components/PremiumHero';

const fallback: Doctor[] = [
  { id: '1', name: 'Dr. Ananya Kulkarni', speciality: 'Weight Management', experience: 9, fee: 599, city: 'Pune', languages: ['Marathi', 'Hindi', 'English'], available: true },
  { id: '2', name: 'Dr. Rohit Deshmukh', speciality: 'Orthopaedics', experience: 12, fee: 799, city: 'Mumbai', languages: ['Marathi', 'Hindi', 'English'], available: true },
  { id: '3', name: 'Dr. Meera Patil', speciality: 'General Physician', experience: 8, fee: 499, city: 'Nashik', languages: ['Marathi', 'Hindi'], available: false },
];

async function featuredDoctors() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return fallback;
  try {
    const { data } = await supabase.from('doctors').select('*').eq('active', true).limit(3);
    return data?.length ? data as Doctor[] : fallback;
  } catch {
    return fallback;
  }
}

export default async function Home() {
  const doctors = await featuredDoctors();
  return (
    <main>
      <PremiumHero />

      <section className="section" id="services">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">FOCUSED CARE</span><h2>Care designed around your life</h2><p>Clear plans, qualified guidance and practical follow-upsÃ¢â‚¬â€without the waiting room.</p></div>
          <div className="service-grid">
            <article className="service-card green-card">
              <div><span className="service-number">01</span><h3>Weight management</h3><p>Build sustainable habits with nutrition, lifestyle guidance and doctor-led review where required.</p><ul><li>Initial health assessment</li><li>Personalised habit guidance</li><li>Progress tracking</li></ul><Link href="/doctors?q=Weight%20Management">Meet specialists <ArrowRight size={16} /></Link></div>
              <Image src="/assets/weight-management.jpg" alt="Weight management consultation" width={300} height={420} />
            </article>
            <article className="service-card blue-card">
              <div><span className="service-number">02</span><h3>Knee pain care</h3><p>Understand common knee concerns with mobility assessment, red-flag screening and next-step guidance.</p><ul><li>Pain history review</li><li>Mobility assessment</li><li>Exercise and follow-up plan</li></ul><Link href="/doctors?q=Orthopaedics">Meet specialists <ArrowRight size={16} /></Link></div>
              <Image src="/assets/knee-pain.jpg" alt="Knee pain consultation" width={300} height={420} />
            </article>
          </div>
        </div>
      </section>
      <section className="section bmi-discovery-section" aria-labelledby="bmi-discovery-title">
        <div className="container bmi-discovery-card">
          <div className="bmi-discovery-copy">
            <span className="eyebrow">FREE HEALTH TOOL</span>
            <h2 id="bmi-discovery-title">Check your BMI in seconds</h2>
            <p>Know your BMI, healthy weight range and ideal target weight.</p>
            <Link className="btn btn-primary" href="/bmi-calculator">Calculate BMI <ArrowRight size={17}/></Link>
          </div>
          <div className="bmi-discovery-visual" aria-hidden="true">
            <div className="mini-bmi-gauge"><span><Gauge size={28}/></span><strong>22.4</strong><small>Healthy BMI</small></div>
            <div className="target-weight-card"><Target size={21}/><span>Ideal target<strong>Personalised for you</strong></span></div>
          </div>
        </div>
      </section>
      <section className="section process" id="process">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">HOW IT WORKS</span><h2>Quality care in four simple steps</h2></div>
          <div className="steps">
            <article><span>1</span><CalendarCheck /><h3>Choose a slot</h3><p>Select a doctor and a convenient consultation time.</p></article>
            <article><span>2</span><ShieldCheck /><h3>Share details</h3><p>Tell us about your concern through our secure form.</p></article>
            <article><span>3</span><Stethoscope /><h3>Consult online</h3><p>Connect with your doctor from the comfort of home.</p></article>
            <article><span>4</span><Check /><h3>Follow your plan</h3><p>Receive guidance and an easy-to-follow care plan.</p></article>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container care-banner">
          <div><span className="eyebrow light">CARE AT HOME</span><h2>Professional consultation without the waiting room</h2><p>Designed for busy families who want convenient access to structured, trustworthy healthcare guidance.</p><div className="check-list"><span><Check size={16} /> Marathi, Hindi & English support</span><span><Check size={16} /> Consultation from home</span><span><Check size={16} /> Simple follow-up communication</span></div><Link className="btn btn-light" href="/book">Start consultation</Link></div>
          <Image src="/assets/video-consultation.jpg" alt="Doctor providing an online consultation" width={600} height={400} />
        </div>
      </section>

      <section className="section doctors-preview">
        <div className="container">
          <div className="section-heading row-heading"><div><span className="eyebrow">TRUSTED PROFESSIONALS</span><h2>Doctors available online</h2></div><Link href="/doctors" className="text-link">View all doctors <ArrowRight size={17} /></Link></div>
          <div className="grid">{doctors.map((doctor) => <DoctorCard d={doctor} key={doctor.id} />)}</div>
        </div>
      </section>

      <section className="section final-cta"><div className="container"><div><span className="eyebrow light">YOUR HEALTH, YOUR TIME</span><h2>Ready to take the first step?</h2><p>Book a consultation in a few minutes. Our team will help you from there.</p></div><Link className="btn btn-light" href="/book">Book consultation <ArrowRight size={17} /></Link></div></section>
    </main>
  );
}
