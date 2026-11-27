/* Portal del cliente de Proven Solutions.
   Aplicación aparte, a propósito: el navegador del cliente nunca descarga
   el código del portal del equipo. Lo que ve aquí es todo lo que hay. */
(function () {
  'use strict';
  var CFG = window.PORTAL_CONFIG || {};
  var sb = null;

  /* ---------- textos ---------- */
  var T = {
    es: {
      sign_in: 'Entrar', email: 'Correo', pass: 'Contraseña', sign_out: 'Salir',
      welcome: 'Tu proyecto', welcome_p: 'Mira cómo va tu obra, responde lo que falta por escoger y revisa tus pagos.',
      bad_login: 'Correo o contraseña incorrectos.',
      no_project: 'Todavía no hay un proyecto asignado a tu cuenta.',
      no_project_sub: 'Escríbele a Proven Solutions y lo activan.',
      loading: 'Cargando…', err: 'Algo falló al cargar. Recarga la página.',
      progress: 'Avance de la obra', done_of: '{d} de {t} etapas terminadas',
      now: 'Ahora mismo', next: 'Lo que sigue', finished: 'Obra terminada',
      ends: 'Entrega estimada', started: 'Inicio',
      ph_done: 'Terminado', ph_active: 'En proceso', ph_pending: 'Por empezar', ph_blocked: 'Detenido',
      stages: 'Las etapas', show_all: 'Ver todas las etapas', hide_all: 'Ocultar',
      sel_h: 'Lo que falta que escojas', sel_none: 'No hay nada pendiente por escoger',
      sel_g_due: 'PARA DECIDIR AHORA', sel_g_later: 'MÁS ADELANTE EN EL PROYECTO',
      sel_g_done: 'YA DECIDIDO', sel_soon: 'Más adelante',
      sel_none_sub: 'Cuando haya algo que decidir, aparece aquí.',
      sel_due: 'Fecha límite', sel_budget: 'Presupuestado', sel_choose: 'Escoger',
      sel_change: 'Cambiar', sel_your: 'Escogiste', sel_ordered: 'Ya pedido', sel_done: 'Escogido',
      sel_days: 'Quedan {n} días', sel_day1: 'Queda 1 día', sel_today: 'Es hoy',
      sel_late: 'Vencida hace {n} días', sel_late1: 'Vencida hace 1 día',
      sel_installs: 'Se instala el {d}',
      opt_upgrade: 'MEJORA',
      opt_pick: 'Escoger esta', opt_picked: 'Tu elección', opt_see: 'Ver',
      opt_zoom: 'Toca para verla en grande',
      opt_cmp: 'Comparar lado a lado', opt_cmp_sub: 'Toca una foto para verla completa',
      opt_ref: 'Referencia',
      pal_pick: 'Escoger color', pal_change: 'Cambiar', pal_back: 'Atrás',
      pal_sub: 'Toca un color para este espacio.',
      pal_saved: 'Listo, color guardado.',
      opt_undo: 'Deshacer', opt_undone: 'Listo, lo quitamos.',
      set_pick: 'Ver y escoger', set_saved: 'Guardado.',
      set_sub: 'Escoge uno de cada grupo.',
      set_left: 'Falta {n} por escoger.', set_done: 'Listo, los cuatro escogidos.',
      set_prices: 'Precios de Home Depot al 11 de noviembre. El precio final se confirma el día de la compra.',
      opt_none: 'Todavía no hay opciones cargadas', opt_none_sub: 'Proven las está armando. Si ya sabes qué quieres, propónla tú.',
      opt_mine: 'Propuesta tuya', opt_over: '{m} sobre el presupuesto', opt_under: '{m} por debajo',
      opt_own_h: '¿Ninguna te convence?', opt_own_b: 'Proponer la mía',
      opt_own_t: 'Qué quieres', opt_own_t_ph: 'Marca y modelo, o descríbelo',
      opt_own_l: 'Link (si tienes)', opt_own_l_ph: 'https://…',
      opt_own_f: 'Foto (si tienes)', opt_own_send: 'Mandársela a Proven',
      opt_own_note: 'Proven la revisa y te confirma el precio.',
      opt_sent: 'Enviada. Proven ya la ve.', opt_big: 'La foto pesa mucho. Prueba con otra.',
      sel_modal: '¿Qué escogiste?', sel_ph: 'Marca, color, modelo, acabado…',
      sel_help: 'Escribe con el mayor detalle que puedas. Si tienes el link o la referencia, pégala.',
      sel_saved: 'Guardado. Proven ya lo ve.',
      pay_h: 'Tus pagos', pay_paid: 'Pagado', pay_due: 'Pendiente', pay_next: 'Próximo pago',
      pay_on: 'Pagado el {d}', pay_by: 'Para el {d}', pay_none: 'Todavía no hay pagos registrados',
      ph_h: 'Fotos de la obra', ph_none: 'Todavía no hay fotos',
      ph_none_sub: 'Aquí van apareciendo las fotos del avance, día por día.',
      ph_plan: 'Planos', ph_before: 'Antes', ph_during: 'Avance',
      ph_after: 'Terminado', ph_doc: 'Documentos',
      upd_h: 'Avances', upd_none: 'Todavía no hay fotos ni novedades',
      upd_none_sub: 'Aquí van apareciendo las fotos de tu obra.',
      upd_write: 'Escribe un comentario…', upd_send: 'Enviar', upd_you: 'Tú',
      upd_team: 'Proven Solutions', save: 'Guardar', cancel: 'Cancelar', close: 'Cerrar',
      doc_h: 'Tus documentos', doc_none: 'Todavía no hay documentos',
      doc_none_sub: 'Aquí van a aparecer tu contrato, los change orders y tus facturas.',
      doc_open: 'Abrir', doc_sign: 'Leer y firmar', doc_tosign: 'Falta tu firma',
      doc_signed: 'Firmado', doc_signed_on: 'Firmado el {d} por {n}',
      doc_amount: 'Valor', doc_dated: 'Emitido el {d}',
      k_contract: 'Contrato', k_change_order: 'Change order',
      k_invoice: 'Factura', k_receipt: 'Recibo', k_estimate: 'Estimado',
      sign_h: 'Firmar el documento', sign_read: 'Ábrelo y léelo completo antes de firmar.',
      sign_open: 'Abrir el documento', sign_name: 'Tu nombre completo, como aparece en el documento',
      sign_consent: 'Acepto firmar este documento de forma electrónica y recibir mi copia por medios electrónicos. Entiendo que mi firma electrónica tiene el mismo valor legal que una firma a mano.',
      sign_btn: 'Firmar', sign_ok: 'Firmado. Proven ya tiene tu firma.',
      sign_need_name: 'Escribe tu nombre completo.',
      sign_need_consent: 'Marca la casilla para poder firmar.',
      sign_no_pdf: 'El documento todavía no se puede abrir. Escríbele a Proven.',
      sign_keep: 'Después de firmar te queda la copia aquí mismo, con la fecha y la hora.',
    },
    en: {
      sign_in: 'Sign in', email: 'Email', pass: 'Password', sign_out: 'Sign out',
      welcome: 'Your project', welcome_p: 'See how your job is going, answer what still needs choosing, and check your payments.',
      bad_login: 'Wrong email or password.',
      no_project: 'No project is linked to your account yet.',
      no_project_sub: 'Message Proven Solutions and they will set it up.',
      loading: 'Loading…', err: 'Something failed to load. Please reload the page.',
      progress: 'Job progress', done_of: '{d} of {t} stages finished',
      now: 'Right now', next: 'Up next', finished: 'Job finished',
      ends: 'Estimated handover', started: 'Started',
      ph_done: 'Finished', ph_active: 'In progress', ph_pending: 'Not started', ph_blocked: 'On hold',
      stages: 'The stages', show_all: 'See all stages', hide_all: 'Hide',
      sel_h: 'What we need you to choose', sel_none: 'Nothing to choose right now',
      sel_g_due: 'DUE FOR SELECTION', sel_g_later: 'SELECT LATER IN PROJECT',
      sel_g_done: 'ALREADY DECIDED', sel_soon: 'Later',
      sel_none_sub: 'When there is something to decide, it shows up here.',
      sel_due: 'Deadline', sel_budget: 'Budgeted', sel_choose: 'Choose',
      sel_change: 'Change', sel_your: 'You chose', sel_ordered: 'Ordered', sel_done: 'Chosen',
      sel_days: '{n} days left', sel_day1: '1 day left', sel_today: 'Due today',
      sel_late: '{n} days overdue', sel_late1: '1 day overdue',
      sel_installs: 'Installs {d}',
      opt_upgrade: 'UPGRADE',
      opt_pick: 'Choose this', opt_picked: 'Your choice', opt_see: 'View',
      opt_zoom: 'Tap to see it large',
      opt_cmp: 'Compare side by side', opt_cmp_sub: 'Tap a photo to see it full size',
      opt_ref: 'Reference',
      pal_pick: 'Choose color', pal_change: 'Change', pal_back: 'Back',
      pal_sub: 'Tap a color for this space.',
      pal_saved: 'Saved.',
      opt_undo: 'Undo', opt_undone: 'Removed.',
      set_pick: 'See and choose', set_saved: 'Saved.',
      set_sub: 'Pick one from each group.',
      set_left: '{n} still to choose.', set_done: 'All four chosen.',
      set_prices: 'Home Depot prices as of November 11. The final price is confirmed on the day of purchase.',
      opt_none: 'No options loaded yet', opt_none_sub: 'Proven is putting them together. If you already know what you want, suggest it.',
      opt_mine: 'Your suggestion', opt_over: '{m} over budget', opt_under: '{m} under',
      opt_own_h: 'None of these work?', opt_own_b: 'Suggest my own',
      opt_own_t: 'What you want', opt_own_t_ph: 'Brand and model, or describe it',
      opt_own_l: 'Link (if you have one)', opt_own_l_ph: 'https://…',
      opt_own_f: 'Photo (if you have one)', opt_own_send: 'Send it to Proven',
      opt_own_note: 'Proven reviews it and confirms the price.',
      opt_sent: 'Sent. Proven can see it.', opt_big: 'That photo is too large. Try another.',
      sel_modal: 'What did you choose?', sel_ph: 'Brand, color, model, finish…',
      sel_help: 'Be as specific as you can. If you have a link or a reference, paste it.',
      sel_saved: 'Saved. Proven can see it now.',
      pay_h: 'Your payments', pay_paid: 'Paid', pay_due: 'Outstanding', pay_next: 'Next payment',
      pay_on: 'Paid {d}', pay_by: 'Due {d}', pay_none: 'No payments recorded yet',
      ph_h: 'Job photos', ph_none: 'No photos yet',
      ph_none_sub: 'Progress photos will show up here, day by day.',
      ph_plan: 'Plans', ph_before: 'Before', ph_during: 'Progress',
      ph_after: 'Finished', ph_doc: 'Documents',
      upd_h: 'Updates', upd_none: 'No photos or updates yet',
      upd_none_sub: 'Photos of your job will show up here.',
      upd_write: 'Write a comment…', upd_send: 'Send', upd_you: 'You',
      upd_team: 'Proven Solutions', save: 'Save', cancel: 'Cancel', close: 'Close',
      doc_h: 'Your documents', doc_none: 'No documents yet',
      doc_none_sub: 'Your contract, change orders and invoices will show up here.',
      doc_open: 'Open', doc_sign: 'Read and sign', doc_tosign: 'Needs your signature',
      doc_signed: 'Signed', doc_signed_on: 'Signed {d} by {n}',
      doc_amount: 'Amount', doc_dated: 'Issued {d}',
      k_contract: 'Contract', k_change_order: 'Change order',
      k_invoice: 'Invoice', k_receipt: 'Receipt', k_estimate: 'Estimate',
      sign_h: 'Sign the document', sign_read: 'Open it and read it in full before signing.',
      sign_open: 'Open the document', sign_name: 'Your full legal name, as it appears on the document',
      sign_consent: 'I agree to sign this document electronically and to receive my copy electronically. I understand my electronic signature has the same legal effect as a handwritten one.',
      sign_btn: 'Sign', sign_ok: 'Signed. Proven has your signature.',
      sign_need_name: 'Type your full name.',
      sign_need_consent: 'Check the box to sign.',
      sign_no_pdf: 'This document cannot be opened yet. Message Proven.',
      sign_keep: 'After you sign, your copy stays right here, with the date and time.',
    }
  };
  /* Client portal policy: English first. Spanish only after an explicit ES choice.
     Previous stored Spanish preference is ignored for the client-facing site. */
  var lang = 'en';
  function t(k, v) {
    var s = (T[lang] && T[lang][k]) || T.es[k] || k;
    if (v) Object.keys(v).forEach(function (n) { s = s.split('{' + n + '}').join(v[n]); });
    return s;
  }
  var loc = function () { return lang === 'en' ? 'en-US' : 'es-CO'; };

  /* ---------- utilidades de DOM ---------- */
  function h(tag, attrs) {
    var el = document.createElement(tag), late = [];
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') el.className = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (k === 'value' || k === 'checked' || k === 'disabled') late.push([k, v]);
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    late.forEach(function (p) { el[p[0]] = p[1]; });
    return el;
  }
  /* Negrita con **texto** dentro de las notas. Se arma con nodos de texto,
     nunca con innerHTML: lo que venga de la base no puede inyectar nada. */
  function rich(str) {
    var parts = String(str == null ? '' : str).split('**'), out = [];
    for (var i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      out.push(i % 2 ? h('strong', null, parts[i]) : document.createTextNode(parts[i]));
    }
    return out;
  }
  function add(el, k) {
    if (k == null || k === false) return;                       /* null NO se imprime */
    if (Array.isArray(k)) return k.forEach(function (x) { add(el, x); });
    el.appendChild(k.nodeType ? k : document.createTextNode(String(k)));
  }
  function fill(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
    for (var i = 1; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  /* El contenido vive en español en la base. Si hay versión en inglés y el
     cliente está en inglés, se usa esa. Si no hay, se cae al español: mejor
     una palabra en español que un espacio en blanco. */
  function L(row, field) {
    if (lang === 'en') {
      var en = row && row[field + '_en'];
      if (en && String(en).trim()) return clientEnglish(en);
      /* Missing translations must never silently fall back to Spanish. */
      if (field === 'choice') return translateChoice((row || {}).choice || '');
      return 'Translation pending';
    }
    return row ? row[field] : '';
  }
  function clientEnglish(value) {
    const s = String(value == null ? '' : value);
    const spanish = /(?:[áéíóúñ]|\b(?:pendiente|comprado|terminado|jornada|instalar|instalación|repisas|ducha|baño|escombros|gabinetes|lijado|molduras|entrega|esquina|seleccionado|ventilador|lavamanos|materiales|revisión|aprobación)\b)/i;
    if (lang === 'en' && spanish.test(s)) {
      console.warn('Client content awaiting English translation');
      return 'Translation pending';
    }
    return s;
  }
  function translateChoice(value) {
    return String(value || '')
      .replace(/Fregadero fireclay/gi, 'Fireclay sink')
      .replace(/Manija níquel satinado/gi, 'Satin nickel door handle')
      .replace(/Puerta corrediza níquel/gi, 'Nickel sliding shower door')
      .replace(/Vinyl mármol gris/gi, 'Gray marble vinyl')
      .replace(/Ventilador Sofucor blanco y madera/gi, 'Sofucor white and wood ceiling fan')
      .replace(/Rejilla dorada trébol/gi, 'Gold cloverleaf grille')
      .replace(/Mejora ·/gi, 'Upgrade ·')
      .replace(/Aplique negro/gi, 'Black wall sconce');
  }

  /* La foto del celular pesa 4 MB. Se encoge antes de subirla: el cliente
     está en la calle con datos, no en una oficina. */
  function shrink(file, max, q) {
    if (!file || !/^image\//.test(file.type)) return Promise.resolve(file);
    return new Promise(function (ok) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var sc = Math.min(1, max / Math.max(img.width, img.height));
        if (sc >= 1) { URL.revokeObjectURL(url); return ok(file); }
        var c = document.createElement('canvas');
        c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(function (b) {
          URL.revokeObjectURL(url);
          ok(b ? new File([b], file.name, { type: 'image/jpeg' }) : file);
        }, 'image/jpeg', q);
      };
      img.onerror = function () { URL.revokeObjectURL(url); ok(file); };
      img.src = url;
    });
  }

  var app = function () { return document.getElementById('app'); };
  var money = function (n) { return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(n) || 0); };
  function fDate(d, o) {
    try { return new Intl.DateTimeFormat(loc(), o || { month: 'long', day: 'numeric' }).format(new Date(d)); }
    catch (e) { return String(d); }
  }
  var dayOf = function (s) { return new Date(String(s) + 'T12:00:00'); };
  function daysTo(s) {
    var a = new Date(); a.setHours(0, 0, 0, 0);
    var b = dayOf(s); b.setHours(0, 0, 0, 0);
    return Math.round((b - a) / 864e5);
  }
  var spin = function () { return h('div', { class: 'spin', role: 'status', 'aria-label': t('loading') }); };
  function toast(msg, bad) {
    var e = h('div', { class: 'toast' + (bad ? ' bad' : ''), role: 'status' }, msg);
    document.body.appendChild(e);
    setTimeout(function () { e.classList.add('out'); setTimeout(function () { e.remove(); }, 400); }, 2600);
  }
  function ring(pct) {
    var s = 92, r = (s - 10) / 2, c = 2 * Math.PI * r;
    var e = h('span', { class: 'ring', 'aria-label': pct + '%' });
    e.innerHTML = '<svg viewBox="0 0 ' + s + ' ' + s + '" width="' + s + '" height="' + s + '">'
      + '<circle cx="' + s / 2 + '" cy="' + s / 2 + '" r="' + r + '" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="7"/>'
      + '<circle cx="' + s / 2 + '" cy="' + s / 2 + '" r="' + r + '" fill="none" stroke="#C9A84C" stroke-width="7" stroke-linecap="round"'
      + ' stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - pct / 100)).toFixed(1)
      + '" transform="rotate(-90 ' + s / 2 + ' ' + s / 2 + ')"/>'
      + '<text x="50%" y="50%" text-anchor="middle" dy="0.35em" font-size="26" font-weight="800" fill="#fff">' + pct + '%</text></svg>';
    return e;
  }
  function langToggle() {
    /* Client portal is English-only; employee portal keeps its own language settings. */
    lang = 'en';
    return h('div', { class: 'lang' }, h('span', { class: 'on', 'aria-label': 'English' }, 'EN'));
  }
  function modal(title, body) {
    var box = h('div', { class: 'mbox', role: 'dialog', 'aria-modal': 'true', 'aria-label': title });
    var back = h('div', { class: 'mback', onclick: function (e) { if (e.target === back) close(); } },
      h('div', { class: 'mcard' },
        h('div', { class: 'mhead' }, h('b', null, title),
          h('button', { class: 'x', type: 'button', 'aria-label': t('close'), onclick: function () { close(); } }, '×')),
        fill(box, body)));
    function close() { back.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', esc);
    document.body.appendChild(back);
    var f = back.querySelector('input,textarea,button');
    if (f) f.focus();
    return { close: close };
  }
  /* La foto de una opción, en grande.
     Una muestra de baldosa se entiende en una miniatura. Un render de la
     cocina no: en 84 píxeles no se ve si hay spice rack o no, que es
     justamente lo que se está decidiendo. Tocar la foto la abre completa. */
  function bigPhoto(src, alt) {
    var back = h('div', { class: 'phback', onclick: function () { close(); } },
      h('button', { class: 'x', type: 'button', 'aria-label': t('close') }, '×'),
      h('img', { class: 'bigph', src: src, alt: alt || '' }));
    function close() { back.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', esc);
    document.body.appendChild(back);
  }

  function busy(btn, on) {
    if (!btn) return;
    btn.disabled = !!on;
    btn.classList.toggle('busy', !!on);
  }

  /* ---------- entrada ---------- */
  function authScreen(msg) {
    var email = h('input', { type: 'email', required: true, autocomplete: 'username', placeholder: 'tu@correo.com' });
    var pass = h('input', { type: 'password', required: true, autocomplete: 'current-password' });
    var err = h('p', { class: 'err', role: 'alert' }, msg || '');
    var btn = h('button', { class: 'btn', type: 'submit' }, t('sign_in'));
    var form = h('form', { class: 'frm', onsubmit: function (e) {
      e.preventDefault(); fill(err); busy(btn, true);
      sb.auth.signInWithPassword({ email: email.value.trim(), password: pass.value })
        .then(function (r) {
          busy(btn, false);
          if (r.error) { fill(err, t('bad_login')); return; }
          start();
        })
        .catch(function () { busy(btn, false); fill(err, t('bad_login')); });
    } },
      h('label', { class: 'fld' }, h('span', null, t('email')), email),
      h('label', { class: 'fld' }, h('span', null, t('pass')), pass),
      err, btn);

    fill(app(), h('div', { class: 'auth' },
      h('div', { class: 'brand' },
        h('img', { src: 'logo-blanco.png', alt: 'Proven Solutions', class: 'logo' }),
        h('h1', null, t('welcome')),
        h('p', null, t('welcome_p'))),
      h('div', { class: 'acard' }, h('div', { class: 'atop' }, langToggle()), form)));
  }

  /* ---------- pantalla principal ---------- */
  function shell(project) {
    var main = h('main');
    fill(app(),
      h('header', { class: 'top' },
        h('div', { class: 'topin' },
          h('img', { src: 'logo-blanco.png', alt: 'Proven Solutions', class: 'tlogo' }),
          h('div', { class: 'tr' }, langToggle(),
            h('button', { class: 'lnk', type: 'button', onclick: function () {
              sb.auth.signOut().then(function () { start(); });
            } }, t('sign_out'))))),
      main);
    return main;
  }

  function phaseChip(st) {
    var cls = st === 'done' ? 'ok' : st === 'active' ? 'gold' : st === 'blocked' ? 'bad' : 'mut';
    return h('span', { class: 'chip ' + cls }, t('ph_' + st));
  }

  function dueLabel(due) {
    var n = daysTo(due);
    if (n < 0) return { txt: n === -1 ? t('sel_late1') : t('sel_late', { n: -n }), hot: true };
    if (n === 0) return { txt: t('sel_today'), hot: true };
    if (n === 1) return { txt: t('sel_day1'), hot: true };
    return { txt: t('sel_days', { n: n }), hot: n <= 7 };
  }

  /* --- D37: paquetes ponderados y calendario. Puntos solo en portal interno. ---
     Las filas legacy y las subtareas no participan dos veces del avance. */
  function modelPoints(items) {
    var arr = items.filter(function (x) { return String(x.notes || '').indexOf('PUBLIC_PROGRESS_V1|') === 0; })
      .sort(function (a, b) { return Number(a.sort || 0) - Number(b.sort || 0); });
    return arr.map(function (x) {
      var m = {};
      try { m = JSON.parse(String(x.notes).slice('PUBLIC_PROGRESS_V1|'.length)); } catch (e) {}
      return { row: x, pct: Number(m.pct || 0), overall: Number(m.overall_pct || 0),
        provisional: !!m.provisional, subscopes: m.subscopes || [] };
    });
  }
  function modelDays(items) {
    return items.filter(function (x) { return String(x.notes || '').indexOf('SCHEDULE_V1|') === 0; })
      .map(function (x) {
        var m = {}; try { m = JSON.parse(String(x.notes).slice('SCHEDULE_V1|'.length)); } catch (e) {}
        return { row: x, info: m };
      }).sort(function (a,b) { return String(a.info.date).localeCompare(String(b.info.date)); });
  }
  function heroCard(project, phases) {
    var packages = modelPoints(phases);
    var pct = packages.length ? packages[0].overall : 0;
    var complete = packages.filter(function(p) { return p.pct === 100; }).length;
    if (!packages.length) {
      return h('section', { class:'hero' }, h('h2', null, project.name),
        h('p', null, project.address || ''), h('small', null, t('progress')),
        h('b', null, (project.pct_manual || 0) + '%'));
    }
    var active = packages.find(function (p) { return p.pct > 0 && p.pct < 100; });
    return h('section', { class: 'hero' },
      h('div', { class:'hl' }, h('h2', null, project.name),
        project.address ? h('p', {class:'addr'}, project.address) : null,
        h('div', {class:'hrow'},
          h('div', null, h('small',null, lang === 'en' ? 'Estimated project progress' : 'Avance estimado del proyecto'),
            h('b',null,pct + '%')),
          h('div',null,h('small',null,lang === 'en' ? 'Work packages' : 'Paquetes de trabajo'),
            h('b',null,complete + ' / ' + packages.length)),
          project.ends_on ? h('div',null,h('small',null,t('ends')),h('b',null,fDate(dayOf(project.ends_on)))) : null)),
      h('div', {class:'hr'},ring(pct)),
      h('div', {class:'hnow'},
        h('div',{class:'nowit on'},h('small',null,lang === 'en' ? 'Progress model' : 'Modelo de avance'),
          h('b',null,lang === 'en' ? 'Provisional weighting · Nov 27' : 'Ponderación provisional · 27 nov')),
        active ? h('div',{class:'nowit'},h('small',null,t('now')),h('b',null,L(active.row,'title'))) : null));
  }
  function stagesCard(phases) {
    var packages = modelPoints(phases);
    if (!packages.length) return null;
    var rows = packages.map(function (p) {
      var pct = p.pct;
      var lines = p.subscopes.map(function (a) {
        var sp = Number(a.pct || 0);
        return h('div',{style:'display:flex;gap:9px;justify-content:space-between;margin:6px 0;font-size:12px'},
          h('span',null,a.title_en || a.title),h('b',null,sp+'%'));
      });
      return h('div',{class:'stg',style:'display:block;padding:12px 0'},
        h('div',{style:'display:flex;justify-content:space-between;gap:12px;align-items:center'},
          h('b',null,L(p.row,'title').replace(/^D37PUBLIC\s*\|\s*/,'')),
          h('b',null,pct + '%')),
        h('div',{style:'height:6px;background:#e6e9eb;border-radius:9px;margin:7px 0;overflow:hidden'},
          h('div',{style:'background:#af8734;height:100%;width:'+pct+'%'})),
        p.row.notes_en ? h('p',{class:'mut sm',style:'margin:4px 0 8px'},p.row.notes_en):null,
        h('div',{style:'padding-left:7px'},lines));
    });
    var content=h('div',{class:'stages',hidden:true},rows);
    var open=false;
    var btn=h('button',{class:'lnk wide',type:'button',onclick:function(){
      open=!open;content.hidden=!open;btn.textContent=open?t('hide_all'):t('show_all');
    }},t('show_all'));
    return h('section',{class:'card'},h('h3',null,lang==='en'?'Work by scope':'Avance por partida'),btn,content);
  }
  function scheduleCard(phases) {
    var days=modelDays(phases);
    if(!days.length)return null;
    var content=h('div',{hidden:true},days.map(function(d){
      return h('div',{class:'stg',style:'display:block;padding:10px 0'},
        h('b',null,fDate(dayOf(d.info.date),{weekday:'short',month:'short',day:'numeric'})),
        h('p',{style:'margin:5px 0'},lang==='en'?d.info.tasks_en:d.info.tasks),
        h('small',{class:'mut'},(lang==='en'?'Team: ':'Equipo: ')+(lang==='en'?d.info.owner_en:d.info.owner)),
        h('p',{class:'mut sm',style:'margin:3px 0'},(lang==='en'?'Depends on: ':'Depende de: ')+(lang==='en'?d.info.dependency_en:d.info.dependency)),
        h('small',{class:'mut'},d.info.certainty==='proposed'?(lang==='en'?'Proposed schedule':'Fecha propuesta'):(lang==='en'?'Target day':'Día objetivo confirmado')));
    }));
    var open=false;
    var btn=h('button',{class:'lnk wide',type:'button',onclick:function(){
      open=!open;content.hidden=!open;btn.textContent=open?t('hide_all'):t('show_all');
    }},t('show_all'));
    return h('section',{class:'card'},h('h3',null,lang==='en'?'Day-by-day work plan · Nov 30–Dec 18':'Plan día por día · 30 nov–18 dic'),btn,content);
  }

  /* --- selecciones --- */
  /* --- cartas de color ---
     Una carta de 61 colores no cabe como opciones una por una: serían 61
     tarjetas por cuarto, siete veces. Entonces la opción es el CUARTO y la
     carta se abre encima, como el muestrario de carton que uno lleva a la
     obra. El color escogido se guarda en la opción, no en la selección,
     porque aquí hay siete respuestas y no una. */
  var PALETA_BEHR = [{g:'Whites',c:[['Ultra Pure White','UPW','#F8F9F3'],['Sleek White','OR-W15','#FAF6E9'],['White Veil','OR-W14','#F7F1E3'],['Linen White','70','#F7EDD8'],['Cotton Sheets','RD-W15','#F7EBDD'],['Polar Bear','75','#F5F4EC'],['Simply White','BWC-01','#F5F1E4'],['Whisper White','HDC-MD-08','#F4F3EA'],['Bit of Sugar','PR-W14','#F4F2EC'],['Palais White','GR-W15','#F4F0E5'],['Delicate Lace','PPU5-11','#F3E6D4'],['Cottage White','13','#F3E9D6'],['New House White','RD-W10','#F1EDE7'],['Swiss Coffee','12','#F1EDE0'],['Bakery Box','BL-W09','#F0F4F2'],['Frost','57','#EFF0EC'],['Silky White','PPU7-12','#EEEBE2'],['White','52','#EBEBE6'],['Navajo White','22','#EBDEC4'],['Cameo White','MQ3-32','#EBE8E2'],['Vibrant White','BWC-12','#EAEDEB'],['Smoky White','BWC-13','#E9E4DA'],['Antique White','23','#E8DDCA'],['Off White','73','#E7E2D2'],['White Mocha','OR-W11','#E7DCCC'],['Swirling Water','PR-W10','#E6E9E9'],['Painter\'s White','PPU18-08','#E5E2DA'],['Cotton Knit','PPU7-11','#E5DFD2'],['Winds Breath','GR-W06','#E0E1DA'],['Silver Ash','GR-W11','#DDDBD0'],['Spanish Sand','OR-W07','#DCD0BD']]},{g:'Light greys',c:[['Silver Feather','BWC-29','#DBDCD3'],['Drizzle','PPU26-14','#D9DCDB'],['Gray View','DC-014','#D3D1C8'],['Platinum','PPU26-11','#D1D4D1'],['White Metal','N520-1','#D1D1CF'],['Chic Gray','PPU26-10','#CFCCC5'],['Dolphin Fin','790C-3','#CCCAC1'],['Silver Bullet','N520-2','#C5C5C3'],['Natural Gray','PPU18-10','#C4C0BB'],['Grey Mist','HDC-CT-21','#BDB6AB'],['Classic Silver','PPU18-11','#B9B9B4'],['Lunar Surface','N460-3','#B6B9B6'],['Flannel Gray','N520-3','#AEADAC'],['Tin Foil','N500-3','#ACB0B0'],['Elemental Gray','PPU26-06','#A0A09F']]},{g:'Warm neutrals',c:[['Roman Plaster','PPU7-10','#DDD2BF'],['Loft Light','MQ3-09','#DCCAB7'],['Plateau','PPU4-08','#DBC4AA'],['Dove','HDC-MD-21','#D9D4CB'],['Baja','PPU7-08','#D2C1A8'],['Wheat Bread','720C-3','#CDC4B7'],['Sculptor Clay','PPU5-08','#CCC3B4'],['Creamy Mushroom','PPU5-13','#CABDAE'],['Basswood','MQ2-46','#C9B196'],['Riviera Beach','PPU7-07','#C0AE96'],['Smokestack','N220-3','#BEB2A5'],['Perfect Taupe','PPU18-13','#B6ACA0'],['Midtown','MQ2-47','#B5A18A'],['Rustic Taupe','N200-4','#A69C91'],['Fashion Gray','PPU18-15','#A29C94']]}];
  var PALETAS = { 'behr-light': PALETA_BEHR };

  /* --- electrodomésticos ---
     Dos acabados, y dentro de cada uno cuatro grupos con dos opciones.
     El cliente escoge uno por grupo, no uno entre ocho.

     g = grupo (va en lo que se guarda, por eso corto), h = título visible,
     n = modelo, d = la línea chica, p = precio de hoy, u = link.
     Precios de Home Depot del 11 de noviembre de 2026. */
  var SETS = {
    'app-white': [
      { g: 'Fridge', h: 'Refrigerator', o: [
        { n: 'Whirlpool WRS321SDHW', d: '21.4 cu ft side-by-side · 32¾" wide · water and ice in the door',
          p: 1649, u: 'https://www.homedepot.com/p/Whirlpool-21-4-cu-ft-Side-by-Side-Refrigerator-in-White-WRS321SDHW/302895657' },
        { n: 'GE GSS23GGPWW', d: '23.0 cu ft side-by-side · 32¾" wide · water and ice in the door',
          p: 1899, u: 'https://www.homedepot.com/p/318378035' } ] },
      { g: 'Range', h: 'Range (gas)', o: [
        { n: 'Frigidaire FCRG3052BW', d: '30" · 5 burners · Quick Boil',
          p: 799, u: 'https://www.homedepot.com/p/Frigidaire-30-in-5-Burner-Freestanding-Gas-Range-in-White-with-Quick-Boil-and-Even-Baking-Technology-FCRG3052BW/341304657' },
        { n: 'GE JGBS66DEKWW', d: '30" · 5.0 cu ft · comes with a griddle',
          p: 829, u: 'https://www.homedepot.com/p/GE-30-in-5-0-cu-ft-Freestanding-Gas-Range-in-White-with-Griddle-JGBS66DEKWW/206943089' } ] },
      { g: 'Microwave', h: 'Microwave (over the range)', o: [
        { n: 'Frigidaire FMOS1846BW', d: '30" · 1.8 cu ft · 300 CFM vent',
          p: 299, u: 'https://www.homedepot.com/p/Frigidaire-30-in-Width-1-8-cu-ft-1000-Watt-Over-the-Range-Microwave-with-Charcoal-Filter-300-CFM-in-White-FMOS1846BW/322177968' },
        { n: 'GE JVM3160DFWW', d: '30" · 1.6 cu ft',
          p: 239, u: 'https://www.homedepot.com/p/GE-1-6-cu-ft-Over-the-Range-Microwave-in-White-JVM3160DFWW/204394353' } ] },
      { g: 'Dishwasher', h: 'Dishwasher', o: [
        { n: 'Frigidaire FDPC4314AW', d: '24" built-in · tall tub · DishSense',
          p: 399, u: 'https://www.homedepot.com/p/Frigidaire-24-in-Front-Control-Built-In-Tall-Tub-Dishwasher-in-White-with-4-cycles-and-DishSense-Sensor-Technology-FDPC4314AW/326273930' },
        { n: 'Whirlpool WDF341PAPW', d: '24" built-in · tall tub · 4 cycles',
          p: 429, u: 'https://www.homedepot.com/p/Whirlpool-24-in-Front-Built-In-Tall-Tub-Dishwasher-in-White-with-4-Cycles-WDF341PAPW/326601442' } ] }
    ],
    'app-ss': [
      { g: 'Fridge', h: 'Refrigerator', o: [
        { n: 'Whirlpool WRS321SDHZ', d: '21.4 cu ft side-by-side · 32¾" wide · fingerprint resistant',
          p: 1499, u: 'https://www.homedepot.com/p/Whirlpool-21-4-cu-ft-Side-by-Side-Refrigerator-in-Fingerprint-Resistant-Stainless-Finish-WRS321SDHZ/302786603' },
        { n: 'GE GSS23GYPFS', d: '23.0 cu ft side-by-side · 32¾" wide · fingerprint resistant',
          p: 1799, u: 'https://www.homedepot.com/p/GE-23-0-cu-ft-Side-by-Side-Refrigerator-in-Fingerprint-Resistant-Stainless-Steel-Standard-Depth-GSS23GYPFS/317987122' } ] },
      { g: 'Range', h: 'Range (gas)', o: [
        { n: 'Frigidaire FCRG3052BS', d: '30" · 5 burners · Quick Boil',
          p: 749, u: 'https://www.homedepot.com/p/Frigidaire-30-in-5-Burner-Freestanding-Gas-Range-in-Stainless-Steel-with-Quick-Boil-and-Even-Baking-Technology-FCRG3052BS/341304656' },
        { n: 'GE JGBS66REKSS', d: '30" · 5.0 cu ft · comes with a griddle',
          p: 799, u: 'https://www.homedepot.com/p/GE-30-in-5-0-cu-ft-Freestanding-Gas-Range-in-Stainless-Steel-with-Griddle-30-in-5-0-cu-ft-Freestan-JGBS66REKSS/206943135' } ] },
      { g: 'Microwave', h: 'Microwave (over the range)', o: [
        { n: 'Whirlpool WMH31017HS', d: '30" · 1.7 cu ft · touch controls',
          p: 239, u: 'https://www.homedepot.com/p/Whirlpool-1-7-cu-ft-Over-the-Range-Microwave-in-Stainless-Steel-with-Electronic-Touch-Controls-WMH31017HS/302264764' },
        { n: 'Frigidaire FMOS1846BS', d: '30" · 1.8 cu ft · 300 CFM vent',
          p: 299, u: 'https://www.homedepot.com/p/Frigidaire-1-8-Cu-Ft-Over-The-Range-Microwave-in-Stainless-Steel-FMOS1846BS/322177903' } ] },
      { g: 'Dishwasher', h: 'Dishwasher', o: [
        { n: 'Frigidaire FDPC4314AS', d: '24" built-in · tall tub · DishSense',
          p: 399, u: 'https://www.homedepot.com/p/Frigidaire-24-in-Front-Control-Built-In-Tall-Tub-Dishwasher-in-Stainless-Steel-with-4-cycles-and-DishSense-Sensor-Technology-FDPC4314AS/326273819' },
        { n: 'Whirlpool WDF341PAPM', d: '24" built-in · tall tub · 57 dBA',
          p: 429, u: 'https://www.homedepot.com/p/Whirlpool-24-in-Front-Built-In-Tall-Tub-57-dBA-Dishwasher-in-Stainless-Steel-with-4-Cycles-WDF341PAPM/326522572' } ] }
    ]
  };

  function selectionsCard(sels, opts, urls, reload) {
    /* Una selección está lista para decidir solo cuando ya tiene opciones cargadas.
       Sin opciones el cliente no puede escoger nada: eso no es un pendiente suyo,
       es un pendiente nuestro, y va en "más adelante" hasta que le subamos las opciones. */
    /* Una foto de referencia -el antes, un detalle- no es algo que el
       cliente pueda escoger. Si una seleccion solo tiene referencias,
       todavia no hay nada que decidir. */
    function pickable(o) { return !o.reference; }
    function hasOpts(s) { return (opts[s.id] || []).filter(pickable).length > 0; }
    var dueNow = sels.filter(function (s) { return s.status === 'pending' && hasOpts(s); });
    var later  = sels.filter(function (s) { return s.status === 'pending' && !hasOpts(s); });
    var done   = sels.filter(function (s) { return s.status !== 'pending'; });

    /* El cliente ya no escribe a ciegas: ve las opciones con foto, link y precio.
       Si ninguna sirve, propone la suya y Proven le pone precio después. */
    function askFor(s) {
      var mine = (opts[s.id] || []).slice().sort(function (a, b) { return (a.sort || 0) - (b.sort || 0); });
      var box = h('div');

      function priceTag(o) {
        if (o.price == null) return null;
        var bits = [h('b', null, money(o.price))];
        if (s.allowance != null) {
          var d = Number(o.price) - Number(s.allowance);
          if (Math.abs(d) >= 1) {
            bits.push(h('span', { class: 'chip ' + (d > 0 ? 'bad' : 'ok') },
              d > 0 ? t('opt_over', { m: money(d) }) : t('opt_under', { m: money(-d) })));
          }
        }
        return h('div', { class: 'oprice' }, bits);
      }

      /* Escoger una opción. Se usa desde la lista y desde el comparador, así
         que vive aparte: si se escoge desde el comparador hay que cerrar las
         dos capas, no solo la de arriba. */
      function pick(o, btn, extraClose) {
        busy(btn, true);
        sb.rpc('client_pick_option', { p_option: o.id }).then(function (r) {
          if (r.error) { busy(btn, false); toast(r.error.message || t('err'), true); return; }
          if (extraClose) extraClose();
          m.close(); toast(t('sel_saved')); reload();
        });
      }

      /* Deshacer. Una decisión que no se puede soltar deja de ser una
         decisión: el cliente deja de tocar el portal por miedo a
         equivocarse. Lo único que no se deshace desde aquí es lo que ya
         se pidió, porque el material ya se compró. */
      var cerrado = s.status === 'ordered';

      function desescoger(btn) {
        busy(btn, true);
        sb.rpc('client_unpick_option', { p_sel: s.id }).then(function (r) {
          if (r.error) { busy(btn, false); toast(r.error.message || t('err'), true); return; }
          m.close(); toast(t('opt_undone')); reload();
        });
      }

      function borrarChoice(o, btn, linea) {
        busy(btn, true);
        sb.rpc('client_set_option_choice', {
          p_option: o.id, p_choice: linea == null ? '' : linea
        }).then(function (r) {
          if (r.error) { busy(btn, false); toast(r.error.message || t('err'), true); return; }
          m.close(); toast(t('opt_undone')); reload();
        });
      }

      function card(o) {
        var picked = s.chosen_option_id === o.id;
        /* "extra" es el sobrecosto en palabras: '+$303 per door'. Va aparte del
           precio porque no es lo que cuesta la opción, es lo que cuesta DE MÁS,
           y confundir las dos cosas delante del cliente sale caro. */
        var up = !!(o.extra && String(o.extra).trim());
        return h('div', { class: 'opt' + (picked ? ' on' : '') + (up ? ' up' : '') },
          (o.photo_path && urls[o.photo_path] && !o.palette)
            ? h('img', { class: 'oph zoom', src: urls[o.photo_path], alt: L(o, 'title'),
                loading: 'lazy', tabindex: '0', role: 'button', title: t('opt_zoom'),
                onclick: function () { bigPhoto(urls[o.photo_path], L(o, 'title')); },
                onkeydown: function (e) {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault(); bigPhoto(urls[o.photo_path], L(o, 'title'));
                  }
                } })
            /* Un cuarto no tiene foto que mostrar: el color se ve en la
               carta. El hueco rayado del "sin foto" solo ocupa espacio. */
            : o.palette ? null
            : h('div', { class: 'oph none' }),
          h('div', { class: 'ob' },
            up ? h('span', { class: 'chip bad up' }, t('opt_upgrade')) : null,
            h('b', null, L(o, 'title')),
            o.from_client ? h('span', { class: 'chip gold' }, t('opt_mine')) : null,
            up ? h('div', { class: 'oextra' }, clientEnglish(o.extra)) : null,
            o.note ? h('small', null, rich(clientEnglish(o.note))) : null,
            priceTag(o),
            o.palette && o.choice
              ? h('div', { class: 'ochoice' },
                  /* El cuadrito de color solo tiene sentido si lo que se
                     escogió ES un color. Un refrigerador no tiene swatch. */
                  SETS[o.palette] ? null
                    : h('span', { class: 'osw', style: 'background:' + (hexDe(o.palette, o.choice) || '#ccc') }),
                  h('span', null, o.choice))
              : null,
            h('div', { class: 'oact' },
              o.link ? h('a', { class: 'lnk', href: o.link, target: '_blank', rel: 'noopener noreferrer' }, t('opt_see')) : null,
              /* Una opción con carta no se escoge: se le escoge un color
                 adentro. El botón abre la carta, no decide nada todavía. */
              o.palette ? [
                  h('button', { class: 'btn sm' + (o.choice ? ' ghost' : ''), type: 'button',
                    onclick: function () {
                      if (SETS[o.palette]) abrirSet(o); else abrirCarta(o);
                    } },
                    o.choice ? t('pal_change') : (SETS[o.palette] ? t('set_pick') : t('pal_pick'))),
                  (o.choice && !cerrado)
                    ? h('button', { class: 'btn sm ghost', type: 'button', onclick: function (e) {
                        borrarChoice(o, e.currentTarget);
                      } }, t('opt_undo'))
                    : null ]
                : o.reference ? h('span', { class: 'chip mut' }, t('opt_ref'))
                : picked ? [
                    h('span', { class: 'chip ok' }, t('opt_picked')),
                    cerrado ? null
                      : h('button', { class: 'btn sm ghost', type: 'button', onclick: function (e) {
                          desescoger(e.currentTarget);
                        } }, t('opt_undo')) ]
                : h('button', { class: 'btn sm', type: 'button', onclick: function (e) {
                    pick(o, e.currentTarget);
                  } }, t('opt_pick')))));
      }

      function hexDe(pal, nombre) {
        var grupos = PALETAS[pal] || [];
        for (var i = 0; i < grupos.length; i++) {
          for (var j = 0; j < grupos[i].c.length; j++) {
            var c = grupos[i].c[j];
            if (nombre === c[0] + ' ' + c[1] || nombre === c[0]) return c[2];
          }
        }
        return null;
      }

      /* La carta se abre encima de la lista de cuartos: se escoge, o se
         vuelve atrás sin tocar nada, o se cierra todo. */
      function abrirCarta(o) {
        var grupos = PALETAS[o.palette] || [];
        function cerrar() { back.remove(); document.removeEventListener('keydown', esc); }
        function esc(e) { if (e.key === 'Escape') cerrar(); }

        function chip(c) {
          var mio = o.choice === c[0] + ' ' + c[1];
          return h('button', {
            class: 'pchip' + (mio ? ' on' : ''), type: 'button',
            'aria-pressed': mio ? 'true' : 'false',
            onclick: function (e) {
              var b = e.currentTarget;
              busy(b, true);
              sb.rpc('client_set_option_choice', {
                p_option: o.id, p_choice: c[0] + ' ' + c[1]
              }).then(function (r) {
                if (r.error) { busy(b, false); toast(r.error.message || t('err'), true); return; }
                cerrar(); m.close(); toast(t('pal_saved')); reload();
              });
            }
          },
            h('span', { class: 'psw', style: 'background:' + c[2] }),
            h('span', { class: 'pnm' }, c[0]),
            h('span', { class: 'pcd' }, c[1]));
        }

        var back = h('div', { class: 'cmpback', onclick: function (e) { if (e.target === back) cerrar(); } },
          h('div', { class: 'cmpbox palbox', role: 'dialog', 'aria-modal': 'true' },
            h('div', { class: 'cmph' },
              h('div', null, h('b', null, L(o, 'title')), h('small', null, t('pal_sub'))),
              h('button', { class: 'x', type: 'button', 'aria-label': t('close'), onclick: cerrar }, '×')),
            h('div', { class: 'palbody' }, grupos.map(function (g) {
              return h('div', { class: 'palgrp' },
                h('h5', null, g.g),
                h('div', { class: 'palgrid' }, g.c.map(chip)));
            })),
            h('div', { class: 'palfoot' },
              h('button', { class: 'btn ghost sm', type: 'button', onclick: cerrar }, t('pal_back')))));

        document.addEventListener('keydown', esc);
        document.body.appendChild(back);
      }

      /* --- la carta de electrodomésticos ---
         Son cuatro decisiones dentro de una sola opción, así que la carta
         no se cierra al escoger: se queda abierta hasta que el cliente
         termine los cuatro grupos. Lo escogido se guarda como una sola
         línea, "Fridge: X · Range: Y · …", porque eso es lo que la obra
         necesita leer después. */
      function partes(txt) {
        var m = {};
        String(txt || '').split(' · ').forEach(function (p) {
          var i = p.indexOf(': ');
          if (i > 0) m[p.slice(0, i)] = p.slice(i + 2);
        });
        return m;
      }

      function abrirSet(o) {
        var grupos = SETS[o.palette] || [];
        var sel = partes(o.choice);
        var body = h('div', { class: 'palbody' });

        function cerrar() {
          back.remove(); document.removeEventListener('keydown', esc);
          /* Recargar al salir y no en cada clic: si no, la lista de abajo
             se rearma debajo de la carta abierta. */
          m.close(); reload();
        }
        function esc(e) { if (e.key === 'Escape') cerrar(); }

        function linea() {
          return grupos.map(function (g) {
            return sel[g.g] ? g.g + ': ' + sel[g.g] : null;
          }).filter(Boolean).join(' · ');
        }

        function tarjeta(g, a) {
          var mio = sel[g.g] === a.n;
          return h('div', { class: 'setopt' + (mio ? ' on' : '') },
            h('div', { class: 'ob' },
              h('b', null, a.n),
              h('small', null, a.d),
              h('div', { class: 'oprice' }, h('b', null, money(a.p))),
              h('div', { class: 'oact' },
                h('a', { class: 'lnk', href: a.u, target: '_blank', rel: 'noopener noreferrer' }, t('opt_see')),
                mio ? [
                    h('span', { class: 'chip ok' }, t('opt_picked')),
                    h('button', { class: 'btn sm ghost', type: 'button', onclick: function (e) {
                      var b = e.currentTarget;
                      busy(b, true);
                      var antes = sel[g.g];
                      delete sel[g.g];
                      sb.rpc('client_set_option_choice', {
                        p_option: o.id, p_choice: linea()
                      }).then(function (r) {
                        if (r.error) {
                          sel[g.g] = antes; busy(b, false);
                          toast(r.error.message || t('err'), true); return;
                        }
                        o.choice = linea();
                        pintar();
                        toast(t('opt_undone'));
                      });
                    } }, t('opt_undo')) ]
                  : h('button', { class: 'btn sm', type: 'button', onclick: function (e) {
                      var b = e.currentTarget;
                      busy(b, true);
                      var antes = sel[g.g];
                      sel[g.g] = a.n;
                      sb.rpc('client_set_option_choice', {
                        p_option: o.id, p_choice: linea()
                      }).then(function (r) {
                        if (r.error) {
                          sel[g.g] = antes; busy(b, false);
                          toast(r.error.message || t('err'), true); return;
                        }
                        o.choice = linea();
                        pintar();
                        toast(t('set_saved'));
                      });
                    } }, t('opt_pick')))));
        }

        function pintar() {
          var falta = grupos.filter(function (g) { return !sel[g.g]; }).length;
          fill(body,
            (o.photo_path && urls[o.photo_path])
              ? h('img', { class: 'setph', src: urls[o.photo_path], alt: L(o, 'title'), loading: 'lazy' })
              : null,
            h('p', { class: 'setnote' }, falta ? t('set_left', { n: falta }) : t('set_done')),
            grupos.map(function (g) {
              return h('div', { class: 'palgrp' },
                h('h5', null, g.h),
                h('div', { class: 'setgrid' }, g.o.map(function (a) { return tarjeta(g, a); })));
            }),
            h('p', { class: 'setnote mut' }, t('set_prices')));
        }

        pintar();

        var back = h('div', { class: 'cmpback', onclick: function (e) { if (e.target === back) cerrar(); } },
          h('div', { class: 'cmpbox palbox', role: 'dialog', 'aria-modal': 'true' },
            h('div', { class: 'cmph' },
              h('div', null, h('b', null, L(o, 'title')), h('small', null, t('set_sub'))),
              h('button', { class: 'x', type: 'button', 'aria-label': t('close'), onclick: cerrar }, '×')),
            body,
            h('div', { class: 'palfoot' },
              h('button', { class: 'btn ghost sm', type: 'button', onclick: cerrar }, t('pal_back')))));

        document.addEventListener('keydown', esc);
        document.body.appendChild(back);
      }

      /* --- comparar lado a lado ---
         Dos renders de la misma cocina solo se distinguen poniéndolos uno
         junto al otro. En la lista van uno debajo del otro y la diferencia
         —seis pulgadas de cabinet— se pierde al hacer scroll. */
      var conFoto = mine.filter(function (o) { return o.photo_path && urls[o.photo_path]; });

      function compare() {
        function cerrar() { back.remove(); document.removeEventListener('keydown', esc); }
        function esc(e) { if (e.key === 'Escape') cerrar(); }

        function col(o) {
          var picked = s.chosen_option_id === o.id;
          var up = !!(o.extra && String(o.extra).trim());
          return h('div', { class: 'cmpcol' + (picked ? ' on' : '') },
            h('img', { class: 'cmpimg', src: urls[o.photo_path], alt: L(o, 'title'),
              title: t('opt_zoom'), loading: 'lazy',
              onclick: function () { bigPhoto(urls[o.photo_path], L(o, 'title')); } }),
            h('div', { class: 'cmptx' },
              up ? h('span', { class: 'chip bad up' }, t('opt_upgrade')) : null,
              h('b', null, L(o, 'title')),
              up ? h('div', { class: 'oextra' }, clientEnglish(o.extra)) : null,
              o.price != null ? h('div', { class: 'oprice' }, h('b', null, money(o.price))) : null,
              o.note ? h('small', null, rich(clientEnglish(o.note))) : null,
              o.reference ? h('span', { class: 'chip mut' }, t('opt_ref'))
                : picked ? h('span', { class: 'chip ok' }, t('opt_picked'))
                : h('button', { class: 'btn sm wide', type: 'button', onclick: function (e) {
                    pick(o, e.currentTarget, cerrar);
                  } }, t('opt_pick'))));
        }

        var back = h('div', { class: 'cmpback', onclick: function (e) { if (e.target === back) cerrar(); } },
          h('div', { class: 'cmpbox', role: 'dialog', 'aria-modal': 'true' },
            h('div', { class: 'cmph' },
              h('div', null, h('b', null, L(s, 'title')), h('small', null, t('opt_cmp_sub'))),
              h('button', { class: 'x', type: 'button', 'aria-label': t('close'),
                onclick: cerrar }, '×')),
            h('div', { class: 'cmpcols' }, conFoto.map(col))));

        document.addEventListener('keydown', esc);
        document.body.appendChild(back);
      }

      /* --- proponer la suya --- */
      var ti = h('input', { required: true, placeholder: t('opt_own_t_ph') });
      var li = h('input', { type: 'url', placeholder: t('opt_own_l_ph') });
      var fi = h('input', { type: 'file', accept: 'image/*' });
      var send = h('button', { class: 'btn', type: 'submit' }, t('opt_own_send'));
      var own = h('form', { class: 'frm own', hidden: true, onsubmit: function (e) {
        e.preventDefault();
        var title = ti.value.trim();
        if (!title) return;
        busy(send, true);
        var file = fi.files && fi.files[0];
        var up = file ? shrink(file, 1400, 0.8).then(function (f) {
          if (f.size > 5 * 1024 * 1024) throw new Error(t('opt_big'));
          var path = s.project_id + '/client/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
          return sb.storage.from('project-files').upload(path, f, { contentType: f.type })
            .then(function (r) { if (r.error) throw r.error; return path; });
        }) : Promise.resolve('');
        up.then(function (path) {
          return sb.rpc('client_suggest_option', {
            p_sel: s.id, p_title: title, p_link: li.value.trim(), p_photo: path });
        }).then(function (r) {
          busy(send, false);
          if (r && r.error) { toast(r.error.message || t('err'), true); return; }
          m.close(); toast(t('opt_sent')); reload();
        }).catch(function (err) {
          busy(send, false); toast(err.message || t('err'), true);
        });
      } },
        h('label', { class: 'fld' }, h('span', null, t('opt_own_t')), ti),
        h('label', { class: 'fld' }, h('span', null, t('opt_own_l')), li),
        h('label', { class: 'fld' }, h('span', null, t('opt_own_f')), fi),
        h('p', { class: 'mut sm' }, t('opt_own_note')),
        send);

      var openOwn = h('button', { class: 'lnk wide', type: 'button', onclick: function () {
        own.hidden = !own.hidden;
        if (!own.hidden) ti.focus();
      } }, t('opt_own_b'));

      fill(box,
        s.allowance != null ? h('p', { class: 'mut sm bud' }, t('sel_budget') + ': ' + money(s.allowance)) : null,
        conFoto.length > 1 ? h('button', { class: 'btn ghost wide cmpb', type: 'button',
          onclick: compare }, t('opt_cmp')) : null,
        mine.length ? h('div', { class: 'opts' }, mine.map(card))
          : h('div', { class: 'empty' }, h('p', null, t('opt_none')), h('small', null, t('opt_none_sub'))),
        h('div', { class: 'ownbox' }, h('b', null, t('opt_own_h')), openOwn, own));

      var m = modal(L(s, 'title'), box);
    }

    function row(s, isLater) {
      var d = s.due_on ? dueLabel(s.due_on) : null;
      var bits = [L(s, 'room'),
        s.install_on ? t('sel_installs', { d: fDate(dayOf(s.install_on), { month: 'short', day: 'numeric' }) }) : '',
        s.allowance != null ? t('sel_budget') + ' ' + money(s.allowance) : ''].filter(Boolean);
      return h('div', { class: 'selrow' + (s.status === 'pending' ? '' : ' set') + (isLater ? ' later' : '') },
        h('div', { class: 'tx' },
          h('b', null, L(s, 'title')),
          bits.length ? h('small', null, bits.join(' · ')) : null,
          s.choice ? h('p', { class: 'mine' }, t('sel_your') + ': ' + clientEnglish(translateChoice(s.choice))) : null),
        h('div', { class: 'ra' },
          /* El plazo solo importa mientras falte escoger. Después estorba. */
          isLater ? h('span', { class: 'chip mut' }, t('sel_soon'))
            : s.status === 'ordered' ? h('span', { class: 'chip ok' }, t('sel_ordered'))
            : s.status === 'chosen' ? h('span', { class: 'chip gold' }, t('sel_done'))
            : d ? h('span', { class: 'chip ' + (d.hot ? 'bad' : 'warn') }, d.txt) : null,
          (isLater || s.status === 'ordered') ? null
            : h('button', { class: 'btn sm' + (s.status === 'pending' ? '' : ' ghost'), type: 'button',
                onclick: function () { askFor(s); } }, s.status === 'pending' ? t('sel_choose') : t('sel_change'))));
    }

    /* ojo: .map(row) le pasaría el índice como segundo argumento y la fila 0
       quedaría distinta de las demás. Por eso cada grupo se envuelve a mano. */
    function rows(list, isLater) {
      return h('div', { class: 'sellist' + (isLater ? ' soon' : '') },
        list.map(function (x) { return row(x, isLater); }));
    }

    return h('section', { class: 'card' },
      h('h3', null, t('sel_h')),
      dueNow.length ? h('h4', { class: 'selgrp due' }, t('sel_g_due')) : null,
      dueNow.length ? rows(dueNow, false) : null,
      later.length ? h('h4', { class: 'selgrp' }, t('sel_g_later')) : null,
      later.length ? rows(later, true) : null,
      (!dueNow.length && !later.length)
        ? h('div', { class: 'empty' }, h('p', null, t('sel_none')), h('small', null, t('sel_none_sub')))
        : null,
      done.length ? h('h4', { class: 'selgrp' }, t('sel_g_done')) : null,
      done.length ? h('div', { class: 'sellist muted' },
        done.map(function (x) { return row(x, false); })) : null);
  }

  /* --- pagos --- */
  function paymentsCard(pays) {
    if (!pays.length) return h('section', { class: 'card' }, h('h3', null, t('pay_h')),
      h('div', { class: 'empty' }, h('p', null, t('pay_none'))));
    var paid = pays.filter(function (p) { return p.paid_on; });
    var due = pays.filter(function (p) { return !p.paid_on; });
    var tp = paid.reduce(function (a, p) { return a + Number(p.amount); }, 0);
    var td = due.reduce(function (a, p) { return a + Number(p.amount); }, 0);
    var nxt = due.filter(function (p) { return p.due_on; })
                 .sort(function (a, b) { return String(a.due_on).localeCompare(String(b.due_on)); })[0];
    return h('section', { class: 'card' },
      h('h3', null, t('pay_h')),
      h('div', { class: 'stats' },
        h('div', { class: 'stat ok' }, h('span', null, t('pay_paid')), h('b', null, money(tp))),
        h('div', { class: 'stat' + (td > 0 ? ' warn' : '') }, h('span', null, t('pay_due')), h('b', null, money(td))),
        nxt ? h('div', { class: 'stat' }, h('span', null, t('pay_next')), h('b', null, money(nxt.amount)),
          h('small', null, fDate(dayOf(nxt.due_on)))) : null),
      h('div', { class: 'paylist' }, pays.slice()
        .sort(function (a, b) { return (a.sort || 0) - (b.sort || 0); })
        .map(function (p) {
          return h('div', { class: 'payrow' + (p.paid_on ? ' done' : '') },
            h('div', null, h('b', null, L(p, 'label')),
              h('small', null, p.paid_on ? t('pay_on', { d: fDate(dayOf(p.paid_on)) })
                : p.due_on ? t('pay_by', { d: fDate(dayOf(p.due_on)) }) : '')),
            h('b', { class: 'amt' }, money(p.amount)));
        })));
  }

  /* --- documentos: leer y firmar ---
     Lo que se firma es el contrato y los change orders. Las facturas y los
     recibos solo se leen. La firma queda guardada con la fecha, la hora y
     el usuario que entró: eso es lo que la hace válida si algún día hay que
     mostrarla. */
  var FIRMABLES = { contract: 1, change_order: 1 };

  function signModal(d, url, reload) {
    var name = h('input', { required: true, autocomplete: 'name', placeholder: ' ' });
    var ok = h('input', { type: 'checkbox' });
    var err = h('p', { class: 'err', role: 'alert' });
    var btn = h('button', { class: 'btn', type: 'submit' }, t('sign_btn'));

    var form = h('form', { class: 'frm', onsubmit: function (e) {
      e.preventDefault(); fill(err);
      if (!ok.checked) { fill(err, t('sign_need_consent')); return; }
      var n = name.value.trim();
      if (n.length < 3) { fill(err, t('sign_need_name')); return; }
      busy(btn, true);
      sb.rpc('sign_document', { p_doc: d.id, p_name: n, p_consent: true })
        .then(function (r) {
          busy(btn, false);
          if (r.error) { fill(err, r.error.message || t('err')); return; }
          m.close(); toast(t('sign_ok')); reload();
        })
        .catch(function (x) { busy(btn, false); fill(err, (x && x.message) || t('err')); });
    } },
      h('p', { class: 'mut' }, t('sign_read')),
      url ? h('a', { class: 'btn ghost wide', href: url, target: '_blank', rel: 'noopener noreferrer' },
        t('sign_open')) : h('p', { class: 'err' }, t('sign_no_pdf')),
      h('label', { class: 'fld' }, h('span', null, t('sign_name')), name),
      h('label', { class: 'cons' }, ok, h('span', null, t('sign_consent'))),
      h('p', { class: 'mut sm' }, t('sign_keep')),
      err, btn);

    var m = modal(t('sign_h') + ' · ' + d.number, form);
    return m;
  }

  function documentsCard(docs, urls, reload) {
    if (!docs.length) {
      return h('section', { class: 'card' }, h('h3', null, t('doc_h')),
        h('div', { class: 'empty' }, h('p', null, t('doc_none')), h('small', null, t('doc_none_sub'))));
    }
    /* Primero lo que falta firmar, después lo demás por fecha. */
    function urge(d) { return (FIRMABLES[d.kind] && d.status !== 'signed' && d.status !== 'void') ? 0 : 1; }
    var list = docs.slice().sort(function (a, b) {
      if (urge(a) !== urge(b)) return urge(a) - urge(b);
      return String(b.issued_on || b.created_at || '').localeCompare(String(a.issued_on || a.created_at || ''));
    });
    return h('section', { class: 'card' },
      h('h3', null, t('doc_h')),
      h('div', { class: 'doclist' }, list.map(function (d) {
        var url = d.pdf_path ? urls[d.pdf_path] : null;
        var firmable = FIRMABLES[d.kind] && d.status !== 'signed' && d.status !== 'void';
        /* El número va en la línea chica: en un teléfono, pegado al título
           parte la palabra en dos y se lee como un error. */
        var bits = [d.number,
          d.issued_on ? t('doc_dated', { d: fDate(dayOf(d.issued_on)) }) : '',
          d.total != null ? t('doc_amount') + ' ' + money(d.total) : ''].filter(Boolean);
        return h('div', { class: 'docrow' + (firmable ? ' tosign' : '') },
          h('div', { class: 'tx' },
            h('b', null, t('k_' + d.kind)),
            bits.length ? h('small', null, bits.join(' · ')) : null,
            d.signed_at ? h('p', { class: 'mine' }, t('doc_signed_on', {
              d: fDate(d.signed_at, { month: 'long', day: 'numeric', year: 'numeric',
                hour: 'numeric', minute: '2-digit' }),
              n: d.signed_name || '' })) : null),
          h('div', { class: 'ra' },
            d.status === 'signed' ? h('span', { class: 'chip ok' }, t('doc_signed'))
              : firmable ? h('span', { class: 'chip bad' }, t('doc_tosign')) : null,
            firmable
              ? h('button', { class: 'btn sm', type: 'button',
                  onclick: function () { signModal(d, url, reload); } }, t('doc_sign'))
              : url ? h('a', { class: 'btn sm ghost', href: url, target: '_blank', rel: 'noopener noreferrer' },
                  t('doc_open')) : null));
      })));
  }

  /* --- fotos de la obra ---
     El cliente no sube nada aquí ni decide nada: viene a ver cómo va. Las
     del avance van partidas por día y el día más reciente primero, porque
     eso es lo que está mirando. Las demás son un montón, no una línea de
     tiempo, y no ganan nada con el corte. */
  var PH_KINDS = ['during', 'after', 'before', 'plan', 'doc'];

  function photosCard(files, urls) {
    function tile(f) {
      var u = urls[f.file_path];
      var esImg = /\.(png|jpe?g|webp|gif|heic|avif)$/i.test(f.file_name || '');
      if (esImg && u) {
        return h('a', { class: 'phcard', href: u, target: '_blank', rel: 'noopener noreferrer' },
          h('img', { src: u, alt: f.title || f.file_name || '', loading: 'lazy' }));
      }
      /* Un PDF o un plano no se puede mostrar en miniatura: queda el
         nombre, que es lo único que ayuda a decidir si abrirlo. */
      if (!u) return null;
      return h('a', { class: 'phcard doc', href: u, target: '_blank', rel: 'noopener noreferrer' },
        h('span', null, f.title || f.file_name || t('ph_' + f.kind)));
    }

    function dia(f) { return f.taken_on || String(f.created_at || '').slice(0, 10); }

    var grupos = [];
    PH_KINDS.forEach(function (k) {
      var mios = files.filter(function (f) { return f.kind === k; });
      if (!mios.length) return;
      if (k !== 'during') {
        grupos.push(h('div', { class: 'phsec' },
          h('div', { class: 'selgrp' }, t('ph_' + k)),
          h('div', { class: 'phgrid' }, mios.map(tile))));
        return;
      }
      var dias = {};
      mios.forEach(function (f) { var d = dia(f); (dias[d] = dias[d] || []).push(f); });
      Object.keys(dias).sort().reverse().forEach(function (d) {
        grupos.push(h('div', { class: 'phsec' },
          h('div', { class: 'selgrp' }, d
            ? fDate(d + 'T12:00:00', { weekday: 'long', month: 'short', day: 'numeric' })
            : t('ph_during')),
          h('div', { class: 'phgrid' }, dias[d].map(tile))));
      });
    });

    return h('section', { class: 'card' },
      h('h3', null, t('ph_h')),
      grupos.length ? grupos
        : h('div', { class: 'empty' },
            h('p', null, t('ph_none')), h('small', null, t('ph_none_sub'))));
  }

  /* --- avances y fotos --- */
  function updatesCard(msgs, urls, project, reload) {
    var txt = h('textarea', { rows: 2, placeholder: t('upd_write'), 'aria-label': t('upd_write') });
    var send = h('button', { class: 'btn sm', type: 'submit' }, t('upd_send'));
    var form = h('form', { class: 'cbox', onsubmit: function (e) {
      e.preventDefault();
      var v = txt.value.trim();
      if (!v) return;
      busy(send, true);
      sb.auth.getUser().then(function (u) {
        return sb.from('messages').insert({
          project_id: project.id, author_id: u.data.user.id,
          kind: 'text', body: v, for_client: true
        });
      }).then(function (r) {
        busy(send, false);
        if (r && r.error) { toast(r.error.message || t('err'), true); return; }
        txt.value = ''; reload();
      });
    } }, txt, send);

    var items = msgs.slice().sort(function (a, b) { return String(b.created_at).localeCompare(String(a.created_at)); });
    return h('section', { class: 'card' },
      h('h3', null, t('upd_h')),
      form,
      items.length ? h('div', { class: 'feed' }, items.map(function (m) {
        var mine = m.author_id === window.__me;
        return h('div', { class: 'msg' + (mine ? ' mine' : '') },
          h('div', { class: 'who' }, mine ? t('upd_you') : t('upd_team'),
            h('span', null, fDate(m.created_at, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }))),
          m.body ? h('p', null, m.body) : null,
          (m.file_path && urls[m.file_path])
            ? h('img', { class: 'ph', src: urls[m.file_path], alt: m.body || '', loading: 'lazy' })
            : null);
      })) : h('div', { class: 'empty' }, h('p', null, t('upd_none')), h('small', null, t('upd_none_sub'))));
  }

  /* ---------- carga ---------- */
  function load() {
    var main = document.querySelector('main') || shell({});
    fill(main, spin());
    var project = null;

    sb.from('projects').select('*').limit(1).then(function (r) {
      if (r.error) throw r.error;
      if (!r.data || !r.data.length) {
        fill(main, h('div', { class: 'empty big' },
          h('p', null, t('no_project')), h('small', null, t('no_project_sub'))));
        return null;
      }
      project = r.data[0];
      return Promise.all([
        sb.from('scope_items').select('*').eq('project_id', project.id),
        sb.from('selections').select('*').eq('project_id', project.id),
        sb.from('client_payments').select('*').eq('project_id', project.id),
        sb.from('messages').select('*').eq('project_id', project.id),
        sb.from('selection_options').select('*'),
        /* Si todavía no se ha corrido el SQL de documentos, esto falla y no
           pasa nada: la tarjeta simplemente no sale. */
        sb.from('documents').select('*').eq('project_id', project.id)
          .then(function (r) { return r.error ? { data: [] } : r; },
                function () { return { data: [] }; }),
        /* Las fotos de la obra. Igual que arriba: si la tabla todavía no
           existe, la tarjeta simplemente no sale. El filtro for_client es
           el interruptor "Lo ve el cliente" del portal del equipo. */
        sb.from('project_files').select('*')
          .eq('project_id', project.id).eq('for_client', true)
          .then(function (r) { return r.error ? { data: [] } : r; },
                function () { return { data: [] }; })
      ]);
    }).then(function (res) {
      if (!res) return;
      var phases = res[0].data || [], sels = res[1].data || [],
          pays = res[2].data || [], msgs = res[3].data || [],
          docs = (res[5] && res[5].data) || [],
          fotos = (res[6] && res[6].data) || [];
      /* las opciones, agrupadas por selección */
      var opts = {};
      (res[4].data || []).forEach(function (o) {
        (opts[o.selection_id] = opts[o.selection_id] || []).push(o);
      });
      var paths = msgs.map(function (m) { return m.file_path; })
        .concat((res[4].data || []).map(function (o) { return o.photo_path; }))
        .concat(docs.map(function (d) { return d.pdf_path; }))
        .concat(fotos.map(function (f) { return f.file_path; }))
        .filter(Boolean);
      var p = paths.length
        ? sb.storage.from('project-files').createSignedUrls(paths, 3600)
        : Promise.resolve({ data: [] });
      return p.then(function (su) {
        var urls = {};
        (su.data || []).forEach(function (x) { if (x.signedUrl) urls[x.path] = x.signedUrl; });
        /* Un contrato sin firmar es lo más urgente que puede haber en esta
           pantalla: va arriba. Si no hay nada que firmar, los documentos
           van junto a los pagos, que es donde el cliente los busca. */
        var pendiente = docs.some(function (d) {
          return FIRMABLES[d.kind] && d.status !== 'signed' && d.status !== 'void';
        });
        var dcard = docs.length ? documentsCard(docs, urls, load) : null;
        fill(main,
          heroCard(project, phases),
          pendiente ? dcard : null,
          selectionsCard(sels, opts, urls, load),
          fotos.length ? photosCard(fotos, urls) : null,
          paymentsCard(pays),
          pendiente ? null : dcard,
          updatesCard(msgs, urls, project, load),
          stagesCard(phases),
          scheduleCard(phases));
      });
    }).catch(function (e) {
      console.warn(e);
      fill(main, h('div', { class: 'empty big' }, h('p', null, t('err'))));
    });
  }

  /* ---------- arranque ---------- */
  function start() {
    if (!CFG.SUPABASE_URL || !CFG.SUPABASE_ANON_KEY || !window.supabase) {
      fill(app(), h('div', { class: 'empty big' },
        h('p', null, 'Falta conectar la base de datos.'),
        h('small', null, 'Pega la URL y la llave de Supabase en config.js.')));
      return;
    }
    if (!sb) sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY);
    fill(app(), spin());
    sb.auth.getSession().then(function (r) {
      var s = r.data && r.data.session;
      if (!s) return authScreen();
      window.__me = s.user.id;
      shell({});
      load();
    }).catch(function () { authScreen(); });
  }

  document.addEventListener('DOMContentLoaded', start);
})();
