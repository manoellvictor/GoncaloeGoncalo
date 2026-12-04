import { RemoverConta } from "@/components/admin/RemoverConta";
import { cartao } from "@/components/admin/estilos";
import { formatarDataHora } from "@/lib/admin/artigo-dados";
import { DOMINIO_INSTITUCIONAL } from "@/lib/admin/dominio";
import { exigirEscritorio } from "@/lib/supabase/sessao";

export const metadata = { title: "Contas" };

/** Contas de login do painel: quem tem acesso e quem ainda não confirmou. */
export default async function ContasPage() {
  const { supabase, user } = await exigirEscritorio();
  const { data: contas, error } = await supabase.rpc("listar_contas_painel");

  return (
    <>
      <h1 className="text-[2rem] leading-tight">Contas</h1>
      <p className="mt-3 max-w-2xl text-body text-neutral-700">
        Qualquer pessoa com e-mail @{DOMINIO_INSTITUCIONAL} pode criar uma conta e, depois de
        confirmar o e-mail, publicar no Conteúdo Jurídico. Quando alguém sair do escritório, remova
        a conta aqui.
      </p>

      {error ? (
        <p role="alert" className="mt-6 rounded-md bg-red-50 px-4 py-3 text-small font-semibold text-red-800">
          Não foi possível carregar as contas. Recarregue a página.
        </p>
      ) : (
        <ul className="mt-8 space-y-3">
          {(contas ?? []).map((conta) => {
            const situacao = conta.tem_acesso
              ? { texto: "Com acesso", cor: "bg-emerald-50 text-emerald-900 ring-emerald-300" }
              : conta.confirmado
                ? { texto: "Sem acesso", cor: "bg-neutral-100 text-neutral-700 ring-neutral-300" }
                : { texto: "Aguardando confirmação", cor: "bg-amber-50 text-amber-900 ring-amber-300" };
            const voce = conta.id === user.id;

            return (
              <li
                key={conta.id}
                className={`${cartao} flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between`}
              >
                <div>
                  <p className="break-all font-semibold text-primary-900">
                    {conta.email}
                    {voce ? <span className="font-normal text-neutral-600"> (você)</span> : null}
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-neutral-600">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-small font-semibold ring-1 ring-inset ${situacao.cor}`}
                    >
                      {situacao.texto}
                    </span>
                    <span>Criada em {formatarDataHora(conta.criado_em)}</span>
                    <span>
                      {conta.ultimo_acesso
                        ? `Último acesso em ${formatarDataHora(conta.ultimo_acesso)}`
                        : "Nunca entrou"}
                    </span>
                  </p>
                </div>
                {voce ? null : <RemoverConta id={conta.id} email={conta.email} />}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
