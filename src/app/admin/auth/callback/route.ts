import { NextResponse } from "next/server";
import { criarClienteSessao } from "@/lib/supabase/sessao";

/**
 * Volta dos links enviados por e-mail: "esqueci minha senha" (segue para a
 * tela de nova senha) e confirmação de cadastro (origem=cadastro, segue para
 * o painel). Troca o código pela sessão.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const codigo = url.searchParams.get("code");
  const cadastro = url.searchParams.get("origem") === "cadastro";
  const proximo = url.searchParams.get("proximo") ?? "/admin";
  const destino = proximo.startsWith("/admin") && !proximo.startsWith("//") ? proximo : "/admin";

  if (codigo) {
    const supabase = await criarClienteSessao();
    const { error } = await supabase.auth.exchangeCodeForSession(codigo);
    if (!error) {
      // Recarrega a sessão para trazer a liberação feita pelo banco na
      // confirmação do e-mail (app_metadata.escritorio).
      if (cadastro) await supabase.auth.refreshSession();
      return NextResponse.redirect(new URL(destino, url.origin));
    }
  }

  // Link de cadastro aberto em outro navegador: o e-mail já foi confirmado
  // pelo Supabase, só falta entrar com a senha.
  const aviso = cadastro ? "aviso=confirmado" : "erro=link";
  return NextResponse.redirect(new URL(`/admin/login?${aviso}`, url.origin));
}
