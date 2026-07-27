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


-- Production platform identity and workflow schema
create table if not exists profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text, phone text, role text not null default 'patient' check (role in ('patient','doctor','admin')),
 created_at timestamptz default now(), updated_at timestamptz default now()
);
alter table profiles enable row level security;
create policy "Users view own profile" on profiles for select using (auth.uid() = id);
create policy "Users update own profile" on profiles for update using (auth.uid() = id);

alter table appointments add column if not exists patient_id uuid references auth.users(id) on delete set null;
alter table appointments add column if not exists doctor_id uuid references auth.users(id) on delete set null;
alter table appointments add column if not exists email text;
alter table appointments add column if not exists meeting_url text;
alter table appointments add column if not exists payment_status text default 'pending';
alter table appointments add column if not exists payment_id text;
create policy "Patients view own appointments" on appointments for select using (auth.uid() = patient_id);
create policy "Doctors view assigned appointments" on appointments for select using (auth.uid() = doctor_id);
create policy "Doctors update assigned appointments" on appointments for update using (auth.uid() = doctor_id);

create table if not exists reviews (
 id uuid primary key default uuid_generate_v4(), doctor_ref text not null,
 patient_id uuid not null references auth.users(id) on delete cascade,
 rating int not null check (rating between 1 and 5), comment text not null,
 status text default 'pending' check (status in ('pending','published','rejected')), created_at timestamptz default now()
);
alter table reviews enable row level security;
create policy "Public views published reviews" on reviews for select using (status = 'published');
create policy "Patients create own reviews" on reviews for insert with check (auth.uid() = patient_id);

create table if not exists prescriptions (
 id uuid primary key default uuid_generate_v4(), appointment_id uuid references appointments(id) on delete set null,
 doctor_id uuid not null references auth.users(id), patient_id uuid not null references auth.users(id),
 diagnosis text, medicines text not null, instructions text, status text default 'issued', created_at timestamptz default now()
);
alter table prescriptions enable row level security;
create policy "Patients view own prescriptions" on prescriptions for select using (auth.uid() = patient_id);
create policy "Doctors manage issued prescriptions" on prescriptions for all using (auth.uid() = doctor_id) with check (auth.uid() = doctor_id);

create table if not exists lab_bookings (
 id uuid primary key default uuid_generate_v4(), patient_id uuid not null references auth.users(id),
 test_ids text[] not null, collection_date date, address text, total int, status text default 'requested', report_url text, created_at timestamptz default now()
);
alter table lab_bookings enable row level security;
create policy "Patients manage own lab bookings" on lab_bookings for all using (auth.uid() = patient_id) with check (auth.uid() = patient_id);

create table if not exists medicine_orders (
 id uuid primary key default uuid_generate_v4(), patient_id uuid not null references auth.users(id),
 medicine_ids text[] not null, prescription_url text, address text, status text default 'verification', created_at timestamptz default now()
);
alter table medicine_orders enable row level security;
create policy "Patients manage own medicine orders" on medicine_orders for all using (auth.uid() = patient_id) with check (auth.uid() = patient_id);

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin insert into public.profiles(id,full_name,phone) values(new.id,coalesce(new.raw_user_meta_data->>'full_name',''),new.phone) on conflict(id) do nothing; return new; end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
