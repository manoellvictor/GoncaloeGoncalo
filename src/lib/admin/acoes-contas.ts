"use server";

import { revalidatePath } from "next/cache";
import { exigirEscritorio } from "@/lib/supabase/sessao";

/**
 * Remove uma conta de login do painel (alguém que saiu do escritório). A
 * função do banco confere de novo se quem pede é do escritório e impede
 * remover a própria conta. Os artigos não são afetados.
 */
export async function removerConta(id: string): Promise<{ ok: boolean; erro?: string }> {
  const { supabase, user } = await exigirEscritorio();
  if (id === user.id) return { ok: false, erro: "Você não pode remover a própria conta." };

  const { error } = await supabase.rpc("remover_conta_painel", { conta: id });
  if (error) return { ok: false, erro: "Não foi possível remover a conta. Tente de novo." };

  revalidatePath("/admin/contas");
  return { ok: true };
}
