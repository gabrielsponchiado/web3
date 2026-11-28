# Central de Segurança do Investidor (Hackathon)

Protótipo desenvolvido para o desafio **"Não caia no golpe nem deixe invadir"**, oferecendo verificação rápida de canais oficiais e decodificação de transações Web3 em português.

## Funcionalidades
- **Verificador de Canais:** Valida links, endereços de carteira e códigos contra um registro assinado criptograficamente com `ethers.js` (com controle de versão, validade e revogação).
- **Tradutor de Transações:** Decodifica dados hexadecimais (`txData`) no navegador e alerta sobre permissões de gasto ilimitado (`approve`).

## Tecnologias
- **Backend:** Node.js, Express, Ethers.js v6, Helmet, Express Rate Limit
- **Frontend:** React, Vite, Ethers.js v6

## Como rodar localmente

### 1. Backend
```bash
cd backend
npm install
# Configure OFFICIAL_PRIVATE_KEY e OFFICIAL_ADDRESS no arquivo .env
node --env-file=.env src/server.js
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

---

> **Nota:** Este repositório foi criado exclusivamente para fins de estudo e prototipagem rápida.
