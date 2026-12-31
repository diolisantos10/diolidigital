// O portal só mostra mensagem com `clientId`. Uma escrita nova que esqueça o
// campo grava sem erro e o cliente nunca a vê — este teste é o que avisa.

import { describe, it, expect } from "vitest";
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

const arquivos = execSync("git ls-files -co --exclude-standard app lib", { encoding: "utf8" })
  .split("\n")
  .filter((f) => /\.tsx?$/.test(f) && !f.startsWith("lib/generated/"));

/** O argumento da chamada, por contagem de parênteses. */
function argumentos(fonte: string, chamada: RegExp): string[] {
  return [...fonte.matchAll(chamada)].map((m) => {
    let fundo = 1;
    let i = m.index + m[0].length;
    const inicio = i;
    while (fundo > 0 && i < fonte.length) {
      if (fonte[i] === "(") fundo++;
      if (fonte[i] === ")") fundo--;
      i++;
    }
    return fonte.slice(inicio, i);
  });
}

function achar(chamada: RegExp) {
  return arquivos.flatMap((arquivo) =>
    argumentos(readFileSync(arquivo, "utf8"), chamada).map((arg) => ({ arquivo, arg })),
  );
}

describe("dono da mensagem", () => {
  it("toda escrita em PortalMessage informa o clientId", () => {
    const escritas = achar(/portalMessage\s*\.create\(/g);
    expect(escritas.length).toBeGreaterThan(15);
    expect(escritas.filter((e) => !/\bclientId\b/.test(e.arg)).map((e) => e.arquivo)).toEqual([]);
  });

  it("só `vincularSolicitacaoAoCliente` dá cliente a uma solicitação que já existe", () => {
    const trocas = achar(/clientRequestDb\s*\.update(?:Many)?\(/g).filter((e) => {
      const data = e.arg.slice(e.arg.indexOf("data:"));
      return /\bclientId\b(?!: null)/.test(data);
    });
    expect(trocas.map((e) => e.arquivo)).toEqual(["lib/agency/persistence/dono-da-solicitacao.ts"]);
  });
});
