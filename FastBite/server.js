const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

const publicPath = path.join(__dirname, 'public');
const pedidosPath = path.join(__dirname, 'pedidos.json');

// Garante que o arquivo existe
if (!fs.existsSync(pedidosPath)) {
  fs.writeFileSync(pedidosPath, '[]');
}

// Middlewares
app.use(express.json());
app.use(express.static(publicPath));
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ── ROTAS ──────────────────────────────────────────

// Listar pedidos
app.get('/api/pedidos', (req, res) => {
  const pedidos = JSON.parse(fs.readFileSync(pedidosPath));
  res.json(pedidos);
});

// Criar pedido
app.post('/api/pedido', (req, res) => {
  const { nome, endereco, prato } = req.body;

  if (!nome || !endereco || !prato) {
    return res.status(400).json({ success: false, mensagem: 'Campos obrigatórios faltando.' });
  }

  const pedidos = JSON.parse(fs.readFileSync(pedidosPath));

  const pedido = {
    id: Math.floor(Math.random() * 90000) + 10000,
    nome,
    endereco,
    prato,
    criadoEm: new Date().toISOString(),
  };

  pedidos.push(pedido);
  fs.writeFileSync(pedidosPath, JSON.stringify(pedidos, null, 2));

  console.log(`Novo pedido #${pedido.id}: ${nome} — ${prato} → ${endereco}`);

  res.json({ success: true, mensagem: `Pedido recebido! Chegando em ~30min`, id: pedido.id });
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

// ── START ──────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\nFastBite rodando em http://localhost:${PORT}\n`);
});
