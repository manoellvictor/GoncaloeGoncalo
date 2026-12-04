-- Cadastro no painel /admin só com e-mail institucional (@goncaloegoncalo.com).
--
-- 1. Barreira: nenhuma conta nova é criada com e-mail de outro domínio — vale
--    para o site, a API do Supabase e o painel do Supabase.
-- 2. Acesso: a conta institucional só recebe app_metadata.escritorio = true
--    quando o e-mail é confirmado (o usuário clica no link). Antes disso, não
--    entra no painel — assim ninguém se cadastra com um endereço inventado.
-- 3. Gestão: quem já é do escritório lista as contas e remove o acesso de
--    quem saiu (as duas funções conferem public.e_escritorio()).

-- Domínio aceito -------------------------------------------------------------
create or replace function public.email_institucional(email text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select coalesce(lower(trim(email)) like '%@goncaloegoncalo.com', false)
$$;

comment on function public.email_institucional(text) is
  'Verdadeiro para e-mails @goncaloegoncalo.com (único domínio aceito no cadastro).';

-- 1. Barreira no cadastro ------------------------------------------------------
create or replace function public.barrar_email_externo()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if not public.email_institucional(new.email) then
    raise exception 'Cadastro permitido só com e-mail @goncaloegoncalo.com.'
      using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

drop trigger if exists barrar_email_externo on auth.users;
create trigger barrar_email_externo
  before insert on auth.users
  for each row execute function public.barrar_email_externo();

-- 2. Acesso ao confirmar o e-mail ---------------------------------------------
-- Só na passagem de "não confirmado" para "confirmado" (UPDATE). Uma conta já
-- inserida como confirmada não ganha acesso sozinha: se a confirmação por
-- e-mail for desligada no Supabase, ninguém entra sem a marca manual.
create or replace function public.liberar_conta_institucional()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.email_confirmed_at is null
     and new.email_confirmed_at is not null
     and public.email_institucional(new.email) then
    new.raw_app_meta_data :=
      coalesce(new.raw_app_meta_data, '{}'::jsonb) || '{"escritorio": true}'::jsonb;
  end if;
  return new;
end;
$$;

drop trigger if exists liberar_conta_institucional on auth.users;
create trigger liberar_conta_institucional
  before update of email_confirmed_at on auth.users
  for each row execute function public.liberar_conta_institucional();

revoke execute on function public.barrar_email_externo() from anon, authenticated, public;
revoke execute on function public.liberar_conta_institucional() from anon, authenticated, public;

-- 3. Contas do painel ----------------------------------------------------------
create or replace function public.listar_contas_painel()
returns table (
  id uuid,
  email text,
  criado_em timestamptz,
  confirmado boolean,
  ultimo_acesso timestamptz,
  tem_acesso boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.e_escritorio() then
    raise exception 'Sem acesso.' using errcode = 'insufficient_privilege';
  end if;

  return query
    select u.id,
           u.email::text,
           u.created_at,
           u.email_confirmed_at is not null,
           u.last_sign_in_at,
           coalesce((u.raw_app_meta_data ->> 'escritorio')::boolean, false)
    from auth.users u
    order by u.created_at;
end;
$$;

comment on function public.listar_contas_painel() is
  'Contas de login do painel /admin; só a conta do escritório pode chamar.';

create or replace function public.remover_conta_painel(conta uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.e_escritorio() then
    raise exception 'Sem acesso.' using errcode = 'insufficient_privilege';
  end if;
  if conta = auth.uid() then
    raise exception 'Você não pode remover a própria conta.' using errcode = 'check_violation';
  end if;

  -- Apaga a conta (sessões e identidades vão junto). Os artigos não têm dono,
  -- então nada do conteúdo é perdido.
  delete from auth.users where id = conta;
end;
$$;

comment on function public.remover_conta_painel(uuid) is
  'Remove uma conta de login do painel /admin; só a conta do escritório pode chamar.';

revoke execute on function public.listar_contas_painel() from anon, public;
revoke execute on function public.remover_conta_painel(uuid) from anon, public;
grant execute on function public.listar_contas_painel() to authenticated;
grant execute on function public.remover_conta_painel(uuid) to authenticated;
