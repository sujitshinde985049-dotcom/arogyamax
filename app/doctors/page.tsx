import DoctorCard, { Doctor } from '@/components/DoctorCard';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

const fallback: Doctor[] = [
  { id: '1', name: 'Dr. Ananya Kulkarni', speciality: 'Weight Management', experience: 9, fee: 599, city: 'Pune', languages: ['Marathi', 'Hindi', 'English'], available: true },
  { id: '2', name: 'Dr. Rohit Deshmukh', speciality: 'Orthopaedics', experience: 12, fee: 799, city: 'Mumbai', languages: ['Marathi', 'Hindi', 'English'], available: true },
  { id: '3', name: 'Dr. Meera Patil', speciality: 'General Physician', experience: 8, fee: 499, city: 'Nashik', languages: ['Marathi', 'Hindi'], available: false },
];

export default async function Doctors({ searchParams }: { searchParams: Promise<{ q?: string; city?: string }> }) {
  const filters = await searchParams;
  let doctors = fallback.filter((doctor) => {
    const query = filters.q?.toLowerCase();
    const city = filters.city?.toLowerCase();
    return (!query || doctor.name.toLowerCase().includes(query) || doctor.speciality.toLowerCase().includes(query))
      && (!city || doctor.city.toLowerCase().includes(city));
  });

  if (isSupabaseConfigured) {
    try {
      let query = supabase.from('doctors').select('*').eq('active', true);
      if (filters.q) query = query.or(`name.ilike.%${filters.q}%,speciality.ilike.%${filters.q}%`);
      if (filters.city) query = query.ilike('city', `%${filters.city}%`);
      const { data } = await query;
      if (data) doctors = data as Doctor[];
    } catch {
      // The local catalogue keeps search useful until Supabase is connected.
    }
  }

  return (
    <main>
      <section className="page-hero"><div className="container"><span className="eyebrow">FIND THE RIGHT CARE</span><h1>Doctors who listen</h1><p>Search qualified professionals by speciality or city and book a convenient online consultation.</p></div></section>
      <section className="section"><div className="container">
        <form className="search">
          <input className="input" name="q" defaultValue={filters.q} placeholder="Doctor or speciality" aria-label="Doctor or speciality" />
          <input className="input" name="city" defaultValue={filters.city} placeholder="City" aria-label="City" />
          <button className="btn btn-primary">Search doctors</button>
        </form>
        {doctors.length ? <div className="grid">{doctors.map((doctor) => <DoctorCard d={doctor} key={doctor.id} />)}</div> : <div className="notice">No doctors match those filters. Try another speciality or city.</div>}
      </div></section>
    </main>
  );
}
