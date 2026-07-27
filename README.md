# Arogya Max Dynamic Healthcare Platform

Dynamic Next.js + Supabase MVP for a multi-doctor online consultation platform.

## Features
- Dynamic doctor listings from Supabase
- Search by doctor, speciality and city
- Appointment requests saved in database
- Admin page to add doctors
- Responsive corporate healthcare UI
- Production-ready environment variable structure

## Setup
1. Create a Supabase project.
2. Open SQL Editor and run `sql/schema.sql`.
3. Copy `.env.example` to `.env.local` and add your keys.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open `http://localhost:3000`.

## Deploy
Import the repository into Vercel and add the same environment variables.

## Security before launch
- Protect `/admin` with Supabase Auth.
- Add doctor verification and registration-number fields.
- Add privacy policy, terms, refund policy and telemedicine consent.
- Do not expose `SUPABASE_SERVICE_ROLE_KEY` in browser code.
- Use licensed pharmacy partners for prescription fulfilment.
