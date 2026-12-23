/* reserva-site.js — RESERVA DIRETA TODA PELO SITE, fase 1 (26/11/2026; ordem dele "A e A, comece"; estudo em
   PROGRAMAS/painel-imoveis/estudo-reserva-direta/ESTUDO.md). Carregado só quando o hóspede toca em "Reservar pelo site"
   (assets/reserva.js), junto com assets/contrato-site.js (o MESMO contrato do computador).
   Passos: 1) dados do contrato (pt/es), cifrados com a chave pública da Notte (só o computador abre) -> código no e-mail;
   2) código -> as noites ficam seguradas por 1 h e chega do Google o que falta no contrato (locadora e Pix);
   3) contrato inteiro na tela + "li e aceito" (guarda a impressão digital, a hora e o IP) -> 4) Pix com o valor exato
   (centavos que identificam a reserva) e o copia e cola. Quem confirma o Pix, na fase 1, é ele no painel.
   Tudo passa por /api/pre/ (função do site que acrescenta o IP e repassa ao recebedor Google). */
(function () {
  var CHAVE_PUBLICA = 'MIIBojANBgkqhkiG9w0BAQEFAAOCAY8AMIIBigKCAYEAqrAdXeAvMwxTTYPi0Mb2Mk45ZkHlb40Q8VvQ7p3AsUnu2z9rqSxrA0sPK+w9GOt9sv6kc2sDIFxh35SJVdiNElNgdndzOxfmtarTrwBdzMKFlasuVL5gQKWyzLQmJwkTVaGXeYSnDgJzWMXN53KQO70WmQvKPn/Xgg4uZdqCfdniVxYrWt8HqqQfME/G3LtnxMVNMWSKIB6x8oFbR0y0hKF9GANhC0H2Z71vnIGU5X6H3S3WM2SgdpT3+1KxdEh4s3Yv1OqL9SJbGhH/sH9kTKL524wlHY/Vype9/zsiDbVuSpSoGOThCHyeFk8amDQ0LGVKnxaSmYNDDbluGN3TB2Vz2hN5HSNn08dO+f3wzE8ZeIfAFKkmTHGnn6k+dxdVlu7TtmI+L/L+vZICMJdL3xou63aH3qyB3ZBCppSwTmSzbcJP6clSf0XzXxxlMvZ0a8b/IU19smvxX7xcGcxwmesBO9yEucjwUZQZl14fTJv/ggNQlXDQhCBEDq8HNtT/AgMBAAE=';
  var API = '/api/pre/';
  var WA = 'https://wa.me/5582991299268?text=';
  // 08/12/2026: anúncios de cada imóvel, para quem não tem Pix (os mesmos links das páginas do site)
  var PLATAFORMAS = {
    '1303': { airbnb: 'https://www.airbnb.com.br/rooms/1506108138242549275', booking: 'https://www.booking.com/Hotel/br/new-time-apto-1303.pt-br.html' },
    '1304': { airbnb: 'https://www.airbnb.com.br/rooms/1782671413782586807', booking: 'https://www.booking.com/Hotel/br/new-time-apto-1304.pt-br.html' },
    '1302': { airbnb: 'https://www.airbnb.com.br/rooms/1782670450719215170', booking: 'https://www.booking.com/Hotel/br/new-time-apto-1302.pt-br.html' },
    '607': { airbnb: 'https://www.airbnb.com.br/rooms/1719587680183543039', booking: 'https://www.booking.com/Hotel/br/studio-vista-mar-com-piscina-cruz-das-almas.pt-br.html' },
    '807': { airbnb: 'https://www.airbnb.com.br/rooms/1720328159685594248', booking: 'https://www.booking.com/Hotel/br/studio-vista-mar-com-piscina-cruz-das-almas-maceio.pt-br.html' },
    'ILOA': { airbnb: 'https://www.airbnb.com.br/rooms/1517411425448491825' }
  };

  var T = {
    pt: {
      passo1: 'Seus dados para o contrato', passo2: 'Código enviado ao seu e-mail', passo3: 'Contrato de locação', passo4: 'Pagamento por Pix',
      idioma: 'Idioma do contrato', nome: 'Nome completo', documento: 'CPF (ou passaporte, se estrangeiro)', nacionalidade: 'Nacionalidade',
      estadoCivil: 'Estado civil', profissao: 'Profissão', endereco: 'Endereço',
      rua: 'Rua ou avenida', numero: 'Número', complemento: 'Complemento', bairro: 'Bairro', cidade: 'Cidade', uf: 'Estado', cep: 'CEP', pais: 'País', whatsapp: 'WhatsApp com DDD',
      email: 'E-mail (o código chega nele)', ocupantes: 'Quem mais vai se hospedar', ocNome: 'Nome completo', ocDoc: 'CPF ou documento', ocIdade: 'Idade (se criança)',
      continuar: 'Continuar: receber o código', voltar: 'Voltar', obrig: 'Preencha os campos marcados.', emailRuim: 'Confira o e-mail.',
      enviando: 'Conferindo as datas…', codigoTxt: 'Mandamos um código de 6 números para {email}. Ele vale por 30 minutos.',
      codigo: 'Código', confirmar: 'Confirmar código', conferindo: 'Conferindo…',
      segurado: 'Datas seguradas para você até {hora}. Leia o contrato abaixo.', li: 'Li e aceito o contrato de locação por temporada acima.',
      aceitar: 'Aceitar e ver o Pix', baixar: 'Baixar o contrato', aceitando: 'Registrando o aceite…',
      pixTit: 'Faça o Pix até {hora}', pixValor: 'Valor exato', pixCentavos: 'Os centavos identificam a sua reserva: pague exatamente este valor.',
      chave: 'Chave Pix', titular: 'Em nome de', copia: 'Pix copia e cola', copiar: 'Copiar', copiado: 'Copiado',
      qr: 'No app do banco: Pix, ler QR Code. O valor já vem preenchido.', semPix: 'Sem Pix? Reserve pelo', ou: ' ou pela ',
      depois: 'Assim que o Pix cair, você recebe a confirmação por e-mail, com o contrato e o link do pré-check-in. Se preferir, mande o comprovante pelo WhatsApp.',
      comprovante: 'Mandar o comprovante pelo WhatsApp', sem: 'Não foi possível seguir pelo site agora. Peça pelo WhatsApp, é rápido:',
      wa: 'Pedir pelo WhatsApp', tentar: 'Tentar de novo',
      motivo: { reserva: 'Essas datas acabaram de ser reservadas. Escolha outras no calendário.', pre: 'Alguém está finalizando uma reserva nessas datas. Escolha outras ou tente em 1 hora.',
        uso: 'Essas datas não estão disponíveis.', limite: 'Já existe um pedido aberto com este e-mail. Termine aquele ou aguarde 30 minutos.',
        codigo: 'Código incorreto. Confira o e-mail e tente de novo.', expirou: 'O código venceu. Faça o pedido de novo.', vencida: 'O prazo de 1 hora venceu e as datas foram liberadas.',
        formato: 'Confira os dados e tente de novo.' }
    },
    es: {
      passo1: 'Sus datos para el contrato', passo2: 'Código enviado a su e-mail', passo3: 'Contrato de alquiler', passo4: 'Pago por Pix',
      idioma: 'Idioma del contrato', nome: 'Nombre completo', documento: 'Pasaporte o documento de identidad', nacionalidade: 'Nacionalidad',
      estadoCivil: 'Estado civil', profissao: 'Profesión', endereco: 'Domicilio',
      rua: 'Calle', numero: 'Número', complemento: 'Piso / depto.', bairro: 'Barrio', cidade: 'Ciudad', uf: 'Provincia', cep: 'Código postal', pais: 'País', whatsapp: 'WhatsApp con código de país',
      email: 'E-mail (el código llega allí)', ocupantes: 'Quién más se va a hospedar', ocNome: 'Nombre completo', ocDoc: 'Documento', ocIdade: 'Edad (si es niño)',
      continuar: 'Continuar: recibir el código', voltar: 'Volver', obrig: 'Complete los campos marcados.', emailRuim: 'Revise el e-mail.',
      enviando: 'Verificando las fechas…', codigoTxt: 'Enviamos un código de 6 números a {email}. Vale por 30 minutos.',
      codigo: 'Código', confirmar: 'Confirmar código', conferindo: 'Verificando…',
      segurado: 'Fechas reservadas para usted hasta las {hora}. Lea el contrato abajo.', li: 'Leí y acepto el contrato de alquiler temporario de arriba.',
      aceitar: 'Aceptar y ver el Pix', baixar: 'Descargar el contrato', aceitando: 'Registrando la aceptación…',
      pixTit: 'Haga el Pix hasta las {hora}', pixValor: 'Valor exacto', pixCentavos: 'Los centavos identifican su reserva: pague exactamente este valor.',
      chave: 'Clave Pix', titular: 'A nombre de', copia: 'Pix copia y pega', copiar: 'Copiar', copiado: 'Copiado',
      qr: 'En la app del banco (o Mercado Pago): Pix, leer código QR. El valor ya viene cargado.', semPix: '¿Sin Pix? Reserve por', ou: ' o por ',
      depois: 'Cuando el Pix se acredite, recibirá la confirmación por e-mail, con el contrato y el enlace del pre-check-in. Si prefiere, envíe el comprobante por WhatsApp.',
      comprovante: 'Enviar el comprobante por WhatsApp', sem: 'No fue posible seguir por el sitio ahora. Pídalo por WhatsApp, es rápido:',
      wa: 'Pedir por WhatsApp', tentar: 'Intentar de nuevo',
      motivo: { reserva: 'Esas fechas acaban de reservarse. Elija otras en el calendario.', pre: 'Alguien está terminando una reserva en esas fechas. Elija otras o intente en 1 hora.',
        uso: 'Esas fechas no están disponibles.', limite: 'Ya hay un pedido abierto con este e-mail. Termine aquel o espere 30 minutos.',
        codigo: 'Código incorrecto. Revise el e-mail e intente de nuevo.', expirou: 'El código venció. Haga el pedido de nuevo.', vencida: 'El plazo de 1 hora venció y las fechas se liberaron.',
        formato: 'Revise los datos e intente de nuevo.' }
    },
    // 26/11/2026 (ordem dele: "faltou em ingles")
    en: {
      passo1: 'Your details for the contract', passo2: 'Code sent to your e-mail', passo3: 'Rental contract', passo4: 'Payment by Pix',
      idioma: 'Contract language', nome: 'Full name', documento: 'Passport or ID (CPF if Brazilian)', nacionalidade: 'Nationality',
      estadoCivil: 'Marital status', profissao: 'Occupation', endereco: 'Address',
      rua: 'Street', numero: 'Number', complemento: 'Apt / unit', bairro: 'District', cidade: 'City', uf: 'State', cep: 'Postal code', pais: 'Country', whatsapp: 'WhatsApp with country code',
      email: 'E-mail (the code is sent there)', ocupantes: 'Who else is staying', ocNome: 'Full name', ocDoc: 'Passport or ID', ocIdade: 'Age (if a child)',
      continuar: 'Continue: get the code', voltar: 'Back', obrig: 'Please fill in the highlighted fields.', emailRuim: 'Please check the e-mail.',
      enviando: 'Checking the dates…', codigoTxt: 'We sent a 6-digit code to {email}. It is valid for 30 minutes.',
      codigo: 'Code', confirmar: 'Confirm code', conferindo: 'Checking…',
      segurado: 'Dates held for you until {hora}. Please read the contract below.', li: 'I have read and accept the holiday rental contract above.',
      aceitar: 'Accept and see the Pix', baixar: 'Download the contract', aceitando: 'Recording your acceptance…',
      pixTit: 'Make the Pix by {hora}', pixValor: 'Exact amount', pixCentavos: 'The cents identify your booking: please pay exactly this amount.',
      chave: 'Pix key', titular: 'Account holder', copia: 'Pix copy and paste', copiar: 'Copy', copiado: 'Copied',
      qr: 'In your bank app: Pix, scan QR code. The amount is already filled in.', semPix: 'No Pix? Book on', ou: ' or on ',
      depois: 'As soon as the Pix arrives, you will receive the confirmation by e-mail, with the contract and the pre-check-in link. If you prefer, send the receipt on WhatsApp.',
      comprovante: 'Send the receipt on WhatsApp', sem: 'It was not possible to continue on the website right now. Ask us on WhatsApp, it is quick:',
      wa: 'Ask on WhatsApp', tentar: 'Try again',
      motivo: { reserva: 'These dates have just been booked. Please choose others on the calendar.', pre: 'Someone is finishing a booking for these dates. Choose others or try again in 1 hour.',
        uso: 'These dates are not available.', limite: 'There is already an open request with this e-mail. Finish it or wait 30 minutes.',
        codigo: 'Wrong code. Please check the e-mail and try again.', expirou: 'The code has expired. Please make the request again.', vencida: 'The 1-hour deadline has passed and the dates were released.',
        formato: 'Please check the details and try again.' }
    }
  };

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function hora(iso) { var m = /T(\d{2}):(\d{2})/.exec(String(iso || '')); return m ? m[1] + 'h' + m[2] : ''; }
  function reais2(v) { return 'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function post(d) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, motivo: 'fora' }; }); })
      .catch(function () { return { ok: false, motivo: 'fora' }; });
  }

  // ---------- cifra (mesma do pré-check-in; só o computador da Notte abre) ----------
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

  /* abrir(caixa, ctx): ctx = { id, im, ent, sai, pessoas, bebe, clubeVale, nomeInicial, pedidoWhatsApp() } */
  function abrir(caixa, ctx) {
    var antigo = caixa.querySelector('.rs'); if (antigo) antigo.remove();
    var L = 'pt', estado = {}, t = function () { return T[L]; };
    var box = el('div', 'rs'); box.setAttribute('role', 'region'); box.setAttribute('aria-live', 'polite');
    caixa.appendChild(box);
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });

    function erro(msg, comWhats) {
      var p = box.querySelector('.rs-erro'); if (!p) { p = el('div', 'rs-erro'); box.appendChild(p); }
      p.innerHTML = ''; p.appendChild(el('p', null, msg));
      if (comWhats) { var a = el('a', 'btn sun rs-wa', t().wa); a.href = ctx.pedidoWhatsApp(); a.target = '_blank'; a.rel = 'noopener'; p.appendChild(a); }
      p.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    function motivoTxt(m) { return t().motivo[m] || null; }
    function falhou(j) {
      var m = j && j.motivo;
      // última hora sem o computador, contrato não pronto, calendário fora ou Google fora: segue pelo WhatsApp
      if (!m || m === 'ultima-hora' || m === 'sem-contrato' || m === 'calendario' || m === 'fora' || m === 'ocupado' || !motivoTxt(m)) return erro(t().sem, true);
      erro(motivoTxt(m), m === 'reserva' || m === 'uso');
    }

    // ---------- passo 1: dados ----------
    function passo1() {
      box.innerHTML = '';
      box.appendChild(el('h4', 'rs-tit', t().passo1));
      var lg = el('div', 'rs-idioma'); lg.appendChild(el('span', null, t().idioma));
      [['pt', 'Português'], ['es', 'Español'], ['en', 'English']].forEach(function (x) {
        var b = el('button', 'rd-un', x[1]); b.type = 'button'; b.setAttribute('aria-pressed', L === x[0] ? 'true' : 'false');
        b.addEventListener('click', function () { guardar(); if (!estado.rua && !estado.cidade) estado.pais = null; /* o "Brasil" já preenchido não segue para outro idioma */ L = x[0]; passo1(); }); lg.appendChild(b);
      });
      box.appendChild(lg);
      var f = el('form', 'rs-form'); f.noValidate = true;
      var campos = [['nome', 'name', 80], ['documento', 'off', 30], ['nacionalidade', 'country-name', 40], ['estadoCivil', 'off', 30], ['profissao', 'organization-title', 50],
        ['whatsapp', 'tel', 30], ['email', 'email', 120],
        // 23/12/2026, pedido dele depois do teste no 1304: o endereço em blocos (4º item: false = pode ficar em branco)
        ['rua', 'address-line1', 70], ['numero', 'off', 12], ['complemento', 'address-line2', 30, false], ['bairro', 'address-level3', 40, false],
        ['cidade', 'address-level2', 50], ['uf', 'address-level1', 30], ['cep', 'postal-code', 12, L === 'pt'], ['pais', 'country-name', 40]];
      var DO_ENDERECO = ['rua', 'numero', 'complemento', 'bairro', 'cidade', 'uf', 'cep', 'pais'];
      var blocos = el('fieldset', 'rs-oc rs-end'); blocos.appendChild(el('legend', null, t().endereco));
      campos.forEach(function (c) {
        var l = el('label', 'rd-campo rs-c-' + c[0]); l.appendChild(el('span', null, t()[c[0]] + (c[3] === false ? '' : ' *')));
        var i = el('input'); i.name = c[0]; i.maxLength = c[2]; i.autocomplete = c[1]; i.required = c[3] !== false;
        if (c[0] === 'email') i.type = 'email'; else if (c[0] === 'whatsapp') i.type = 'tel'; else i.type = 'text';
        if (c[0] === 'cep' && L === 'pt') i.inputMode = 'numeric';
        i.value = estado[c[0]] != null ? estado[c[0]] : (c[0] === 'nome' ? ctx.nomeInicial || '' : c[0] === 'pais' && L === 'pt' ? 'Brasil' : '');
        i.addEventListener('input', function () { l.classList.remove('falta'); });
        l.appendChild(i); (DO_ENDERECO.indexOf(c[0]) >= 0 ? blocos : f).appendChild(l);
      });
      f.appendChild(blocos);
      var extras = Math.max(0, ctx.pessoas - 1);
      if (extras) {
        var fs = el('fieldset', 'rs-oc'); fs.appendChild(el('legend', null, t().ocupantes));
        for (var k = 0; k < extras; k++) {
          var o = (estado.ocupantes || [])[k] || {}, lin = el('div', 'rs-oc-lin');
          [['nome', t().ocNome, 80], ['documento', t().ocDoc, 30], ['idade', t().ocIdade, 3]].forEach(function (c) {
            var i = el('input'); i.name = 'oc' + k + '-' + c[0]; i.placeholder = c[1]; i.setAttribute('aria-label', c[1]); i.maxLength = c[2]; i.value = o[c[0]] || '';
            if (c[0] === 'idade') i.inputMode = 'numeric';
            lin.appendChild(i);
          });
          fs.appendChild(lin);
        }
        f.appendChild(fs);
      }
      var bt = el('button', 'btn sun block', t().continuar); bt.type = 'submit'; f.appendChild(bt);
      box.appendChild(f);
      function guardar() {
        if (!f.elements) return;
        campos.forEach(function (c) { if (f.elements[c[0]]) estado[c[0]] = f.elements[c[0]].value.trim(); });
        // o contrato continua com UM endereço, montado dos blocos: "Rua X, 10, apto 2, Bairro, Cidade/UF, CEP 00000-000, Brasil"
        estado.endereco = [estado.rua, estado.numero, estado.complemento, estado.bairro, [estado.cidade, estado.uf].filter(Boolean).join('/'),
          estado.cep ? (L === 'pt' ? 'CEP ' : '') + estado.cep : '', estado.pais].filter(Boolean).join(', ');
        estado.ocupantes = [];
        for (var k = 0; k < extras; k++) estado.ocupantes.push({ nome: (f.elements['oc' + k + '-nome'] || {}).value || '', documento: (f.elements['oc' + k + '-documento'] || {}).value || '',
          idade: (f.elements['oc' + k + '-idade'] || {}).value || '' });
      }
      f.addEventListener('submit', function (ev) {
        ev.preventDefault(); guardar();
        var falta = campos.filter(function (c) { return c[3] !== false && !estado[c[0]]; });
        Array.prototype.forEach.call(f.querySelectorAll('.rd-campo'), function (l) { l.classList.remove('falta'); });
        falta.forEach(function (c) { f.querySelector('.rs-c-' + c[0]).classList.add('falta'); });
        if (falta.length) return erro(t().obrig);
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(estado.email)) { f.querySelector('.rs-c-email').classList.add('falta'); return erro(t().emailRuim); }
        bt.disabled = true; bt.textContent = t().enviando;
        var b = window.NotteReserva.base({ id: ctx.id, im: ctx.im, ent: ctx.ent, sai: ctx.sai, pessoas: ctx.pessoas, bebe: ctx.bebe, clubeVale: ctx.clubeVale, hospede: estado, idioma: L });
        estado.base = b;
        var meta = { i: ctx.id, d: ctx.ent, r: 'pre', p: 'site', n: ctx.sai };
        var hosp = {}; campos.forEach(function (c) { hosp[c[0]] = estado[c[0]]; }); hosp.endereco = estado.endereco; hosp.ocupantes = estado.ocupantes || [];
        cifrar(meta, { v: 1, base: b, hospede: hosp, idioma: L, clube: !!ctx.clubeVale, bebe: ctx.bebe ? 1 : 0 })
          .then(function (pac) {
            return post({ pre: 'pedir', imovel: ctx.id, entrada: ctx.ent, saida: ctx.sai, pessoas: ctx.pessoas, valor: b.total, email: estado.email,
              nome: estado.nome.replace(/[^A-Za-zÀ-ÿ' .-]/g, '').slice(0, 60), idioma: L, pacote: pac });
          }, function () { return { ok: false, motivo: 'fora' }; })
          .then(function (j) {
            bt.disabled = false; bt.textContent = t().continuar;
            if (!j || !j.ok) return falhou(j);
            estado.id = j.id; passo2();
            if (window.notteConta) { try { window.notteConta('pre-pedido', ctx.id); } catch (e) {} }
          });
      });
    }

    // ---------- passo 2: código ----------
    function passo2() {
      box.innerHTML = '';
      box.appendChild(el('h4', 'rs-tit', t().passo2));
      box.appendChild(el('p', 'rs-txt', t().codigoTxt.replace('{email}', estado.email)));
      var f = el('form', 'rs-form rs-cod'); f.noValidate = true;
      var l = el('label', 'rd-campo'); l.appendChild(el('span', null, t().codigo));
      var i = el('input'); i.inputMode = 'numeric'; i.autocomplete = 'one-time-code'; i.maxLength = 6; i.pattern = '\\d{6}'; l.appendChild(i); f.appendChild(l);
      var bt = el('button', 'btn sun block', t().confirmar); bt.type = 'submit'; f.appendChild(bt);
      var vt = el('button', 'rs-voltar', t().voltar); vt.type = 'button'; vt.addEventListener('click', passo1); f.appendChild(vt);
      box.appendChild(f); i.focus();
      f.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var c = i.value.replace(/\D/g, '');
        if (c.length !== 6) return erro(t().motivo.codigo);
        bt.disabled = true; bt.textContent = t().conferindo;
        post({ pre: 'confirmar', id: estado.id, codigo: c }).then(function (j) {
          bt.disabled = false; bt.textContent = t().confirmar;
          if (!j || !j.ok || !j.contrato) return falhou(j);
          estado.venceEm = j.venceEm; estado.valorPix = j.valorPix; estado.cfg = j.contrato;
          passo3();
        });
      });
    }

    // ---------- passo 3: contrato + li e aceito ----------
    function passo3() {
      box.innerHTML = '';
      box.appendChild(el('h4', 'rs-tit', t().passo3));
      box.appendChild(el('p', 'rs-ok', t().segurado.replace('{hora}', hora(estado.venceEm))));
      var b = estado.base, dados = window.NotteReserva.completar(b, estado.cfg, estado.venceEm);
      var html = window.NotteContrato.montar({ dados: dados, predio: b.predio, idioma: b.idioma });
      estado.html = html;
      // na tela, o contrato se ajusta à largura do celular (estilo só no <head>, que fica fora da impressão digital)
      var fr = el('iframe', 'rs-contrato'); fr.title = t().passo3; fr.setAttribute('sandbox', '');
      fr.srcdoc = html.replace('</head>', '<style>body{max-width:none;padding:14px 16px;font-size:14.5px}table{font-size:12.5px}p{text-align:left}</style></head>');
      box.appendChild(fr);
      var dl = el('a', 'rs-baixar', t().baixar); dl.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
      dl.download = 'Contrato Notte ' + ctx.id + ' ' + ctx.ent + '.html'; box.appendChild(dl);
      var lc = el('label', 'rd-clube rs-li'); var cb = el('input'); cb.type = 'checkbox'; lc.appendChild(cb); lc.appendChild(el('span', null, t().li)); box.appendChild(lc);
      var bt = el('button', 'btn sun block', t().aceitar); bt.type = 'button'; bt.disabled = true; box.appendChild(bt);
      cb.addEventListener('change', function () { bt.disabled = !cb.checked; });
      bt.addEventListener('click', function () {
        if (!cb.checked) return;
        bt.disabled = true; bt.textContent = t().aceitando;
        window.NotteContrato.hash(html).then(function (h) {
          estado.hash = h;
          return post({ pre: 'aceitar', id: estado.id, hash: h, versao: window.NotteContrato.modelo().versao });
        }).then(function (j) {
          bt.disabled = false; bt.textContent = t().aceitar;
          if (!j || !j.ok) return falhou(j);
          estado.valorPix = j.valorPix || estado.valorPix; passo4();
          if (window.notteConta) { try { window.notteConta('pre-aceite', ctx.id); } catch (e) {} }
        }, function () { bt.disabled = false; bt.textContent = t().aceitar; erro(t().sem, true); });
      });
    }

    // ---------- passo 4: Pix ----------
    function passo4() {
      box.innerHTML = '';
      box.appendChild(el('h4', 'rs-tit', t().passo4));
      box.appendChild(el('p', 'rs-ok', t().pixTit.replace('{hora}', hora(estado.venceEm))));
      var px = estado.cfg.pix || {};
      var tab = el('div', 'rs-pix');
      function linha(r, v) { var p = el('p', 'rd-linha'); p.appendChild(el('span', null, r)); p.appendChild(el('b', null, v)); tab.appendChild(p); }
      linha(t().pixValor, reais2(estado.valorPix)); linha(t().chave, px.chave || ''); linha(t().titular, px.titular || '');
      box.appendChild(tab);
      box.appendChild(el('p', 'rs-txt', t().pixCentavos));
      var cc = window.NottePix.pixCopiaCola({ chave: px.chave, tipo: px.tipo, titular: px.titular }, Number(estado.valorPix), 'NOTTE' + estado.id);
      // 08/12/2026: QR Code do mesmo copia e cola (assets/qrcode-pix.js; se não carregar, fica só o copia e cola)
      if (cc && window.NotteQR) {
        try {
          var qr = el('div', 'rs-qr'); qr.setAttribute('role', 'img'); qr.setAttribute('aria-label', t().qr);
          qr.innerHTML = window.NotteQR.svg(cc); box.appendChild(qr);
          box.appendChild(el('p', 'rs-txt rs-qr-txt', t().qr));
        } catch (e) {}
      }
      if (cc) {
        var l = el('label', 'rd-campo'); l.appendChild(el('span', null, t().copia));
        var ta = el('textarea', 'rs-cc'); ta.readOnly = true; ta.rows = 3; ta.value = cc; l.appendChild(ta); box.appendChild(l);
        var bc = el('button', 'btn block', t().copiar); bc.type = 'button'; box.appendChild(bc);
        bc.addEventListener('click', function () {
          var ok = function () { bc.textContent = t().copiado; setTimeout(function () { bc.textContent = t().copiar; }, 2500); };
          if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(cc).then(ok, function () { ta.select(); document.execCommand('copy'); ok(); });
          else { ta.select(); document.execCommand('copy'); ok(); }
        });
      }
      var dl = el('a', 'rs-baixar', t().baixar); dl.href = URL.createObjectURL(new Blob([estado.html], { type: 'text/html' }));
      dl.download = 'Contrato Notte ' + ctx.id + ' ' + ctx.ent + '.html'; box.appendChild(dl);
      box.appendChild(el('p', 'rs-txt', t().depois));
      var msg = (L === 'es' ? 'Hola! Hice el Pix de la reserva directa ' : L === 'en' ? 'Hello! I made the Pix for the direct booking ' : 'Olá! Fiz o Pix da reserva direta ') + estado.id + ' (' + ctx.id + ', ' + ctx.ent + ' a ' + ctx.sai + ', ' + reais2(estado.valorPix) + ').';
      var a = el('a', 'btn sun block', t().comprovante); a.href = WA + encodeURIComponent(msg); a.target = '_blank'; a.rel = 'noopener'; box.appendChild(a);
      // 08/12/2026: quem não tem Pix reserva pela plataforma (decisão 30/11: cartão fica fora do site)
      var pl = PLATAFORMAS[ctx.id];
      if (pl) {
        var sp = el('p', 'rs-txt rs-sempix'); sp.appendChild(document.createTextNode(t().semPix + ' '));
        [['Airbnb', pl.airbnb], ['Booking', pl.booking]].filter(function (x) { return x[1]; }).forEach(function (x, i) {
          if (i) sp.appendChild(document.createTextNode(t().ou));
          var lk = el('a', null, x[0]); lk.href = x[1]; lk.target = '_blank'; lk.rel = 'noopener'; sp.appendChild(lk);
        });
        sp.appendChild(document.createTextNode('.')); box.appendChild(sp);
      }
    }

    passo1();
  }

  window.NotteReservaSite = { abrir: abrir };
})();
