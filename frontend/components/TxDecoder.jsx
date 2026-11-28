import { useState } from "react";
import { Interface, MaxUint256, formatUnits } from "ethers";

const ABI_SEGURANCA = [
  "function approve(address spender, uint256 amount)",
  "function transfer(address to, uint256 amount)",
  "function setApprovalForAll(address operator, bool approved)",
];

function getRiscoStyle(nivel) {
  if (nivel.includes("ALTO") || nivel.includes("ERRO")) {
    return {
      card: "bg-rose-50/80 border-rose-200 text-rose-950",
      pill: "bg-rose-100 text-rose-800 ring-rose-600/20",
    };
  }
  return {
    card: "bg-amber-50/80 border-amber-200 text-amber-950",
    pill: "bg-amber-100 text-amber-800 ring-amber-600/20",
  };
}

export function TxDecoder() {
  const [txData, setTxData] = useState("");
  const [analise, setAnalise] = useState(null);

  function analisarTransacao(e) {
    e.preventDefault();
    const iface = new Interface(ABI_SEGURANCA);

    try {
      const decoded = iface.parseTransaction({ data: txData.trim() });

      if (!decoded) {
        setAnalise({
          titulo: "Função ou Contrato Não Reconhecido",
          destinatario: "Desconhecido",
          risco: "ATENÇÃO (Contrato não mapeado)",
          resumo:
            "Não foi possível identificar esta ação. Não assine sem confirmar no canal oficial.",
        });
        return;
      }

      if (decoded.name === "approve") {
        const [spender, amount] = decoded.args;
        const isIlimitado = amount === MaxUint256;

        setAnalise({
          titulo: "Autorização de Gasto de Tokens (approve)",
          destinatario: spender,
          risco: isIlimitado ? "ALTO (Gasto Ilimitado!)" : "MODERADO",
          resumo: isIlimitado
            ? `PERIGO: Você está autorizando o endereço ${spender} a movimentar TODOS os seus tokens a qualquer momento.`
            : `Você está autorizando o endereço ${spender} a gastar até ${formatUnits(amount, 18)} tokens.`,
        });
        return;
      }

      if (decoded.name === "transfer") {
        const [to, amount] = decoded.args;
        setAnalise({
          titulo: "Transferência Direta (transfer)",
          destinatario: to,
          risco: "MODERADO",
          resumo: `Você está enviando ${formatUnits(amount, 18)} tokens diretamente para ${to}. Esta ação é irreversível.`,
        });
        return;
      }

      if (decoded.name === "setApprovalForAll") {
        const [operator, approved] = decoded.args;
        setAnalise({
          titulo: "Permissão Geral de Coleção (setApprovalForAll)",
          destinatario: operator,
          risco: approved ? "ALTO (Acesso a todos os itens)" : "MODERADO",
          resumo: approved
            ? `PERIGO: Você está autorizando ${operator} a transferir TODOS os tokens/NFTs desta coleção.`
            : `Você está revogando a permissão geral de ${operator} nesta coleção.`,
        });
      }
    } catch (err) {
      setAnalise({
        titulo: "Código de Transação Inválido",
        destinatario: "-",
        risco: "ERRO DE LEITURA",
        resumo:
          "O texto colado não é um dado hexadecimal válido de transação Ethereum.",
      });
    }
  }

  const estiloRisco = analise ? getRiscoStyle(analise.risco) : null;

  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-8">
      <div className="mb-6">
        <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
          Tradutor de Transações Web3
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-zinc-500">
          Cole os dados técnicos (hexadecimal) da transação para entender em
          português o que você vai autorizar.
        </p>
      </div>

      <form onSubmit={analisarTransacao} className="flex flex-col gap-3">
        <textarea
          rows={4}
          value={txData}
          onChange={(e) => setTxData(e.target.value)}
          placeholder="Cole aqui o código 0x095ea7b3..."
          required
          className="w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50/50 p-3.5 font-mono text-xs leading-relaxed text-zinc-900 placeholder:text-zinc-400 transition focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-4 focus:ring-zinc-900/5 sm:text-sm"
        />
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 focus:outline-none focus:ring-4 focus:ring-zinc-900/15"
        >
          Traduzir Antes de Assinar
        </button>
      </form>

      {analise && (
        <div
          className={`mt-6 rounded-xl border p-4 transition-all ${estiloRisco.card}`}
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-sm font-semibold leading-snug">
              {analise.titulo}
            </h3>
            <span
              className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${estiloRisco.pill}`}
            >
              {analise.risco}
            </span>
          </div>

          <div className="mt-3 space-y-2 text-sm">
            <div className="rounded-lg bg-white/60 px-3 py-2">
              <span className="block text-[11px] font-medium uppercase tracking-wider opacity-70">
                Destino / Contrato
              </span>
              <span className="mt-0.5 block break-all font-mono text-xs">
                {analise.destinatario}
              </span>
            </div>

            <p className="pt-1 leading-relaxed">{analise.resumo}</p>
          </div>
        </div>
      )}
    </div>
  );
}