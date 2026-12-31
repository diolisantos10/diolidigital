// conversa.ts — a âncora da conversa cliente ↔ agência, num lugar só.
//
// ── O defeito que este arquivo fecha ─────────────────────────────────────────
// A thread era ancorada SÓ em `clientRequestId`, e o campo era obrigatório.
// Cliente criado direto pela agência (`/api/clients`) nunca tem
// `ClientRequestDb` — é o caso da Foocci. Resultado no dia do lançamento: o CEO
// abriu o portal, escreveu, e a rota devolveu 404 "No conversation thread for
// this token yet". A bolha sumia, o texto voltava para a caixa e a tela dizia
// "Não foi possível enviar. Tente novamente." — para sempre.
//
// ── A regra nova, em uma frase ───────────────────────────────────────────────
// A conversa pertence ao CLIENTE, não à solicitação.
//
// Por isso TODA escrita carimba `clientId` quando a solicitação já tem dono, e
// a leitura do portal serve só o que tem o carimbo DESTE cliente. A solicitação
// não prova posse: ela pode trocar de dono, a mensagem não. As mensagens de
// quem ainda era prospect ganham o carimbo na hora em que a solicitação ganha
// cliente — ver `lib/agency/persistence/dono-da-solicitacao.ts`.
//
// Mensagem sem carimbo não aparece no portal de ninguém: na dúvida sobre de
// quem é, mostrar menos. A equipe continua vendo (`filtroDaEquipe`).
//
// ── A trava de isolamento ────────────────────────────────────────────────────
// Nenhuma chave deste filtro vem do cliente. `clientId` deriva do token (regra
// da casa, 03/08/2026: derivação, nunca comparação) ou da sessão + posse de
// workspace. `{ clientId: null }` NUNCA entra SOZINHO no filtro — casaria com
// toda mensagem órfã do banco. Só entra junto da solicitação, para restringir.

import { prisma } from "@/lib/db/client";
import { PREFIXO_DE_SESSAO } from "@/lib/agency/comercial/registro-da-conversa";
import { validatePortalAccess } from "@/lib/agency/persistence/portal-access-service";

/** O filtro Prisma de uma conversa. Objeto simples de propósito: os testes
 *  mockam o prisma e comparam a forma. */
export type FiltroDaConversa =
  | { clientId: string }
  | { clientRequestId: { in: string[] }; clientId: null };

/** O que a EQUIPE lê: o mesmo, mais o que está preso à solicitação sem carimbo
 *  de cliente (linhas antigas) e o diário da conversa com o SDR. */
type SemCarimboDeCliente = {
  clientRequestId: { in: string[] };
  OR: [{ clientId: null }, { clientId: { startsWith: string } }];
};
export type FiltroDaEquipe =
  | { clientId: string }
  | SemCarimboDeCliente
  | { OR: [{ clientId: string }, SemCarimboDeCliente] };

export interface Conversa {
  /** O dono. Nulo só quando a conversa é de um PROSPECT (solicitação de
   *  briefing que ainda não virou cliente). */
  clientId: string | null;
  /** Todas as solicitações daquele cliente — o histórico que já existe. */
  clientRequestIds: string[];
  /** Onde uma mensagem NOVA deste lado é gravada. */
  ancora: { clientId: string | null; clientRequestId: string | null };
  /** O filtro de leitura do CLIENTE. Nulo = não existe conversa nenhuma para ancorar. */
  filtro: FiltroDaConversa | null;
}

const VAZIA: Conversa = {
  clientId: null,
  clientRequestIds: [],
  ancora: { clientId: null, clientRequestId: null },
  filtro: null,
};

/**
 * O filtro do lado da EQUIPE. Nunca use para algo que chegue ao cliente: a linha
 * sem carimbo pode ser de um dono anterior da solicitação. O que NÃO entra nem
 * aqui é mensagem carimbada com outro cliente.
 */
