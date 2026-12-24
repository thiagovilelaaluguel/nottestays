/* Notte Stays · pré-check-in (15/10/2026)
 * Os dados pessoais (nomes, documentos, placa, hora, observação) são cifrados AQUI, no celular do hóspede,
 * com a chave pública da Notte (RSA-OAEP 3072 + AES-GCM 256). Só o computador do painel tem a chave privada.
 * O destino (planilha Google privada) recebe só o texto cifrado + imóvel, data de chegada, número da reserva
 * e plataforma, que vão "colados" à cifra (dado adicional do AES-GCM): trocar um deles invalida a resposta.
 * Endereço: /checkin/?i=807  (opcionais: &r=<número da reserva> &d=AAAA-MM-DD &p=direto &lang=en)
 * 10/12/2026 (ele: "Aprovo, faça"; hóspede viu "alerta de vírus"): o envio vai ao PRÓPRIO site (/api/checkin, que repassa
 * ao recebedor); a página não fala mais direto com o Google, não tem redirecionamento no cabeçalho e o link do
 * painel não leva mais "p=booking" (a plataforma sai do número da reserva). Sinais que antivírus ligam a golpe da Booking.
 */
(function () {
  'use strict';

  // endereço antigo (GitHub Pages) leva para o oficial (antes ficava num script no cabeçalho da página)
  if (location.hostname.indexOf('github.io') > -1) { location.replace('https://nottestays.com.br' + location.pathname.replace('/nottestays', '') + location.search + location.hash); return; }

  // Para onde vão os dados cifrados: a função do próprio site (api/checkin.js), que repassa ao recebedor.
  var DESTINO = '/api/checkin/';   // com a barra: o site (vercel.json trailingSlash) redireciona o endereço sem ela
  var CHAVE_PUBLICA = 'MIIBojANBgkqhkiG9w0BAQEFAAOCAY8AMIIBigKCAYEAqrAdXeAvMwxTTYPi0Mb2Mk45ZkHlb40Q8VvQ7p3AsUnu2z9rqSxrA0sPK+w9GOt9sv6kc2sDIFxh35SJVdiNElNgdndzOxfmtarTrwBdzMKFlasuVL5gQKWyzLQmJwkTVaGXeYSnDgJzWMXN53KQO70WmQvKPn/Xgg4uZdqCfdniVxYrWt8HqqQfME/G3LtnxMVNMWSKIB6x8oFbR0y0hKF9GANhC0H2Z71vnIGU5X6H3S3WM2SgdpT3+1KxdEh4s3Yv1OqL9SJbGhH/sH9kTKL524wlHY/Vype9/zsiDbVuSpSoGOThCHyeFk8amDQ0LGVKnxaSmYNDDbluGN3TB2Vz2hN5HSNn08dO+f3wzE8ZeIfAFKkmTHGnn6k+dxdVlu7TtmI+L/L+vZICMJdL3xou63aH3qyB3ZBCppSwTmSzbcJP6clSf0XzXxxlMvZ0a8b/IU19smvxX7xcGcxwmesBO9yEucjwUZQZl14fTJv/ggNQlXDQhCBEDq8HNtT/AgMBAAE=';

  var IMOVEIS = {
    '1302': { nome: 'New Time · Apto 1302', lugar: 'Pajuçara, Maceió', guia: 'guia/new-time/', capa: 'capa-newtime.jpg', max: 4 },
    '1303': { nome: 'New Time · Apto 1303', lugar: 'Pajuçara, Maceió', guia: 'guia/new-time/', capa: 'capa-newtime.jpg', max: 4 },
    '1304': { nome: 'New Time · Apto 1304', lugar: 'Pajuçara, Maceió', guia: 'guia/new-time/', capa: 'capa-newtime.jpg', max: 4 },
    '607': { nome: 'Loft Residence · Studio 607', lugar: 'Cruz das Almas, Maceió', guia: 'guia/loft-residence/', capa: 'capa-loft.jpg', max: 3 },
    '807': { nome: 'Loft Residence · Studio 807', lugar: 'Cruz das Almas, Maceió', guia: 'guia/loft-residence/', capa: 'capa-loft.jpg', max: 3 },
    'iloa': { nome: 'ILOA Residence · Apto 202 E', lugar: 'Barra de São Miguel', guia: 'guia/iloa/', capa: 'capa-iloa.jpg', max: 6 }
  };

  var T = {
    pt: {
      eyebrow: 'Pré-check-in', titulo: 'Dados para a sua chegada',
      lede: 'Leva 2 minutos. Enviamos os dados à portaria antes da sua chegada, e você entra sem fila.',
      ledeImovel: 'Leva 2 minutos. Enviamos os dados à portaria do {i} antes da sua chegada.',
      b1: 'Sua reserva', imovel: 'Imóvel', escolha: 'Escolha…', chegada: 'Data de chegada', codigo: 'Número da reserva',
      opcional: '(se tiver à mão)', opcional2: '(opcional)', plataforma: 'Onde você reservou', direto: 'Direto com a Notte',
      b2: 'Hóspedes', b2ajuda: 'A portaria pede o nome completo e o CPF de todos, inclusive de quem não fez a reserva.',
      quantos: 'Quantas pessoas, ao todo? (sem contar bebê)', hospede: 'Hóspede {n}',
      bebes: 'Bebê com menos de 2 anos?', bebe: 'Bebê · menos de 2 anos', cpfOpcional: '(opcional, se o bebê já tiver)',
      bebesAjuda: 'Bebê com menos de 2 anos não paga hóspede extra e não conta no limite de pessoas do imóvel. A portaria pede só o nome.', titular: 'Hóspede 1 · titular', nome: 'Nome completo', doc: 'Documento',
      passaporte: 'Passaporte (estrangeiro)', crianca: 'Criança sem CPF', numPass: 'Número do passaporte', pais: 'País',
      menor: 'Menor de 18 anos', tel: 'Celular (WhatsApp) do titular', telClube: 'Celular (WhatsApp) para receber as novidades do Clube', eTel: 'Informe o celular com DDD.',
      b3: 'Chegada', hora: 'Hora prevista de chegada', tarde: 'Depois das 23h', naosei: 'Ainda não sei',
      carro: 'Vem de carro?', nao: 'Não', sim: 'Sim', placa: 'Placa', modelo: 'Modelo e cor', obs: 'Algo que devemos saber?',
      privT: 'Privacidade',
      seguro: 'Este formulário nunca pede pagamento, cartão, senha ou código.', privLink: 'Política de privacidade',
      priv: 'Usamos estes dados só para liberar a sua entrada no condomínio (exigência da portaria) e para a segurança da estadia. Eles saem do seu celular cifrados e só a administração da Notte consegue ler. Não vendemos nem compartilhamos com mais ninguém além da portaria do prédio. Guardamos pelo tempo que a lei exige e depois apagamos. Para corrigir ou pedir a exclusão, fale com a gente pelo WhatsApp (82) 99129-9268. Base legal: execução do contrato de hospedagem (LGPD, art. 7º, V).',
      /* 03/11/2026, ele: "se ta na caixinha, coloca isso informando na mensagem que ela abre": a caixinha é a porta do Clube
         Notte. Sem falar em "reserva direta" nem em desconto aqui: o link deste formulário sai da conversa do Airbnb e da
         Booking, que proíbem convidar para reservar fora; o convite com a regra vai depois, pelo WhatsApp (acoes-do-dia.js). */
      priv2: 'Se você marcar a opção do Clube Notte, usaremos o seu celular também para enviar novidades e condições especiais da Notte pelo WhatsApp. Para sair, é só responder SAIR. Base legal desta parte: o seu consentimento (LGPD, art. 7º, I).',
      novidades: 'Quero entrar no Clube Notte e receber descontos na próxima reserva direta, além de novidades e condições especiais pelo WhatsApp. Para receber, salve o nosso número (82) 99129-9268 nos seus contatos.',
      clubeMsg: '💙 Boas-vindas ao Clube Notte! Na sua próxima viagem a Maceió, reservando direto pelo nosso site, você tem descontos exclusivos, conforme as datas. Depois da sua estadia, mandamos pelo WhatsApp como usar. Para sair, é só responder SAIR.',
      okClube: '💙 Você entrou no Clube Notte: descontos exclusivos na reserva direta pelo site, conforme as datas. Depois da estadia, mandamos pelo WhatsApp como usar.',
      aceite: 'Li e concordo com o uso dos dados para o check-in.', enviar: 'Enviar dados', enviando: 'Enviando…',
      okT: 'Dados recebidos. Obrigado!', okP: 'Vamos repassar à portaria antes da sua chegada. O código ou as instruções de entrada chegam pela conversa da reserva.',
      guia: 'Ver o guia do hóspede', site: 'Site da Notte', okCorrigir: 'Errou algum dado? É só enviar de novo: vale o último envio.',
      eImovel: 'Escolha o imóvel.', eData: 'Informe a data de chegada.', eNome: 'Escreva o nome completo (nome e sobrenome).',
      eCpf: 'CPF inválido. Confira os números.', ePass: 'Informe o número do documento.', ePais: 'Informe o país.',
      eHora: 'Escolha a hora prevista.', ePlaca: 'Placa inválida (ex.: ABC1D23 ou ABC1234).', eAceite: 'Marque a concordância com o uso dos dados.',
      eRepetido: 'Este CPF já foi informado para outro hóspede.', eCampos: 'Confira os campos marcados em vermelho.',
      eRede: 'Não conseguimos enviar agora. Confira a internet e tente de novo. Se continuar, mande os dados pela conversa da reserva.',
      eSemDestino: 'O envio ainda não está ativo. Por favor, mande os dados pela conversa da reserva.',
      eNavegador: 'Este navegador não consegue cifrar os dados. Abra o link no Chrome ou no Safari atualizados.'
    },
    en: {
      eyebrow: 'Pre check-in', titulo: 'Your arrival details',
      lede: 'Takes 2 minutes. We send the details to the front desk before you arrive, so you get in without waiting.',
      ledeImovel: 'Takes 2 minutes. We send the details to the {i} front desk before you arrive.',
      b1: 'Your booking', imovel: 'Property', escolha: 'Choose…', chegada: 'Arrival date', codigo: 'Booking number',
      opcional: '(if you have it)', opcional2: '(optional)', plataforma: 'Where you booked', direto: 'Directly with Notte',
      b2: 'Guests', b2ajuda: 'The building requires the full name and ID of every guest, including those who did not book.',
      quantos: 'How many people in total? (not counting babies)', hospede: 'Guest {n}',
      bebes: 'Baby under 2?', bebe: 'Baby · under 2', cpfOpcional: '(optional, if the baby has one)',
      bebesAjuda: 'A baby under 2 pays no extra-guest fee and does not count towards the property\'s guest limit. The front desk only needs the name.', titular: 'Guest 1 · main guest', nome: 'Full name', doc: 'Document',
      passaporte: 'Passport (foreign guest)', crianca: 'Child without CPF', numPass: 'Passport number', pais: 'Country',
      menor: 'Under 18', tel: 'Main guest mobile (WhatsApp)', telClube: 'Mobile (WhatsApp) to receive Clube Notte news', eTel: 'Enter the mobile number with country code.',
      b3: 'Arrival', hora: 'Expected arrival time', tarde: 'After 11 p.m.', naosei: 'Not sure yet',
      carro: 'Coming by car?', nao: 'No', sim: 'Yes', placa: 'License plate', modelo: 'Model and color', obs: 'Anything we should know?',
      privT: 'Privacy',
      seguro: 'This form never asks for payment, card details, passwords or codes.', privLink: 'Privacy policy',
      priv: 'We use these details only to register your entry with the building (a front desk requirement) and for the safety of your stay. They leave your phone encrypted and only Notte management can read them. We never sell or share them with anyone other than the building front desk. We keep them only as long as the law requires and then delete them. To correct or delete your data, message us on WhatsApp +55 82 99129-9268. Legal basis: performance of the lodging contract (Brazilian LGPD, art. 7, V).',
      priv2: 'If you tick the Clube Notte option, we will also use your mobile number to send Notte news and special conditions on WhatsApp. To opt out, just reply STOP. Legal basis for this part: your consent (Brazilian LGPD, art. 7, I).',
      novidades: 'I\'d like to join Clube Notte and get discounts on my next direct booking, plus news and special conditions on WhatsApp. To receive them, save our number +55 82 99129-9268 in your contacts.',
      clubeMsg: '💙 Welcome to Clube Notte! On your next trip to Maceió, booking directly on our website, you get exclusive discounts, depending on the dates. After your stay, we will send you on WhatsApp how to use it. To opt out, just reply STOP.',
      okClube: '💙 You have joined Clube Notte: exclusive discounts on direct bookings on our website, depending on the dates. After your stay, we will send you on WhatsApp how to use it.',
      aceite: 'I have read and agree to the use of this data for check-in.', enviar: 'Send details', enviando: 'Sending…',
      okT: 'Details received. Thank you!', okP: 'We will forward them to the front desk before you arrive. Entry instructions come through the booking chat.',
      guia: 'Open the guest guide', site: 'Notte website', okCorrigir: 'Made a mistake? Just send again: the latest submission counts.',
      eImovel: 'Choose the property.', eData: 'Enter the arrival date.', eNome: 'Enter the full name (first and last name).',
      eCpf: 'Invalid CPF. Please check the digits.', ePass: 'Enter the document number.', ePais: 'Enter the country.',
      eHora: 'Choose the expected arrival time.', ePlaca: 'Invalid plate (e.g. ABC1D23 or ABC1234).', eAceite: 'Please agree to the use of the data.',
      eRepetido: 'This CPF was already entered for another guest.', eCampos: 'Please check the fields marked in red.',
      eRede: 'We could not send it right now. Check your connection and try again. If it keeps failing, send the details in the booking chat.',
      eSemDestino: 'Sending is not active yet. Please send the details in the booking chat.',
      eNavegador: 'This browser cannot encrypt the data. Please open the link in an up-to-date Chrome or Safari.'
    }
  };

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var script = document.currentScript;
  var ROOT = script ? new URL('../', script.src).href : '/';
  var q = new URLSearchParams(location.search);
  var lang = (q.get('lang') || (navigator.language || 'pt')).slice(0, 2).toLowerCase() === 'pt' ? 'pt' : 'en';
  if (q.get('lang') === 'pt') lang = 'pt';
  var destino = DESTINO;
  // só para teste local: o endereço do recebedor pode vir no link quando a página está em 127.0.0.1/localhost
  if (/^(127\.0\.0\.1|localhost)$/.test(location.hostname) && q.get('destino')) destino = q.get('destino');

  function t(k, vars) {
    var s = (T[lang] && T[lang][k]) || T.pt[k] || k;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.replace('{' + v + '}', vars[v]); });
    return s;
  }

  // 24/12/2026 (ordem dele: "tire, faça"): reserva do Airbnb não pede o celular; o painel lê o telefone na página da
  // reserva (telefones-airbnb.js). Exceção: quem marca o Clube Notte informa o celular ali embaixo, porque quer receber.
  function doAirbnb() { var p = $('#ck-plataforma').value; return p === 'Airbnb' || (!p && /^HM[A-Z0-9]{8}$/i.test($('#ck-codigo').value.replace(/[^A-Za-z0-9]/g, ''))); }
  function pedeCelular() { var n = $('#ck-novidades'); return !doAirbnb() || !!(n && n.checked); }
  var telCampo = $('#ck-tel').closest('.ck-campo'), telCasa = telCampo.parentNode;
  function ajustarCelular() {
    var air = doAirbnb(), pede = pedeCelular(), msg = $('#ck-clube-msg');
    if (air && msg) { if (msg.nextSibling !== telCampo) msg.parentNode.insertBefore(telCampo, msg.nextSibling); }
    else if (telCampo.parentNode !== telCasa) telCasa.appendChild(telCampo);
    telCampo.hidden = !pede; $('#ck-tel').required = pede;
    var rot = telCampo.querySelector('[data-t]'); rot.setAttribute('data-t', air ? 'telClube' : 'tel'); rot.textContent = t(air ? 'telClube' : 'tel');
  }

  function aplicarIdioma() {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    $$('[data-t]').forEach(function (el) { el.textContent = t(el.getAttribute('data-t')); });
    $$('.ck-lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    $('#ck-enviar span').textContent = t('enviar');
    atualizarImovel();
    desenharHospedes();
    if (typeof desenharBebes === 'function' && $('#ck-bebes')) desenharBebes();
    ajustarCelular();
  }

  // ---------- validações ----------
  function soDigitos(s) { return String(s || '').replace(/\D/g, ''); }
  function cpfValido(c) {
    c = soDigitos(c);
    if (c.length !== 11 || /^(\d)\1{10}$/.test(c)) return false;
    for (var j = 9; j < 11; j++) {
      var soma = 0;
      for (var i = 0; i < j; i++) soma += Number(c[i]) * (j + 1 - i);
      var d = (soma * 10) % 11 % 10;
      if (d !== Number(c[j])) return false;
    }
    return true;
  }
  function formatarCpf(c) { c = soDigitos(c).slice(0, 11); return c.replace(/^(\d{3})(\d)/, '$1.$2').replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1-$2'); }
  function placaValida(p) { return /^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test(String(p || '').toUpperCase().replace(/[\s-]/g, '')); }
  function nomeValido(n) { n = String(n || '').trim(); return n.length >= 5 && /\S+\s+\S+/.test(n) && !/\d/.test(n); }

  // ---------- imóvel ----------
  var imovelSel = $('#ck-imovel');
  function atualizarImovel() {
    var im = IMOVEIS[imovelSel.value];
    $('#ck-onde').textContent = im ? t('ledeImovel', { i: im.nome }) : t('lede');
    var capa = $('#ck-capa');
    var arq = im ? im.capa : 'capa-inicio.jpg';
    if (capa.getAttribute('data-arq') !== arq) { capa.src = ROOT + 'img/' + arq; capa.setAttribute('data-arq', arq); }
    $('#ck-guia').href = ROOT + (im ? im.guia : 'imoveis/');
    var max = im ? im.max : 6;
    if (num > max) { num = max; desenharHospedes(); }
    $('#ck-mais').disabled = num >= max;
  }

  // ---------- hóspedes ----------
  var num = 1;
  var guardados = [];   // preserva o que já foi digitado ao trocar a quantidade
  function lerHospedes() {
    return $$('#ck-hospedes .ck-hosp').map(function (h) {
      return { nome: $('.ck-nome', h).value, tipo: $('.ck-tipo', h).value, doc: $('.ck-doc', h).value, pais: $('.ck-pais', h).value, menor: $('.ck-menor', h).checked };
    });
  }
  function desenharHospedes() {
    var atuais = lerHospedes();
    atuais.forEach(function (h, i) { guardados[i] = h; });
    var caixa = $('#ck-hospedes');
    caixa.innerHTML = '';
    var tpl = $('#ck-tpl-hospede');
    for (var i = 0; i < num; i++) {
      var frag = tpl.content.cloneNode(true);
      var h = frag.querySelector('.ck-hosp');
      $('.ck-hosp-n', h).textContent = i === 0 ? t('titular') : t('hospede', { n: i + 1 });
      $$('[data-t]', h).forEach(function (el) { el.textContent = t(el.getAttribute('data-t')); });
      var g = guardados[i];
      if (g) { $('.ck-nome', h).value = g.nome; $('.ck-tipo', h).value = g.tipo; $('.ck-doc', h).value = g.doc; $('.ck-pais', h).value = g.pais; $('.ck-menor', h).checked = !!g.menor; }
      // 27/10/2026: o titular é sempre maior; dos outros, a portaria (igoove) pede se é menor
      h.setAttribute('data-titular', i === 0 ? '1' : '');
      ligarHospede(h);
      caixa.appendChild(h);
    }
    $('#ck-num').textContent = String(num);
    $('#ck-menos').disabled = num <= 1;
    var im = IMOVEIS[imovelSel.value];
    $('#ck-mais').disabled = num >= (im ? im.max : 6);
  }
  function ligarHospede(h) {
    var tipo = $('.ck-tipo', h), doc = $('.ck-doc', h);
    function ajustar() {
      var v = tipo.value;
      $('.ck-doc-campo', h).hidden = v === 'Crianca';
      $('.ck-pais-campo', h).hidden = v !== 'Passaporte';
      $('.ck-menor-campo', h).hidden = v === 'Crianca' || h.getAttribute('data-titular') === '1';
      $('.ck-doc-rot', h).textContent = v === 'Passaporte' ? t('numPass') : 'CPF';
      doc.inputMode = v === 'CPF' ? 'numeric' : 'text';
      doc.placeholder = v === 'CPF' ? '000.000.000-00' : '';
      if (v === 'CPF') doc.value = formatarCpf(doc.value);
    }
    tipo.addEventListener('change', ajustar);
    doc.addEventListener('input', function () { if (tipo.value === 'CPF') doc.value = formatarCpf(doc.value); });
    ajustar();
  }
  // ---------- bebês (01/12/2026, ordem dele) ----------
  // Bebê = menos de 2 anos: não paga hóspede extra nem conta no limite do imóvel (fica fora do "max").
  // Até 1 bebê, a regra da casa (New Time e ILOA, 02/11/2026). A portaria pede o nome; CPF só se tiver.
  var MAX_BEBES = 1, numBebes = 0, bebesGuardados = [];
  function lerBebes() { return $$('#ck-bebes .ck-bebe').map(function (b) { return { nome: $('.ck-nome', b).value, doc: $('.ck-doc', b).value }; }); }
  function desenharBebes() {
    lerBebes().forEach(function (b, i) { bebesGuardados[i] = b; });
    var caixa = $('#ck-bebes'), tpl = $('#ck-tpl-bebe');
    if (!caixa || !tpl) return;
    caixa.innerHTML = '';
    for (var i = 0; i < numBebes; i++) {
      var frag = tpl.content.cloneNode(true), b = frag.querySelector('.ck-bebe');
      $('.ck-hosp-n', b).textContent = t('bebe');
      $$('[data-t]', b).forEach(function (el) { el.textContent = t(el.getAttribute('data-t')); });
      var g = bebesGuardados[i];
      if (g) { $('.ck-nome', b).value = g.nome; $('.ck-doc', b).value = g.doc; }
      (function (doc) { doc.addEventListener('input', function () { doc.value = formatarCpf(doc.value); }); })($('.ck-doc', b));
      caixa.appendChild(b);
    }
    $('#ck-bebe-num').textContent = String(numBebes);
    $('#ck-bebe-menos').disabled = numBebes <= 0;
    $('#ck-bebe-mais').disabled = numBebes >= MAX_BEBES;
  }
  if ($('#ck-bebe-menos')) {
    $('#ck-bebe-menos').addEventListener('click', function () { if (numBebes > 0) { numBebes--; desenharBebes(); } });
    $('#ck-bebe-mais').addEventListener('click', function () { if (numBebes < MAX_BEBES) { numBebes++; desenharBebes(); } });
  }

  $('#ck-menos').addEventListener('click', function () { if (num > 1) { num--; desenharHospedes(); } });
  $('#ck-mais').addEventListener('click', function () { var im = IMOVEIS[imovelSel.value]; if (num < (im ? im.max : 6)) { num++; desenharHospedes(); } });

  $$('input[name="vemCarro"]').forEach(function (r) {
    r.addEventListener('change', function () { $('#ck-carro').hidden = $('input[name="vemCarro"]:checked').value !== 'sim'; });
  });
  var novEl = $('#ck-novidades');
  if (novEl) novEl.addEventListener('change', function () { if (novEl.checked) novEl.setAttribute('data-em', new Date().toISOString()); else novEl.removeAttribute('data-em');
    var cm = $('#ck-clube-msg'); if (cm) cm.hidden = !novEl.checked; ajustarCelular(); });   // 03/11/2026: marcou, abre a mensagem do Clube
  $('#ck-placa').addEventListener('input', function (e) { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, ''); });
  imovelSel.addEventListener('change', atualizarImovel);
  $('#ck-plataforma').addEventListener('change', ajustarCelular);
  $('#ck-codigo').addEventListener('input', ajustarCelular);
  $$('.ck-lang button').forEach(function (b) { b.addEventListener('click', function () { lang = b.getAttribute('data-lang'); aplicarIdioma(); }); });

  // ---------- link já preenchido ----------
  (function preencher() {
    var i = String(q.get('i') || '').toLowerCase();
    if (IMOVEIS[i]) { imovelSel.value = i; }
    var d = q.get('d');
    if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) $('#ck-checkin').value = d;
    var r = String(q.get('r') || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 20);
    if (r) $('#ck-codigo').value = r.toUpperCase();
    var p = String(q.get('p') || '').toLowerCase();
    if (p === 'booking') $('#ck-plataforma').value = 'Booking';
    else if (p === 'airbnb') $('#ck-plataforma').value = 'Airbnb';
    else if (p === 'direto') $('#ck-plataforma').value = 'Direto';   // 24/10/2026: link da mensagem da reserva direta
    else if (/^HM[A-Z0-9]{8}$/i.test(r)) $('#ck-plataforma').value = 'Airbnb';
    else if (/^\d{9,11}$/.test(r)) $('#ck-plataforma').value = 'Booking';
  })();

  // ---------- erros ----------
  function marcar(el, msg) {
    var campo = el.closest('.ck-campo') || el.parentNode;
    campo.classList.add('ck-ruim');
    var m = campo.querySelector('.ck-msg');
    if (!m) { m = document.createElement('span'); m.className = 'ck-msg'; campo.appendChild(m); }
    m.textContent = msg;
  }
  function limparErros() {
    $$('.ck-ruim').forEach(function (c) { c.classList.remove('ck-ruim'); });
    $$('.ck-msg').forEach(function (m) { m.remove(); });
    $('#ck-erro').hidden = true;
  }
  function erroGeral(msg) { var e = $('#ck-erro'); e.textContent = msg; e.hidden = false; e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }

  function coletar() {
    limparErros();
    var ok = true, primeiro = null;
    function falha(el, msg) { ok = false; marcar(el, msg); if (!primeiro) primeiro = el; }
    var f = $('#ck-form');
    if (!imovelSel.value) falha(imovelSel, t('eImovel'));
    var checkin = $('#ck-checkin').value;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(checkin)) falha($('#ck-checkin'), t('eData'));
    var hospedes = [], cpfs = {};
    $$('#ck-hospedes .ck-hosp').forEach(function (h) {
      var nome =$('.ck-nome', h).value.replace(/\s+/g, ' ').trim();
      var tipo = $('.ck-tipo', h).value, doc = $('.ck-doc', h).value.trim(), pais = $('.ck-pais', h).value.trim();
      if (!nomeValido(nome)) falha($('.ck-nome', h), t('eNome'));
      var item = { nome: nome, tipo: tipo };
      if (!$('.ck-menor-campo', h).hidden && $('.ck-menor', h).checked) item.menor = true;
      if (tipo === 'CPF') {
        if (!cpfValido(doc)) falha($('.ck-doc', h), t('eCpf'));
        else if (cpfs[soDigitos(doc)]) falha($('.ck-doc', h), t('eRepetido'));
        cpfs[soDigitos(doc)] = 1;
        item.doc = formatarCpf(doc);
      } else if (tipo === 'Passaporte') {
        if (doc.replace(/\W/g, '').length < 5) falha($('.ck-doc', h), t('ePass'));
        if (pais.length < 2) falha($('.ck-pais', h), t('ePais'));
        item.doc = doc.toUpperCase().slice(0, 20); item.pais = pais.slice(0, 40);
      }
      hospedes.push(item);
    });
    // bebês: vão na mesma lista (a portaria precisa do nome), marcados; o "n" da reserva não os conta
    var nPessoas = hospedes.length;
    $$('#ck-bebes .ck-bebe').forEach(function (b) {
      var nome = $('.ck-nome', b).value.replace(/\s+/g, ' ').trim(), doc = $('.ck-doc', b).value.trim();
      if (!nomeValido(nome)) falha($('.ck-nome', b), t('eNome'));
      var item = { nome: nome, tipo: 'Bebe', bebe: true, menor: true };
      if (soDigitos(doc)) {
        if (!cpfValido(doc)) falha($('.ck-doc', b), t('eCpf'));
        else if (cpfs[soDigitos(doc)]) falha($('.ck-doc', b), t('eRepetido'));
        cpfs[soDigitos(doc)] = 1;
        item.doc = formatarCpf(doc);
      }
      hospedes.push(item);
    });
    var tel = pedeCelular() ? $('#ck-tel').value.replace(/\s+/g, ' ').trim() : '';
    var telDig = soDigitos(tel).length;
    if (pedeCelular() && (telDig < 10 || telDig > 15)) falha($('#ck-tel'), t('eTel'));
    var hora = $('#ck-hora').value;
    if (!hora) falha($('#ck-hora'), t('eHora'));
    var carro = null;
    if ($('input[name="vemCarro"]:checked').value === 'sim') {
      var placa = $('#ck-placa').value.toUpperCase().replace(/[\s-]/g, '');
      if (!placaValida(placa)) falha($('#ck-placa'), t('ePlaca'));
      carro = { placa: placa, modelo: f.modelo.value.trim().slice(0, 40) };
    }
    if (!$('#ck-aceite').checked) falha($('#ck-aceite'), t('eAceite'));
    if (!ok) { erroGeral(t('eCampos')); if (primeiro && primeiro.focus) primeiro.focus({ preventScroll: true }); return null; }
    // 02/11/2026 (ordem dele): caixinha opcional de novidades, só do titular; a hora da marcação é a prova do consentimento
    var nov = $('#ck-novidades'), quer = !!(nov && nov.checked);
    return {
      meta: {
        i: imovelSel.value, d: checkin,
        r: $('#ck-codigo').value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20),
        p: $('#ck-plataforma').value, n: nPessoas
      },
      dados: { hospedes: hospedes, telefone: tel.slice(0, 25), carro: carro, hora: hora, obs: f.obs.value.trim().slice(0, 300), idioma: lang, enviadoEm: new Date().toISOString(),
        novidades: quer, novidadesEm: quer ? (nov.getAttribute('data-em') || new Date().toISOString()) : null },
      pote: f.site.value
    };
  }

  // ---------- cifra ----------
  function b64(buf) { var b = new Uint8Array(buf), s = ''; for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s); }
  function deB64(s) { var bin = atob(s), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
  function aad(m) { return new TextEncoder().encode(['v1', m.i, m.d, m.r, m.p, m.n].join('|')); }
  function cifrar(meta, dados) {
    var sub = window.crypto && window.crypto.subtle;
    if (!sub) return Promise.reject(new Error('sem-cifra'));
    var iv = window.crypto.getRandomValues(new Uint8Array(12));
    return Promise.all([
      sub.importKey('spki', deB64(CHAVE_PUBLICA), { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']),
      sub.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt'])
    ]).then(function (ks) {
      return Promise.all([
        sub.exportKey('raw', ks[1]).then(function (raw) { return sub.encrypt({ name: 'RSA-OAEP' }, ks[0], raw); }),
        sub.encrypt({ name: 'AES-GCM', iv: iv, additionalData: aad(meta) }, ks[1], new TextEncoder().encode(JSON.stringify(dados)))
      ]);
    }).then(function (r) { return { k: b64(r[0]), iv: b64(iv), c: b64(r[1]) }; });
  }

  // ---------- envio ----------
  var enviando = false;
  $('#ck-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (enviando) return;
    var col = coletar();
    if (!col) return;
    if (!destino) { erroGeral(t('eSemDestino')); return; }
    var btn = $('#ck-enviar');
    enviando = true; btn.disabled = true; $('#ck-enviar span').textContent = t('enviando');
    cifrar(col.meta, col.dados).then(function (cif) {
      var env = { v: 1, i: col.meta.i, d: col.meta.d, r: col.meta.r, p: col.meta.p, n: col.meta.n, k: cif.k, iv: cif.iv, c: cif.c, site: col.pote };
      // text/plain evita a pergunta prévia (CORS) que o Apps Script não responde
      return fetch(destino, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(env), redirect: 'follow' });
    }).then(function (resp) {
      if (!resp.ok) throw new Error('http ' + resp.status);
      return resp.json();
    }).then(function (j) {
      if (!j || !j.ok) throw new Error('recusado');
      $('#ck-form').hidden = true;
      var ok = $('#ck-ok'); ok.hidden = false; ok.focus();
      var oc = $('#ck-ok-clube'); if (oc) oc.hidden = !col.dados.novidades;
      ok.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }).catch(function (e) {
      erroGeral(e && e.message === 'sem-cifra' ? t('eNavegador') : t('eRede'));
    }).then(function () {
      enviando = false; btn.disabled = false; $('#ck-enviar span').textContent = t('enviar');
    });
  });

  aplicarIdioma();
})();
