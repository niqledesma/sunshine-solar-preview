-- Sunshine Solar live chat schema
-- Run this in Supabase SQL Editor. Keep Row Level Security enabled.

create table if not exists public.chat_staff (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.chat_conversations (
  id uuid primary key default gen_random_uuid(),
  customer_user_id uuid not null references auth.users(id) on delete cascade,
  customer_name text not null,
  customer_phone text not null,
  status text not null default 'open' check (status in ('open','pending','resolved')),
  assigned_to uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.chat_messages (
  id bigint generated always as identity primary key,
  conversation_id uuid not null references public.chat_conversations(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);

create index if not exists chat_conversations_customer_idx on public.chat_conversations(customer_user_id);
create index if not exists chat_conversations_updated_idx on public.chat_conversations(updated_at desc);
create index if not exists chat_messages_conversation_idx on public.chat_messages(conversation_id, created_at);

create or replace function public.chat_is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.chat_staff where user_id = auth.uid());
$$;

alter table public.chat_staff enable row level security;
alter table public.chat_conversations enable row level security;
alter table public.chat_messages enable row level security;

drop policy if exists "Staff can read staff roster" on public.chat_staff;
create policy "Staff can read staff roster" on public.chat_staff
for select to authenticated using (public.chat_is_staff());

drop policy if exists "Customer or staff can read conversations" on public.chat_conversations;
create policy "Customer or staff can read conversations" on public.chat_conversations
for select to authenticated using (customer_user_id = auth.uid() or public.chat_is_staff());

drop policy if exists "Customers can start conversations" on public.chat_conversations;
create policy "Customers can start conversations" on public.chat_conversations
for insert to authenticated with check (
  customer_user_id = auth.uid()
);

drop policy if exists "Staff can delete conversations" on public.chat_conversations;
create policy "Staff can delete conversations" on public.chat_conversations
for delete to authenticated using (public.chat_is_staff());

drop policy if exists "Staff can update conversations" on public.chat_conversations;
create policy "Staff can update conversations" on public.chat_conversations
for update to authenticated using (public.chat_is_staff()) with check (public.chat_is_staff());

drop policy if exists "Conversation members can read messages" on public.chat_messages;
create policy "Conversation members can read messages" on public.chat_messages
for select to authenticated using (
  public.chat_is_staff()
  or exists (
    select 1 from public.chat_conversations c
    where c.id = conversation_id and c.customer_user_id = auth.uid()
  )
);

drop policy if exists "Conversation members can send messages" on public.chat_messages;
create policy "Conversation members can send messages" on public.chat_messages
for insert to authenticated with check (
  sender_id = auth.uid()
  and (
    public.chat_is_staff()
    or exists (
      select 1 from public.chat_conversations c
      where c.id = conversation_id and c.customer_user_id = auth.uid()
    )
  )
);

grant select on public.chat_staff to authenticated;
grant select, insert, update, delete on public.chat_conversations to authenticated;
grant select, insert on public.chat_messages to authenticated;
grant usage, select on sequence public.chat_messages_id_seq to authenticated;

-- Enable realtime for live inbox/message updates (ignore duplicate publication membership).
do $$
begin
  alter publication supabase_realtime add table public.chat_conversations;
exception when duplicate_object then null;
end $$;
do $$
begin
  alter publication supabase_realtime add table public.chat_messages;
exception when duplicate_object then null;
end $$;