export function filtroDaEquipe(clientId: string | null, requestIds: string[]): FiltroDaEquipe | null {
  const semCarimbo: SemCarimboDeCliente | null =
    requestIds.length > 0
      ? {
          clientRequestId: { in: requestIds },
          OR: [{ clientId: null }, { clientId: { startsWith: PREFIXO_DE_SESSAO } }],
        }
      : null;
  if (clientId && semCarimbo) return { OR: [{ clientId }, semCarimbo] };
  return clientId ? { clientId } : semCarimbo;
}

/** Monta a conversa de um cliente já identificado (dono derivado, nunca vindo
 *  de query/corpo em caminho público). */
export async function conversaDoCliente(
  clientId: string,
  solicitacaoPreferida?: string | null,
): Promise<Conversa> {
  const solicitacoes = await prisma.clientRequestDb.findMany({
    where: { clientId },
    orderBy: { createdAt: "desc" },
    select: { id: true },
  });
  const ids = solicitacoes.map((s) => s.id);
  // A solicitação preferida (a que o token aponta) só vale se for DESTE cliente
  // — senão a âncora escreveria na conversa de outro.
  const ancoraRequest =
    solicitacaoPreferida && ids.includes(solicitacaoPreferida)
      ? solicitacaoPreferida
      : ids[0] ?? null;
  return {
    clientId,
    clientRequestIds: ids,
    ancora: { clientId, clientRequestId: ancoraRequest },
    filtro: { clientId },
  };
}

/** Monta a conversa a partir de uma solicitação. Se ela já tem cliente, a
 *  conversa é a DO CLIENTE — a solicitação é só o ponto de entrada. */
export async function conversaDaSolicitacao(clientRequestId: string): Promise<Conversa> {
  const solicitacao = await prisma.clientRequestDb.findUnique({
    where: { id: clientRequestId },
    select: { id: true, clientId: true },
  });
  if (!solicitacao) return VAZIA;
  if (solicitacao.clientId) return conversaDoCliente(solicitacao.clientId, clientRequestId);
  // Prospect puro: ainda não é cliente. A conversa vive presa à solicitação, e
  // só o que não tem dono nenhum — linha carimbada é de um cliente de verdade.
  return {
    clientId: null,
    clientRequestIds: [clientRequestId],
    ancora: { clientId: null, clientRequestId },
    filtro: { clientRequestId: { in: [clientRequestId] }, clientId: null },
  };
}

export type ResultadoDoToken =
  | { ok: true; conversa: Conversa }
  | { ok: false; status: number; reason?: string };

/** Resolve a conversa a partir do token do portal — o ÚNICO caminho público. */
export async function conversaDoToken(token: string): Promise<ResultadoDoToken> {
  const acesso = await validatePortalAccess(token);
  if (!acesso.valid || !acesso.record) {
    return { ok: false, status: 403, reason: acesso.reason };
  }
  const registro = acesso.record;
  if (registro.clientId) {
    return { ok: true, conversa: await conversaDoCliente(registro.clientId, registro.clientRequestId) };
  }
  if (registro.clientRequestId) {
    return { ok: true, conversa: await conversaDaSolicitacao(registro.clientRequestId) };
  }
  // Token válido sem dono nenhum — não existe onde escrever. Não é erro do
  // cliente, é acesso mal emitido; quem trata é a agência.
  return { ok: true, conversa: VAZIA };
}

// Posse: "estar logado não é ser dono". A conferência vivia COPIADA aqui e
// já tinha divergido da original (esta reprovava a solicitação órfã sem
// cliente; a de `portal-data` a aprovava quando existe um workspace só) — duas
// políticas de segurança com o mesmo nome, e nada na tela dizendo qual valia.
// Agora as duas são a mesma, em `lib/auth/posse-de-workspace.ts`; o re-export
// existe para não quebrar quem já importava daqui.
export { clienteDoWorkspace, solicitacaoDoWorkspace } from "@/lib/auth/posse-de-workspace";
