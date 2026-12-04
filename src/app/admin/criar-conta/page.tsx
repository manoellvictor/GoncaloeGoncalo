import Link from "next/link";
import { CaixaAcesso } from "@/components/admin/CaixaAcesso";
import { FormularioAcesso } from "@/components/admin/FormularioAcesso";
import { ajuda, campo, rotulo } from "@/components/admin/estilos";
import { criarConta } from "@/lib/admin/acoes-acesso";
import { DOMINIO_INSTITUCIONAL } from "@/lib/admin/dominio";

export const metadata = { title: "Criar conta" };

/** Cadastro no painel, só com e-mail institucional (ver acoes-acesso.ts). */
export default function CriarContaPage() {
  return (
    <CaixaAcesso
      titulo="Criar conta"
      descricao={`Para publicar no Conteúdo Jurídico. Use o seu e-mail institucional (@${DOMINIO_INSTITUCIONAL}): enviaremos um link para confirmar.`}
    >
      <FormularioAcesso acao={criarConta} botao="Criar conta">
        <div>
          <label htmlFor="email" className={rotulo}>
            E-mail institucional
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            placeholder={`nome@${DOMINIO_INSTITUCIONAL}`}
            pattern={`.+@${DOMINIO_INSTITUCIONAL.replace(/\./g, "\\.")}`}
            title={`Use um e-mail @${DOMINIO_INSTITUCIONAL}`}
            required
            className={campo}
          />
        </div>
        <div>
          <label htmlFor="senha" className={rotulo}>
            Senha
          </label>
          <input
            id="senha"
            name="senha"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            aria-describedby="senha-ajuda"
            className={campo}
          />
          <p id="senha-ajuda" className={ajuda}>
            Pelo menos 8 caracteres.
          </p>
        </div>
        <div>
          <label htmlFor="confirmacao" className={rotulo}>
            Repita a senha
          </label>
          <input
            id="confirmacao"
            name="confirmacao"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            className={campo}
          />
        </div>
      </FormularioAcesso>

      <p className="mt-5 text-center">
        <Link
          href="/admin/login"
          className="inline-flex min-h-11 items-center text-small font-semibold text-gold-700 underline underline-offset-2"
        >
          Já tenho conta: entrar
        </Link>
      </p>
    </CaixaAcesso>
  );
}
