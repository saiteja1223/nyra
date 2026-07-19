/*
# Create contact_messages table (single-tenant, no auth)

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key)
  - `name` (text, not null) — the submitter's full name
  - `email` (text, not null) — the submitter's email address
  - `phone` (text, nullable) — optional phone number
  - `message` (text, not null) — the inquiry body
  - `status` (text, default 'new') — lightweight inbox state: new / read / replied
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `contact_messages`.
- This is a public marketing-site contact form with no sign-in screen, so the
  app talks to Supabase as the `anon` role. Allow `anon` + `authenticated` to
  INSERT (so the form works) and to SELECT/UPDATE/DELETE (so a future admin
  view could manage messages). The data is intentionally shared/public per
  the single-tenant no-auth pattern.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_contact_messages" ON contact_messages;
CREATE POLICY "anon_select_contact_messages" ON contact_messages
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages" ON contact_messages
  FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_contact_messages" ON contact_messages;
CREATE POLICY "anon_update_contact_messages" ON contact_messages
  FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_contact_messages" ON contact_messages;
CREATE POLICY "anon_delete_contact_messages" ON contact_messages
  FOR DELETE TO anon, authenticated USING (true);
