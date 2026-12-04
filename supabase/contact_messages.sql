-- Contact form submissions.
-- Run this once in the Supabase dashboard: SQL Editor > New query > paste > Run.

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 3 and 254),
  message text not null check (char_length(message) between 10 and 2000)
);

-- Row Level Security on, with a single insert-only rule for the public key.
-- There is deliberately NO select policy: the API key the site uses can add
-- messages but can never read them back. Read them in the dashboard under
-- Table Editor > contact_messages.
alter table public.contact_messages enable row level security;

grant insert on public.contact_messages to anon;

drop policy if exists "Visitors can send a message" on public.contact_messages;
create policy "Visitors can send a message"
  on public.contact_messages
  for insert
  to anon
  with check (true);
