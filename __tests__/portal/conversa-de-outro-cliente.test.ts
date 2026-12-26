// A CONVERSA NÃO MUDA DE CLIENTE JUNTO COM A SOLICITAÇÃO — contra banco real.
//
// O filtro do portal é o que protege; por isso aqui não há mock de prisma. A
// outra metade importa igual: fechar a leitura não pode esconder do cliente o
// que é dele (avisos da equipe e a conversa de quando ainda era prospect).

import { describe, it, expect, beforeAll, beforeEach, afterAll, vi } from "vitest";
import { execSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { NextRequest } from "next/server";

const banco = vi.hoisted(() => ({ pasta: "" }));
const requireSession = vi.hoisted(() => vi.fn());
vi.mock("@/lib/auth/api-guard", () => ({ requireSession }));

let prisma: typeof import("@/lib/db/client").prisma;
let GET: typeof import("@/app/api/portal/messages/route").GET;
let vincular: typeof import("@/lib/agency/persistence/dono-da-solicitacao").vincularSolicitacaoAoCliente;
let falarComOCliente: typeof import("@/lib/agency/esteira/marcos").falarComOCliente;

let ws = "";
let alfa = "";
let beta = "";
let pedido = "";

beforeAll(async () => {
  banco.pasta = mkdtempSync(join(tmpdir(), "conversa-"));
  process.env.DATABASE_URL = `file:${join(banco.pasta, "teste.db")}`;
  execSync("npx prisma db push --accept-data-loss", { env: process.env, stdio: "pipe" });
  ({ prisma } = await import("@/lib/db/client"));
  ({ GET } = await import("@/app/api/portal/messages/route"));
  ({ vincularSolicitacaoAoCliente: vincular } = await import("@/lib/agency/persistence/dono-da-solicitacao"));
  ({ falarComOCliente } = await import("@/lib/agency/esteira/marcos"));
  ws = (await prisma.agencyWorkspace.create({ data: { name: "Agência", slug: "agencia" } })).id;
  requireSession.mockResolvedValue({ session: { name: "PM", workspaceId: ws, role: "master" }, error: null });
});

afterAll(async () => {
  await prisma?.$disconnect();
  rmSync(banco.pasta, { recursive: true, force: true });
});

beforeEach(async () => {
  await prisma.portalMessage.deleteMany({});
  await prisma.portalAccess.deleteMany({});
  await prisma.clientRequestDb.deleteMany({});
  await prisma.client.deleteMany({});
  alfa = (await prisma.client.create({ data: { workspaceId: ws, name: "Alfa" } })).id;
  beta = (await prisma.client.create({ data: { workspaceId: ws, name: "Beta" } })).id;
  pedido = (
    await prisma.clientRequestDb.create({
      data: { workspaceId: ws, businessName: "Alfa", segment: "x", services: "[]", objectives: "[]", rawContext: "x" },
    })
  ).id;
});

async function ler(query: string): Promise<string[]> {
  const res = await GET(new NextRequest(`http://localhost/api/portal/messages?${query}`));
  expect(res.status).toBe(200);
  return ((await res.json()) as { messages: { body: string }[] }).messages.map((m) => m.body);
}
const abrirPortal = async (dono: { clientId?: string; clientRequestId?: string }) =>
  `token=${(await prisma.portalAccess.create({ data: dono })).token}`;
const escrever = (body: string, dono: { clientId?: string; clientRequestId?: string }) =>
  prisma.portalMessage.create({ data: { ...dono, authorRole: "team", authorName: "Equipe", body } });

describe("a solicitação troca de cliente", () => {
  it("o novo dono não lê nem marca como lida nenhuma mensagem do anterior", async () => {
    await vincular(pedido, alfa);
    const carimbada = await escrever("do alfa", { clientId: alfa, clientRequestId: pedido });
    const antiga = await escrever("antiga, sem carimbo", { clientRequestId: pedido });
    await escrever("do beta", { clientId: beta });
    await vincular(pedido, beta);

    expect(await ler(await abrirPortal({ clientId: beta }))).toEqual(["do beta"]);
    for (const m of [carimbada, antiga]) {
      expect((await prisma.portalMessage.findUniqueOrThrow({ where: { id: m.id } })).readByClient).toBe(false);
    }
  });

  it("o link antigo, emitido só pela solicitação, continua no cliente anterior", async () => {
    const linkDoAlfa = await abrirPortal({ clientRequestId: pedido });
    await vincular(pedido, alfa);
    await escrever("do alfa", { clientId: alfa });
    await vincular(pedido, beta);
    await escrever("do beta", { clientId: beta, clientRequestId: pedido });

    expect(await ler(linkDoAlfa)).toEqual(["do alfa"]);
    // Solto da solicitação: as outras telas do portal também partem dela.
    expect((await prisma.portalAccess.findFirstOrThrow()).clientRequestId).toBeNull();
  });
});

describe("o cliente continua vendo o que é dele", () => {
  it("a conversa de quando era prospect vem junto quando ele vira cliente", async () => {
    const link = await abrirPortal({ clientRequestId: pedido });
    await escrever("sua proposta", { clientRequestId: pedido });
    expect(await ler(link)).toEqual(["sua proposta"]);

    await vincular(pedido, alfa);
    expect(await ler(link)).toEqual(["sua proposta"]);
    expect(await ler(await abrirPortal({ clientId: alfa }))).toEqual(["sua proposta"]);
  });

  it("aviso automático da esteira chega com dono e aparece no portal", async () => {
    await vincular(pedido, alfa);
    await falarComOCliente({ clientRequestId: pedido }, "sua entrega está pronta", "entrega");
    expect(await ler(await abrirPortal({ clientId: alfa }))).toEqual(["sua entrega está pronta"]);
  });
});

it("a equipe ainda vê a mensagem antiga sem carimbo, mas nunca a de outro cliente", async () => {
  await vincular(pedido, alfa);
  await escrever("antiga, sem carimbo", { clientRequestId: pedido });
  await escrever("do beta", { clientId: beta, clientRequestId: pedido });
  expect(await ler(`clientId=${alfa}`)).toEqual(["antiga, sem carimbo"]);
});
