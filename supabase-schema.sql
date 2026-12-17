create table if not exists public.accounts (
  id uuid primary key,
  name text not null,
  type text not null check (type in ('checking', 'savings')),
  balance numeric(12, 2) not null default 0 check (balance >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.transactions (
  id uuid primary key,
  account_id uuid not null references public.accounts(id) on delete cascade,
  related_account_id uuid references public.accounts(id) on delete set null,
  type text not null check (type in ('deposit', 'withdraw', 'transfer_out', 'transfer_in')),
  amount numeric(12, 2) not null check (amount > 0),
  fee numeric(12, 2) not null default 0,
  balance_after numeric(12, 2) not null,
  note text,
  created_at timestamptz not null default now()
);

alter table public.accounts enable row level security;
alter table public.transactions enable row level security;
create policy "public can read accounts" on public.accounts for select to anon using (true);
create policy "public can insert accounts" on public.accounts for insert to anon with check (true);
create policy "public can update accounts" on public.accounts for update to anon using (true) with check (balance >= 0);
create policy "public can read transactions" on public.transactions for select to anon using (true);
create policy "public can insert transactions" on public.transactions for insert to anon with check (true);
