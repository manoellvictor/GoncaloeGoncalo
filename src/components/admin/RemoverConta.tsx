"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { removerConta } from "@/lib/admin/acoes-contas";
import { botaoPerigo } from "./estilos";

/** Botão "Remover acesso" da lista de contas, com confirmação. */
export function RemoverConta({ id, email }: { id: string; email: string }) {
  const router = useRouter();
  const [pendente, iniciar] = useTransition();
  const [erro, setErro] = useState<string | null>(null);

  function remover() {
    if (
      !window.confirm(
        `Remover a conta ${email}? A pessoa não vai mais entrar no painel. Os artigos continuam no site.`,
      )
    ) {
      return;
    }
    setErro(null);
    iniciar(async () => {
      try {
        const resultado = await removerConta(id);
        if (resultado.ok) router.refresh();
        else setErro(resultado.erro ?? "Algo deu errado.");
      } catch {
        setErro("Não foi possível concluir. Verifique sua conexão.");
      }
    });
  }

  return (
    <div className="flex flex-col gap-1 sm:items-end">
      <button type="button" disabled={pendente} onClick={remover} className={botaoPerigo}>
        {pendente ? "Aguarde…" : "Remover acesso"}
      </button>
      <p aria-live="polite" className="text-small font-semibold text-red-800">
        {erro}
      </p>
    </div>
  );
}
