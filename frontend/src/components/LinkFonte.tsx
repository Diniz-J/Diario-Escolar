// URL do repositorio. Fica aqui, e nao repetida nas duas cascas, porque o dia
// em que ela mudar as duas copias divergiriam e uma delas apontaria pra lugar
// nenhum.
export const URL_FONTE = "https://github.com/Diniz-J/Diario-Escolar";

/**
 * Link para o codigo-fonte.
 *
 * POR QUE ISTO E OBRIGATORIO, e nao enfeite de rodape: o projeto e licenciado
 * sob a AGPL-3.0, que e a versao "de rede" da GPL. O §13 dela diz que quem
 * interage com o sistema **por um computador remoto** — aqui, qualquer pessoa
 * que abre a tela no navegador — tem de receber a oportunidade de obter o
 * fonte. Um arquivo LICENSE no repositorio nao alcanca quem so abriu a tela,
 * entao a oferta precisa estar na interface.
 *
 * Por isso ele aparece nas DUAS cascas: a do staff (AppLayout) e a do portal
 * do responsavel (PortalLayout). As duas sao servidas pela rede, e o §13 nao
 * distingue perfil de usuario.
 *
 * Discreto de proposito: a licenca exige oferecer, nao competir com o
 * conteudo. Mesmo tamanho e peso da linha de versao que ja estava no rodape.
 */
export function LinkFonte({ className = "" }: { className?: string }) {
  return (
    <a
      href={URL_FONTE}
      target="_blank"
      rel="noreferrer"
      className={`text-[10px] uppercase tracking-[0.18em] opacity-40 transition-opacity hover:opacity-80 ${className}`}
    >
      Codigo-fonte · AGPL-3.0
    </a>
  );
}
