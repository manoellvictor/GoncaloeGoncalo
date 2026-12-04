# Supabase

Projeto: `ungjggbqrtxedbknuadd` (região sa-east-1).

## `migrations/`

Cópia das migrações aplicadas no banco, na ordem em que rodaram (o prefixo é a
versão registrada em `supabase_migrations.schema_migrations`). Toda mudança de
estrutura — tabela, coluna, regra de acesso, bucket — entra aqui com o mesmo
nome e conteúdo da migração aplicada no Supabase.

As migrações `seed_*` de setembro trazem o conteúdo de exemplo usado na
montagem do site; boa parte dele já foi substituída pelo conteúdo real.

## `seed.sql`

Seis artigos de exemplo na tabela `artigos`, **só para ambiente local**: o
Supabase CLI roda este arquivo em `supabase start` / `supabase db reset`. Ele
nunca é aplicado no projeto de produção.

## Contas do escritório

O painel `/admin` aceita as contas marcadas com `app_metadata.escritorio = true`
(função `public.e_escritorio()`). Desde a migração `cadastro_email_institucional`:

- **Só e-mails `@goncaloegoncalo.com`** podem ser cadastrados — o gatilho
  `barrar_email_externo` recusa qualquer outro domínio, inclusive pelo painel do
  Supabase. Para mudar o domínio, altere `public.email_institucional()` e
  `src/lib/admin/dominio.ts`.
- A pessoa se cadastra em `/admin/criar-conta` e recebe um link de confirmação.
  Ao clicar, o gatilho `liberar_conta_institucional` marca a conta como do
  escritório. Sem confirmar, não entra.
- Em `/admin/contas` o escritório vê as contas e remove quem saiu
  (`listar_contas_painel` e `remover_conta_painel`).

Requisitos no painel do Supabase (Authentication):

- **Allow new users to sign up** ligado (senão o cadastro responde "fechado").
- **Confirm email** ligado — sem ele, ninguém recebe acesso automaticamente.
- **SMTP próprio** configurado: o envio padrão do Supabase só entrega para os
  membros da organização e tem limite baixo por hora.
- `https://goncaloegoncalo.com.br/admin/auth/callback` na lista de Redirect URLs.

Para marcar uma conta à mão (ex.: e-mail fora do domínio já existente):

```sql
update auth.users
set raw_app_meta_data = raw_app_meta_data || '{"escritorio": true}'
where email = 'EMAIL-DA-CONTA';
```

## `snapshots/`

Fotografia do conteúdo publicado que o site lê do banco, para histórico no Git:

- `team_members.json` — página Nosso Time (cards, perfis e fotos).
- `practice_areas.json` — textos das áreas de atuação.
- `articles.json` — publicações do Conteúdo Jurídico (área, capa, destaque).

Gerados pela API pública (só registros publicados), sem `created_at` e
`updated_at`. **A fonte de verdade é o banco:** editar estes arquivos não muda o
site. Depois de alterar o conteúdo no Supabase, gere-os de novo e faça commit.

O formulário de contato (`contact_submissions`) não é exportado: contém dados
pessoais e não deve ir para o repositório.
