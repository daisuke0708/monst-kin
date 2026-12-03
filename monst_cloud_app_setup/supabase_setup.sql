-- 【提案・未実行】supabase_setup.sql（最終案）
-- Supabase SQL Editor で、まずテスト用プロジェクトで実行してください
begin;

-- 1. テーブル（新規環境向け。既存環境では何も変更しません）
create table if not exists public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now(),
  revision bigint not null default 1
);

-- 2. 既存テーブルへの列追加（既存行の revision は 1 になります。payload は変更されません）
alter table public.user_data add column if not exists revision bigint not null default 1;

-- 3. 以前の案の残骸があれば削除（無ければ何も起きません）
drop trigger if exists trg_user_data_revision on public.user_data;
drop trigger if exists trg_user_data_touch on public.user_data;
drop trigger if exists trg_user_data_before_update on public.user_data;
drop function if exists public.bump_user_data_revision();
drop function if exists public.touch_user_data_updated_at();

-- 4. 更新前トリガー：v2 -> 非v2 の上書きを拒否し、revision を +1、updated_at を更新
create or replace function public.user_data_before_update()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if (old.payload->>'version') = '2'
     and (new.payload->>'version') is distinct from '2'
     and coalesce(current_setting('app.allow_v2_downgrade', true), '') <> 'on' then
    raise exception 'user_data: v2 payload must not be overwritten by a non-v2 payload'
      using errcode = 'check_violation';
  end if;
  new.revision   := old.revision + 1;
  new.updated_at := clock_timestamp();
  return new;
end $$;

create trigger trg_user_data_before_update
before update on public.user_data
for each row execute function public.user_data_before_update();

-- 5. RLS とポリシー（既存と同じ）
alter table public.user_data enable row level security;

drop policy if exists "Users can read own data" on public.user_data;
create policy "Users can read own data"
on public.user_data for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can insert own data" on public.user_data;
create policy "Users can insert own data"
on public.user_data for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can update own data" on public.user_data;
create policy "Users can update own data"
on public.user_data for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

commit;

notify pgrst, 'reload schema';

-- ===== 適用前の確認（読み取りのみ。別実行） =====
-- select tgname, pg_get_triggerdef(oid) from pg_trigger
--   where tgrelid = 'public.user_data'::regclass and not tgisinternal;
-- select user_id, payload->>'version' as version, updated_at from public.user_data;

-- ===== 適用後の確認（読み取りのみ。別実行） =====
-- select column_name, data_type, column_default, is_nullable
--   from information_schema.columns
--   where table_schema='public' and table_name='user_data';
-- select tgname from pg_trigger
--   where tgrelid='public.user_data'::regclass and not tgisinternal;

-- ===== 意図的に v2 を v1 へ戻す場合（1つのトランザクションで。事前にpayloadを退避すること） =====
-- begin;
-- set local app.allow_v2_downgrade = 'on';
-- update public.user_data set payload = '<戻したいv1のJSON>'::jsonb where user_id = '<対象のuser_id>';
-- commit;

-- ===== 仕組み全体を外す場合 =====
-- drop trigger if exists trg_user_data_before_update on public.user_data;
-- drop function if exists public.user_data_before_update();
-- alter table public.user_data drop column if exists revision;