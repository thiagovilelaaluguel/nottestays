/*
 * api/checkin.js — ponte do PRÉ-CHECK-IN com o recebedor Google (10/12/2026, ele: "Aprovo, faça").
 * Por quê: uma hóspede viu "alerta de vírus" ao abrir o formulário. Página nova que pede CPF e manda direto para
 * script.google.com é um sinal que antivírus ligam a golpe. Agora o formulário manda ao próprio site (nottestays.com.br)
 * e esta função repassa ao recebedor. Os dados continuam cifrados no celular do hóspede: aqui passa só o texto cifrado.
 * Só repassa o envelope do pré-check-in (campos v, i, d, r, p, n, k, iv, c, site); qualquer outra coisa é recusada,
 * e nada que use a chave do painel passa por aqui.
 *   POST /api/checkin  {v:1, i, d, r, p, n, k, iv, c, site}  -> resposta do recebedor ({ok, id})
 */
const RECEBEDOR = 'https://script.google.com/macros/s/AKfycbwyM7rSBp7wrwce7NJymwL8S4BFSQBP7mJUC7qrIJ0sqGyXMmckYXpfdU0skimfp-P2/exec';
const CAMPOS = ['v', 'i', 'd', 'r', 'p', 'n', 'k', 'iv', 'c', 'site'];

/** Puro: limpa o envelope; devolve null se não for um pré-check-in. */
function envelope(d) {
  if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return null; } }
  if (!d || typeof d !== 'object' || Array.isArray(d) || Number(d.v) !== 1 || !d.k || !d.iv || !d.c) return null;
  if (JSON.stringify(d).length > 60000) return null;
  const out = {};
  for (const k of CAMPOS) if (d[k] !== undefined) out[k] = d[k];
  return out;
}

async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const env = envelope(req.body);
  if (!env) return res.status(400).json({ ok: false, motivo: 'formato' });
  try {
    const r = await fetch(RECEBEDOR, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(env),
      redirect: 'follow', signal: AbortSignal.timeout(25000) });
    const j = await r.json();
    return res.status(200).json(j);
  } catch (e) { return res.status(503).json({ ok: false, motivo: 'fora' }); }
}

module.exports = handler;
module.exports.envelope = envelope;
