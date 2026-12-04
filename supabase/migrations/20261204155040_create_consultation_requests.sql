/*
# Create consultation_requests table (single-tenant, no auth)

1. New Tables
- `consultation_requests` — заявки на консультацию с лендинга "Расставание"
  - `id` (uuid, primary key, auto-generated)
  - `contact_method` (text, not null) — предпочитаемый способ связи: 'max' | 'telegram' | 'whatsapp' | 'call'
  - `name` (text, not null) — имя клиента
  - `phone` (text, not null) — номер телефона
  - `comment` (text, nullable) — свободный комментарий перед отправкой
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `consultation_requests`.
- Grant INSERT only (columns: contact_method, name, phone, comment) to `anon, authenticated` — сайт без входа только отправляет заявки.
- No SELECT/UPDATE/DELETE grants: заявки может читать только владелец проекта через панель Supabase (service_role).
- INSERT policy allows any visitor to submit; contact_method constrained to allowed values by a CHECK.
*/

CREATE TABLE IF NOT EXISTS consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_method text NOT NULL CHECK (contact_method IN ('max', 'telegram', 'whatsapp', 'call')),
  name text NOT NULL,
  phone text NOT NULL,
  comment text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE consultation_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT (contact_method, name, phone, comment) ON consultation_requests TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_consultation_requests" ON consultation_requests;
CREATE POLICY "anon_insert_consultation_requests"
ON consultation_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);