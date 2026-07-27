create extension if not exists "uuid-ossp";
create table if not exists doctors (
 id uuid primary key default uuid_generate_v4(), name text not null, speciality text not null,
 experience int default 0, fee int default 0, city text, languages text[] default '{}',
 image_url text, available boolean default true, active boolean default true, created_at timestamptz default now()
);
create table if not exists appointments (
 id uuid primary key default uuid_generate_v4(), patient_name text not null, phone text not null,
 doctor_name text, consultation_type text, appointment_date date, appointment_time time,
 symptoms text, status text default 'pending', created_at timestamptz default now()
);
alter table doctors enable row level security;
alter table appointments enable row level security;
create policy "Public can view active doctors" on doctors for select using (active = true);
-- Server-side inserts use SUPABASE_SERVICE_ROLE_KEY and bypass RLS.
create table if not exists bmi_history (
 id uuid primary key default uuid_generate_v4(), user_id uuid not null references auth.users(id) on delete cascade,
 bmi numeric(5,2) not null, weight_kg numeric(6,2) not null, height_cm numeric(6,2) not null,
 age int not null, gender text not null, bmr int, daily_calories int, created_at timestamptz default now()
);
alter table bmi_history enable row level security;
create policy "Users can view own BMI history" on bmi_history for select using (auth.uid() = user_id);
create policy "Users can insert own BMI history" on bmi_history for insert with check (auth.uid() = user_id);
create policy "Users can delete own BMI history" on bmi_history for delete using (auth.uid() = user_id);
insert into doctors(name,speciality,experience,fee,city,languages,image_url) values
('Dr. Ananya Kulkarni','Weight Management',9,599,'Pune',array['Marathi','Hindi','English'],'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80'),
('Dr. Rohit Deshmukh','Orthopaedics',12,799,'Mumbai',array['Marathi','Hindi','English'],'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80'),
('Dr. Meera Patil','General Physician',8,499,'Nashik',array['Marathi','Hindi'],'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=500&q=80');

