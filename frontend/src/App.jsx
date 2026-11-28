import { useState } from "react";
import { ChannelVerifier } from "../components/ChannelVerifier";
import { TxDecoder } from "../components/TxDecoder";

function App() {
  const [abaAtiva, setAbaAtiva] = useState("verificador");

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-12 text-zinc-900 antialiased sm:py-16">
      <div className="mx-auto max-w-2xl">

        <header className="mb-8 text-center">
          <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 shadow-2xs">
            Segurança do Investidor
          </span>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
            Central de Segurança do Investidor
          </h1>
          <p className="mt-2 text-sm text-zinc-500 sm:text-base">
            Verifique canais oficiais em 10 segundos ou traduza transações antes
            de assinar
          </p>
        </header>

        <nav
          aria-label="Ferramentas de segurança"
          className="mx-auto mb-8 flex max-w-md rounded-xl border border-zinc-200/80 bg-zinc-100/90 p-1"
        >
          <button
            type="button"
            onClick={() => setAbaAtiva("verificador")}
            className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition sm:text-sm ${
              abaAtiva === "verificador"
                ? "bg-white text-zinc-900 shadow-xs"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            1. Verificar Canal
          </button>

          <button
            type="button"
            onClick={() => setAbaAtiva("tradutor")}
            className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition sm:text-sm ${
              abaAtiva === "tradutor"
                ? "bg-white text-zinc-900 shadow-xs"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            2. Traduzir Transação
          </button>
        </nav>

        <main>
          {abaAtiva === "verificador" ? <ChannelVerifier /> : <TxDecoder />}
        </main>
      </div>
    </div>
  );
}

export default App;