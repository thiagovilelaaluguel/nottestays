/*
 * api/pre.js — ponte da RESERVA DIRETA PELO SITE com o recebedor Google (26/11/2026, fase 1; ordem dele "A e A, comece").
 * O site manda aqui os passos da pré-reserva (pedir, confirmar o código, aceitar o contrato); esta função acrescenta o IP
 * de quem pediu e aceitou (o Google não vê o IP; a cláusula 14.2 pede o registro) e repassa ao recebedor.
 * Só passa os três passos públicos: os da chave (pago, cancelar, lançada, config) nunca passam por aqui.
 *   POST /api/pre  {pre:'pedir'|'confirmar'|'aceitar', ...}  -> resposta do recebedor
 */
const RECEBEDOR = 'https://script.google.com/macros/s/AKfycbwyM7rSBp7wrwce7NJymwL8S4BFSQBP7mJUC7qrIJ0sqGyXMmckYXpfdU0skimfp-P2/exec';
const PUBLICOS = new Set(['pedir', 'confirmar', 'aceitar']);

function ipDe(req) {
  const x = String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return /^[0-9a-fA-F:.]{3,45}$/.test(x) ? x : '';
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  let d = req.body;
  if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { d = null; } }
  if (!d || typeof d !== 'object' || !PUBLICOS.has(d.pre) || JSON.stringify(d).length > 40000) return res.status(400).json({ ok: false, motivo: 'formato' });
  delete d.chave;
  d.ip = ipDe(req);
  try {
    const r = await fetch(RECEBEDOR, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d),
      redirect: 'follow', signal: AbortSignal.timeout(25000) });
    const j = await r.json();
    return res.status(200).json(j);
  } catch (e) { return res.status(503).json({ ok: false, motivo: 'fora' }); }
};
