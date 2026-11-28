
import fs from "fs";
import { Wallet, verifyMessage } from "ethers";

const CAMINHO_REGISTRO = "./src/data/registry.json";

const estaNaLista = (lista, termo) =>
    Array.isArray(lista) &&
    lista.some(
        (el) =>
            typeof el === "string" &&
            el.toLowerCase() === String(termo).trim().toLowerCase()
    );

// Assina o registro oficial
export async function assinarRegistro() {
    const registro = JSON.parse(
        fs.readFileSync(CAMINHO_REGISTRO, "utf-8")
    );

    const wallet = new Wallet(process.env.OFFICIAL_PRIVATE_KEY);

    const assinatura = await wallet.signMessage(
        JSON.stringify(registro.payload)
    );

    registro.signature = assinatura;

    fs.writeFileSync(
        CAMINHO_REGISTRO,
        JSON.stringify(registro, null, 2)
    );

    console.log("Registro assinado com sucesso!");
}

// Verifica autenticidade de um item
export async function verificarItem(inputUsuario) {
    try {
        const registro = JSON.parse(
            fs.readFileSync(CAMINHO_REGISTRO, "utf-8")
        );

        const { payload, signature } = registro;
        const address = process.env.OFFICIAL_ADDRESS;

        // Verifica estrutura
        if (
            !payload ||
            !signature ||
            !address ||
            !Array.isArray(payload.officialItems) ||
            !Array.isArray(payload.revokedItems)
        ) {
            return {
                status: "UNVERIFIABLE",
                message: "Registro incompleto ou configuração inválida."
            };
        }

        // Verifica assinatura
        const signer = verifyMessage(
            JSON.stringify(payload),
            signature
        );

        if (signer.toLowerCase() !== address.toLowerCase()) {
            return {
                status: "UNVERIFIABLE",
                message: "A assinatura oficial não é válida."
            };
        }

        // Verifica expiração
        const expiration = Date.parse(payload.expiresAt);

        if (
            !Number.isFinite(expiration) ||
            Date.now() > expiration
        ) {
            return {
                status: "UNVERIFIABLE",
                message: "O registro está vencido ou possui data inválida."
            };
        }

        // Normaliza entrada
        const item = String(inputUsuario ?? "").trim();

        if (!item) {
            return {
                status: "INVALID_INPUT",
                message: "Informe um item para verificar."
            };
        }

        if (estaNaLista(payload.revokedItems, item)) {
            return {
                status: "REVOKED",
                message: "Este item foi revogado e não é mais oficial.",
                version: payload.version,
                expiresAt: payload.expiresAt
            };
        }

        if (estaNaLista(payload.officialItems, item)) {
            return {
                status: "VERIFIED",
                message: "Item oficial e assinatura validada.",
                version: payload.version,
                expiresAt: payload.expiresAt
            };
        }
        
        return {
            status: "NOT_FOUND",
            message: "Este item não consta no registro oficial.",
            version: payload.version,
            expiresAt: payload.expiresAt
        };

    } catch (err) {
        console.error("Erro na verificação:", err);

        return {
            status: "UNVERIFIABLE",
            message: "Não foi possível confirmar a autenticidade."
        };
    }
}
