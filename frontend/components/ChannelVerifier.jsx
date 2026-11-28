import { useState } from "react";

const ESTILOS_STATUS = {
  VERIFIED: {
    box: "bg-emerald-50/80 border-emerald-200 text-emerald-950",
    badge: "bg-emerald-100 text-emerald-800 ring-emerald-600/20",
    meta: "text-emerald-800/80",
  },
  REVOKED: {
    box: "bg-rose-50/80 border-rose-200 text-rose-950",
    badge: "bg-rose-100 text-rose-800 ring-rose-600/20",
    meta: "text-rose-800/80",
  },
  NOT_FOUND: {
    box: "bg-amber-50/80 border-amber-200 text-amber-950",
    badge: "bg-amber-100 text-amber-800 ring-amber-600/20",
    meta: "text-amber-800/80",
  },
  UNVERIFIABLE: {
    box: "bg-zinc-100 border-zinc-200 text-zinc-900",
    badge: "bg-zinc-200/80 text-zinc-700 ring-zinc-500/20",
    meta: "text-zinc-600",
  },
};

export function ChannelVerifier() {
  const [input, setInput] = useState("");
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const verify = await fetch("http://localhost:3000/api/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          input,
        }),
      });

      const data = await verify.json();
      setResultado(data);
    } catch (err) {
      console.log(err);
      setResultado({
        status: "UNVERIFIABLE",
        message: "Não foi possível conectar ao serviço de verificação.",
      });
    } finally {
      setLoading(false);
    }
  }

  const estiloAtual =
    ESTILOS_STATUS[resultado?.status] || ESTILOS_STATUS.UNVERIFIABLE;

  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-8">
      <div className="mb-6">
        <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
          Verificador de Canais Oficiais
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-zinc-500">
          Cole um link, endereço de carteira ou código de mensagem para conferir
          se é oficial.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ex: https://portal.fintech-teste.example"
          required
          className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-4 focus:ring-zinc-900/5"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 focus:outline-none focus:ring-4 focus:ring-zinc-900/15 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Verificando..." : "Verificar"}
        </button>
      </form>

      {resultado && (
        <div
          className={`mt-6 rounded-xl border p-4 transition-all ${estiloAtual.box}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold tracking-wide ring-1 ring-inset ${estiloAtual.badge}`}
            >
              {resultado.status}
            </span>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed">{resultado.message}</p>

          {resultado.version && (
            <p className={`mt-3 border-t border-black/5 pt-2.5 text-xs ${estiloAtual.meta}`}>
              Registro Oficial v{resultado.version} • Válido até:{" "}
              {resultado.expiresAt}
            </p>
          )}
        </div>
      )}
    </div>
  );
}