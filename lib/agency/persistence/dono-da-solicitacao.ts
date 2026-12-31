// dono-da-solicitacao.ts — de quem é a solicitação, e o que acontece quando ela
// ganha ou troca de cliente.
//
// O portal só mostra mensagem carimbada com o `clientId` do cliente (ver
// `app/api/messages/conversa.ts`). Isso exige duas coisas de quem escreve:
// carimbar toda mensagem nova e, quando um prospect vira cliente, levar junto a
// conversa que ele já tinha. As duas moram aqui.

import { prisma } from "@/lib/db/client";
import type { Prisma } from "@/lib/generated/prisma/client";

/** O cliente da solicitação, para carimbar a mensagem. Nulo = ainda prospect. */
export async function donoDaSolicitacao(clientRequestId: string): Promise<string | null> {
  const solicitacao = await prisma.clientRequestDb.findUnique({
    where: { id: clientRequestId },
    select: { clientId: true },
  });
  return solicitacao?.clientId ?? null;
}

/**
 * Liga a solicitação a um cliente. É a ÚNICA forma de gravar
 * `ClientRequestDb.clientId` numa solicitação que já existe.
 *
 * · Prospect virando cliente: as mensagens sem dono passam a ser dele.
 * · Troca de cliente: as mensagens ficam com quem estavam, e os links de portal
 *   do cliente ANTERIOR se soltam da solicitação e ficam presos a ele — senão o
 *   link antigo abriria o que passou a ser do novo.
 */
export async function vincularSolicitacaoAoCliente(
  clientRequestId: string,
  clientId: string,
  dados: Omit<Prisma.ClientRequestDbUncheckedUpdateInput, "clientId"> = {},
) {
  const anterior = await donoDaSolicitacao(clientRequestId);

  const [solicitacao] = await prisma.$transaction([
    prisma.clientRequestDb.update({ where: { id: clientRequestId }, data: { ...dados, clientId } }),
    ...(anterior === null
      ? [prisma.portalMessage.updateMany({ where: { clientRequestId, clientId: null }, data: { clientId } })]
      : []),
    ...(anterior !== null && anterior !== clientId
      ? [
          prisma.portalAccess.updateMany({
            where: { clientRequestId, OR: [{ clientId: null }, { clientId: anterior }] },
            data: { clientId: anterior, clientRequestId: null },
          }),
        ]
      : []),
  ]);
  return solicitacao;
}
