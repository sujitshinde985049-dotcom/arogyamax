import Link from 'next/link';

export type Doctor = {
  id: string;
  name: string;
  speciality: string;
  experience: number;
  fee: number;
  city: string;
  languages: string[];
  image_url?: string;
  available: boolean;
};

export default function DoctorCard({ d }: { d: Doctor }) {
  return (
    <article className="card">
      <div className="doctor">
        {/* External URLs are supported for database-provided profile photos. */}
        <img className="avatar" src={d.image_url || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=300&q=80'} alt={d.name} />
        <div>
          <span className="badge">{d.available ? 'Available today' : 'Next slot soon'}</span>
          <h3>{d.name}</h3>
          <div className="meta">{d.speciality} · {d.experience} years</div>
          <div className="meta">{d.city} · {d.languages?.join(', ')}</div>
          <strong className="fee">₹{d.fee} consultation</strong>
        </div>
      </div>
      <Link className="btn btn-primary" style={{ width: '100%', marginTop: 18 }} href={`/book?doctor=${encodeURIComponent(d.name)}`}>Book consultation</Link>
    </article>
  );
}
