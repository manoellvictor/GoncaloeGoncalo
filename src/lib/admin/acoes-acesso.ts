"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { DOMINIO_INSTITUCIONAL, eEmailInstitucional } from "@/lib/admin/dominio";
import { siteConfig } from "@/lib/site-config";
import { criarClienteSessao, eContaDoEscritorio, exigirEscritorio } from "@/lib/supabase/sessao";

/**
 * Criar conta, entrar, sair e trocar a senha das contas do escritório.
 * Mensagens em português simples; nenhuma revela se um e-mail existe ou não.
 */

export type EstadoFormulario = { erro?: string; ok?: string };

/** Só volta para páginas do próprio painel (evita redirecionar para fora). */
function destinoSeguro(valor: FormDataEntryValue | null): string {
  const destino = typeof valor === "string" ? valor : "";
  return destino.startsWith("/admin") && !destino.startsWith("//") ? destino : "/admin";
}

export async function entrar(
  _anterior: EstadoFormulario,
  formulario: FormData,
): Promise<EstadoFormulario> {
  const email = String(formulario.get("email") ?? "").trim();
  const senha = String(formulario.get("senha") ?? "");
  if (!email || !senha) return { erro: "Informe o e-mail e a senha." };

  const supabase = await criarClienteSessao();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password: senha });

  if (error) {
    return {
      erro:
        error.code === "invalid_credentials"
          ? "E-mail ou senha incorretos."
          : error.code === "email_not_confirmed"
            ? "Confirme seu e-mail antes de entrar: clique no link que enviamos para a sua caixa institucional."
            : "Não foi possível entrar. Verifique sua conexão e tente de novo.",
    };
  }
  if (!eContaDoEscritorio(data.user)) {
    await supabase.auth.signOut();
    return { erro: "Esta conta não tem acesso ao painel." };
  }

  redirect(destinoSeguro(formulario.get("proximo")));
}

/**
 * Cadastro com e-mail institucional. A conta nasce sem acesso: o banco só a
 * libera quando a pessoa clica no link de confirmação enviado para o e-mail
 * (gatilho liberar_conta_institucional). Outros domínios são recusados aqui e,
 * de novo, pelo banco.
 */
export async function criarConta(
  _anterior: EstadoFormulario,
  formulario: FormData,
): Promise<EstadoFormulario> {
  const email = String(formulario.get("email") ?? "").trim().toLowerCase();
  const senha = String(formulario.get("senha") ?? "");
  const confirmacao = String(formulario.get("confirmacao") ?? "");

  if (!email || !senha) return { erro: "Informe o e-mail e a senha." };
  if (!eEmailInstitucional(email)) {
    return { erro: `Use o seu e-mail institucional (@${DOMINIO_INSTITUCIONAL}).` };
  }
  if (senha.length < 8) return { erro: "A senha precisa ter pelo menos 8 caracteres." };
  if (senha !== confirmacao) return { erro: "As duas senhas não são iguais." };

  const origem = (await headers()).get("origin") ?? siteConfig.url;
  const supabase = await criarClienteSessao();
  const { error } = await supabase.auth.signUp({
    email,
    password: senha,
    options: { emailRedirectTo: `${origem}/admin/auth/callback?origem=cadastro` },
  });

  if (error) {
    if (error.code === "signup_disabled") {
      return { erro: "O cadastro de novas contas está fechado no momento. Fale com o responsável pelo site." };
    }
    if (error.code === "weak_password") {
      return { erro: "Escolha uma senha mais forte, com letras e números." };
    }
    if (error.code === "over_email_send_rate_limit" || error.status === 429) {
      return { erro: "Muitos cadastros em pouco tempo. Tente de novo em alguns minutos." };
    }
    return { erro: "Não foi possível criar a conta agora. Tente de novo em alguns minutos." };
  }

  // Sem sessão: o acesso só vem depois da confirmação do e-mail. A mesma
  // resposta vale para e-mail já cadastrado (o Supabase não revela isso).
  // Sem signOut aqui: ele apagaria o cookie que o link de confirmação usa.
  return {
    ok: `Enviamos um link de confirmação para ${email}. Clique nele para ativar a conta e depois entre com a sua senha. Confira também a caixa de spam.`,
  };
}

export async function sair() {
  const supabase = await criarClienteSessao();
  await supabase.auth.signOut();
  redirect("/admin/login?aviso=saiu");
}

export async function enviarLinkDeSenha(
  _anterior: EstadoFormulario,
  formulario: FormData,
): Promise<EstadoFormulario> {
  const email = String(formulario.get("email") ?? "").trim();
  if (!email) return { erro: "Informe o e-mail da conta do escritório." };

  // O link volta para o mesmo endereço em que o painel está aberto (produção
  // ou preview), desde que esteja na lista de URLs permitidas do Supabase.
  const origem = (await headers()).get("origin") ?? siteConfig.url;
  const supabase = await criarClienteSessao();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origem}/admin/auth/callback?proximo=/admin/redefinir-senha`,
  });

  if (error && error.status !== 400 && error.status !== 404) {
    return { erro: "Não foi possível enviar agora. Tente de novo em alguns minutos." };
  }
  return {
    ok: "Se este for o e-mail da conta do escritório, você vai receber um link para criar uma nova senha. Confira também a caixa de spam.",
  };
}

export async function redefinirSenha(
  _anterior: EstadoFormulario,
  formulario: FormData,
): Promise<EstadoFormulario> {
  const senha = String(formulario.get("senha") ?? "");
  const confirmacao = String(formulario.get("confirmacao") ?? "");

  if (senha.length < 8) return { erro: "A senha precisa ter pelo menos 8 caracteres." };
  if (senha !== confirmacao) return { erro: "As duas senhas não são iguais." };

  const { supabase } = await exigirEscritorio();
  const { error } = await supabase.auth.updateUser({ password: senha });
  if (error) {
    return {
      erro:
        error.code === "same_password"
          ? "Escolha uma senha diferente da anterior."
          : "Não foi possível trocar a senha. Peça um novo link e tente de novo.",
    };
  }
  redirect("/admin?aviso=senha");
}
