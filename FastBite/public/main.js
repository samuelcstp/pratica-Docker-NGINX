function selecionar(prato) {
  document.getElementById('pedido').scrollIntoView({ behavior: 'smooth' });
  const sel = document.getElementById('prato');
  for (const opt of sel.options) {
    if (opt.text.startsWith(prato)) { sel.value = opt.value; break; }
  }
}

async function enviar(e) {
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const endereco = document.getElementById('endereco').value.trim();
  const prato = document.getElementById('prato').value;
  if (!nome || !endereco || !prato) return alert('Preencha todos os campos!');

  const res = await fetch('/api/pedido', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, endereco, prato }),
  });
  const data = await res.json();
  const fb = document.getElementById('feedback');
  fb.style.display = 'block';
  fb.textContent = `🎉 ${data.mensagem} — Pedido #${data.id}`;

  carregarPedidos();
}

async function carregarPedidos() {
  const res = await fetch('/api/pedidos');
  const pedidos = await res.json();
  const tbody = document.getElementById('pedidos-body');

  if (pedidos.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="vazio">Nenhum pedido ainda.</td></tr>';
    return;
  }

  tbody.innerHTML = pedidos.slice().reverse().map(p => `
    <tr>
      <td>#${p.id}</td>
      <td>${p.nome}</td>
      <td>${p.prato}</td>
      <td>${p.endereco}</td>
      <td>${new Date(p.criadoEm).toLocaleString('pt-BR')}</td>
    </tr>
  `).join('');
}

carregarPedidos();
