import { verificarItem } from "../service/registryService.js"

export async function handleVerify(req, res) {
    const { input } = req.body

    if(!input || typeof input !== "string" || input.length > 500) {
        return res.status(400).json({
            error: "Entrada inválida"
        })
    }

    const resultado = await verificarItem(input)

    return res.json(resultado)
}