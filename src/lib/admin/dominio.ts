/**
 * Domínio aceito no cadastro do painel /admin. A regra de verdade está no
 * banco (public.email_institucional e o gatilho barrar_email_externo, ver a
 * migração cadastro_email_institucional); aqui é só para avisar antes, com
 * uma mensagem clara. Se o domínio mudar, mude nos dois lugares.
 */
export const DOMINIO_INSTITUCIONAL = "goncaloegoncalo.com";

export function eEmailInstitucional(email: string): boolean {
  return email.trim().toLowerCase().endsWith(`@${DOMINIO_INSTITUCIONAL}`);
}
