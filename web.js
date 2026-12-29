(() => {
  const J = window.JUEGOS, $ = (s) => document.querySelector(s);
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PAUSA = 7000;
  const inicio = $('#inicio'), ficha = $('#ficha'), lista = $('#lista'), heroe = $('.heroe');
  document.documentElement.classList.add('js');
  history.scrollRestoration = 'manual';

  // ---------- Construcción ----------
  $('#ambiente').innerHTML = J.map((j) => `<i style="background:${j.fondo}"><img src="img/${j.id}-mini.jpg" alt=""></i>`).join('');
  $('#escena').innerHTML = J.map((j) => `<div class="capa" style="--f:${j.fondo}"><img alt="" decoding="async" data-src="img/${j.id}-fondo.jpg"></div>`).join('');
  $('#cartel').innerHTML = J.map((j) => `<article class="antes" style="--acento:${j.acento}">
    <p class="sello" style="--n:0">${j.sello}</p><h1 style="--n:1">${j.titulo}</h1><p style="--n:2">${j.frase}</p>
    <div style="--n:3" class="acciones"><a class="boton" href="#/juego/${j.id}">Ver ${j.titulo}</a><a class="boton claro" href="#/descargas">Descargar</a></div><ul style="--n:4" class="chapas"><li>${j.genero}</li><li>Versión ${j.version}</li><li>${j.id === 'vespera' ? 'Windows y Android' : 'Windows'}</li></ul></article>`).join('');
  lista.innerHTML = J.map((j) => `<button aria-label="Mostrar ${j.titulo}"><b></b><img src="img/${j.id}-portada.jpg" alt="" decoding="async"><span>${j.titulo}</span></button>`).join('');
  $('#rejilla').innerHTML = J.map((j, i) => `<a class="tarjeta ap${i ? '' : ' grande'}" style="--n:${i % 4};--f:${j.fondo}" href="#/juego/${j.id}" data-id="${j.id}">
    <span class="marco">${j.adulto ? '<span class="edad">+18</span>' : ''}<img src="img/${j.id}-${i ? 'portada' : 'fondo'}.jpg" alt="" loading="lazy" decoding="async"><span class="pie"><strong>${j.titulo}</strong><small>${j.genero}</small><span class="frase"><span>${j.frase}</span></span></span></span></a>`).join('');

  const porId = (id) => J.find((j) => j.id === id);
  $('#mundos').innerHTML = window.MUNDOS.map((m) => `<article class="mundo" id="mundo-${m.id}" style="--f:${m.fondo};--acento:${m.acento}"><img src="${m.imagen}" alt="" loading="lazy" decoding="async">
    <div><h2 class="ap">${m.nombre}</h2><p class="ap" style="--n:1">${m.texto}</p><ul class="lugares">${J.filter((j) => j.mundo === m.id).map((j, i) => `<li class="ap" style="--n:${i + 2}"><a href="#/juego/${j.id}"><img src="img/${j.id}-portada.jpg" alt="" loading="lazy" decoding="async"><span><b>${j.titulo}</b><small>${j.lugar}</small></span></a></li>`).join('')}</ul></div></article>`).join('');
  $('#pie').innerHTML = J.map((j) => `<a href="#/juego/${j.id}">${j.titulo}</a>`).join('');
  $('#motas').innerHTML = Array.from({ length: 16 }, (_, i) => `<i style="left:${(i * 61) % 100}%;--t:${9 + (i * 7) % 8}s;--r:${-((i * 5) % 17)}s;--e:${(0.5 + ((i * 3) % 5) / 4).toFixed(2)}"></i>`).join('');
  const tira = ['vine-knight-1', 'lithio-1', 'lost-company-2', 'fuga-3', 'vespera-3', 'splatter-lab-1', 'lithio-2', 'lost-company-4', 'fuga-2', 'vespera-1', 'vine-knight-3', 'lost-company-3'];
  $('#cinta').innerHTML = [0, 1].map((k) => tira.map((t) => `<a href="#/juego/${t.slice(0, -2)}"${k ? ' tabindex="-1" aria-hidden="true"' : ` aria-label="Captura de ${porId(t.slice(0, -2)).titulo}"`}><img src="img/${t}.jpg" alt="" loading="lazy" decoding="async"></a>`).join('')).join('');
  new IntersectionObserver(([e]) => $('#cinta').classList.toggle('anda', e.isIntersecting)).observe($('#cinta'));
  const G = window.GANAS;
  $('#opciones').innerHTML = G.map(([t]) => `<button>${t}</button>`).join('');
  $('#premio').innerHTML = G.map(([, id, t]) => `<a href="#/juego/${id}" style="--f:${porId(id).fondo}"><img src="img/${id}-fondo.jpg" alt="" loading="lazy" decoding="async"><div><strong>${porId(id).titulo}</strong>${t}</div></a>`).join('');
  const elegir = (i) => {
    [...$('#opciones').children].forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); });
    [...$('#premio').children].forEach((a, k) => a.classList.toggle('on', k === i));
  };
  [...$('#opciones').children].forEach((b, i) => b.addEventListener('click', () => elegir(i)));
  elegir(0);

  const capas = [...$('#escena').children], textos = [...$('#cartel').children], botones = [...lista.children], luces = [...$('#ambiente').children];

  // ---------- Portada ----------
  // La imagen se decodifica antes de mostrarla: así el cambio nunca da un tirón.
  const listas = new Map();
  const cargar = (i) => {
    if (!listas.has(i)) { const im = capas[i].firstChild; im.src = im.dataset.src; listas.set(i, im.decode().catch(() => {})); }
    return listas.get(i);
  };
  const ambiente = (i) => {
    luces.forEach((l, k) => l.classList.toggle('on', k === i));
    document.documentElement.style.setProperty('--acento', J[i].acento);
    $('.catalogo').style.setProperty('--fondo', J[i].fondo);
    $('meta[name=theme-color]').content = J[i].fondo;
  };
  let actual = -1, pedido = 0, barra = null, encima = false, visible = true;
  async function mostrar(i) {
    const yo = ++pedido;
    if (i === actual) return;
    await cargar(i);
    if (yo !== pedido) return;
    const viejo = actual; actual = i;
    if (viejo >= 0) textos[viejo].classList.remove('on');
    textos[i].classList.add('antes');
    void textos[i].offsetWidth; // fija la posición de entrada antes de animar
    textos[i].classList.remove('antes');
    textos[i].classList.add('on');
    capas.forEach((c, k) => c.classList.toggle('on', k === i));
    botones.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); });
    if (!inicio.hidden) ambiente(i);
    const b = botones[i];
    if (lista.scrollWidth > lista.clientWidth) lista.scrollTo({ left: b.offsetLeft - lista.clientWidth / 2 + b.offsetWidth / 2, behavior: quieto ? 'auto' : 'smooth' });
    barra?.cancel();
    if (!quieto) {
      barra = b.firstChild.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: PAUSA });
      barra.onfinish = () => mostrar((i + 1) % J.length);
      ritmo();
    }
    cargar((i + 1) % J.length);
  }
  // El avance se detiene con el puntero o el foco encima, fuera de pantalla o en otra pestaña
  function ritmo() {
    if (!barra || barra.playState === 'finished') return;
    if (encima || !visible || document.hidden || inicio.hidden) barra.pause(); else barra.play();
  }
  const sobre = (v) => () => { encima = v; ritmo(); };
  for (const z of [lista, $('#cartel')]) {
    z.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') sobre(true)(); });
    z.addEventListener('pointerleave', sobre(false));
    z.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) sobre(true)(); });
    z.addEventListener('focusout', sobre(false));
  }
  document.addEventListener('visibilitychange', ritmo);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; ritmo(); }, { threshold: 0.3 }).observe(heroe);
  botones.forEach((b, i) => b.addEventListener('click', () => mostrar(i)));
  let x0 = null;
  $('#escena').parentNode.addEventListener('touchstart', (e) => { x0 = lista.contains(e.target) ? null : e.touches[0].clientX; }, { passive: true });
  heroe.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const d = e.changedTouches[0].clientX - x0;
    if (Math.abs(d) > 60) mostrar((actual + (d < 0 ? 1 : -1) + J.length) % J.length);
  });

  // ---------- Aparición al bajar ----------
  const ojo = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('visto'); ojo.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  const vigilar = (raiz) => raiz.querySelectorAll('.ap').forEach((n) => ojo.observe(n));
  vigilar(inicio);

  // ---------- Rana: sigue el puntero, parpadea y croa ----------
  const rana = $('#rana');
  rana.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g stroke="#16262a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M36 112c2-15 10-24 27-24s26 9 28 24z" fill="#9dbfc6"/><g transform="rotate(-7 60 60)"><path d="M23 41a17.500 17.500 0 0 1 34-7q4-1 8 0a17.500 17.500 0 0 1 34 7c0 4-1 6-2 9 5 6 7 11 7 16 0 15-19 25-43 25S18 81 18 66c0-5 2-10 7-16-1-3-2-5-2-9z" fill="#b8d6db"/><circle cx="40" cy="42" r="11.500" fill="#d3d67a"/><circle cx="82" cy="42" r="11.500" fill="#d3d67a"/><g fill="#16262a" stroke="none"><g id="r-ojos"><circle cx="41" cy="46" r="5"/><circle cx="83" cy="46" r="5"/></g><circle cx="55" cy="59" r="1.700"/><circle cx="66" cy="59" r="1.700"/></g><clipPath id="r-ojo"><circle cx="40" cy="42" r="13.5"/><circle cx="82" cy="42" r="13.5"/></clipPath><g clip-path="url(#r-ojo)"><rect class="parpado" x="24" y="26" width="32" height="16" fill="#8fb4bc"/><rect class="parpado" x="66" y="26" width="32" height="16" fill="#8fb4bc"/></g><g fill="none"><circle cx="40" cy="42" r="11.500"/><circle cx="82" cy="42" r="11.500"/></g><path d="M33 75q28-9 56-1" fill="none"/></g><path d="M19 106c-3-10-1-19 3-25" fill="none" stroke-width="15"/><path d="M19 106c-3-10-1-19 3-25" fill="none" stroke="#b8d6db" stroke-width="8"/><path d="M15 80l-3-12M22 78l1-14M29 80l7-11" fill="none" stroke-width="11"/><path d="M15 80l-3-12M22 78l1-14M29 80l7-11M20 84l4-3" fill="none" stroke="#b8d6db" stroke-width="5"/><path d="M4 113h112" stroke-width="6"/></g></svg>`;
  const pupilas = rana.querySelector('#r-ojos');
  let ranaVisible = false, punto = null;
  const cerrar = () => { rana.classList.add('cierra'); setTimeout(() => rana.classList.remove('cierra'), 210); };
  addEventListener('pointermove', (e) => {
    if (!ranaVisible) return;
    if (!punto) requestAnimationFrame(() => {
      const r = rana.getBoundingClientRect(), x = punto.x - r.left - r.width / 2, y = punto.y - r.top - r.height * 0.38, l = Math.hypot(x, y) || 1, f = Math.min(1, l / 200);
      pupilas.style.transform = `translate(${(x / l * 5 * f).toFixed(1)}px,${(Math.max(-0.2, y / l) * 3 * f).toFixed(1)}px)`;
      punto = null;
    });
    punto = { x: e.clientX, y: e.clientY };
  }, { passive: true });
  new IntersectionObserver(([e]) => { ranaVisible = e.isIntersecting; }).observe(rana);
  setInterval(() => { if (ranaVisible && !document.hidden) cerrar(); }, 4200);
  let audio = null;
  rana.addEventListener('click', () => {
    cerrar();
    audio ||= new AudioContext(); audio.resume();
    [0, 0.17].forEach((d) => { // dos golpes graves que suben: «cro-ac»
      const t = audio.currentTime + d, o = audio.createOscillator(), g = audio.createGain(), f = audio.createBiquadFilter();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(d ? 92 : 72, t); o.frequency.linearRampToValueAtTime(d ? 128 : 84, t + 0.13);
      f.type = 'bandpass'; f.frequency.value = 620; f.Q.value = 2.5;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.35, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      o.connect(f).connect(g).connect(audio.destination); o.start(t); o.stop(t + 0.18);
    });
  });

  // ---------- Descargas y novedades ----------
  const sitio = location.hostname.match(/^([\w-]+)\.github\.io$/), carpeta = location.pathname.split('/')[1];
  const REPO = window.REPO || (sitio ? `${sitio[1]}/${carpeta && !carpeta.includes('.') ? carpeta : location.hostname}` : '');
  const archivosDe = (g) => {
    const d = window.DESCARGAS.find((x) => x.id === g);
    return '<div class="archivos">' + d.archivos.map(([v, f, p, n]) => {
      const dentro = `<span><strong>${v}</strong><small>${n}</small></span>`;
      return `<a class="archivo" href="${f.startsWith('https:') ? f : 'juegos/' + f}" download>${dentro}<em>Descargar · ${p}</em></a>`;
    }).join('') + '</div>';
  };
  $('#tabla').innerHTML = window.DESCARGAS.map((d) => `<div class="fila ap"><img src="img/${d.id}${d.id === 'behind-fables' ? '' : '-portada'}.jpg" alt="" loading="lazy" decoding="async"><div><b>${d.titulo}</b><small>Versión ${d.version}</small></div>${archivosDe(d.id)}</div>`).join('');
  $('#noticias').innerHTML = window.NOVEDADES.map(([id, v, t, x]) => `<a class="ap" href="#/juego/${id}"><span class="foto"><img src="img/${id}-fondo.jpg" alt="" loading="lazy" decoding="async"></span><span><b>${t}</b><small>${J.find((g) => g.id === id).titulo} ${v}</small></span><p>${x}</p></a>`).join('');
  vigilar($('#noticias')); vigilar($('#tabla'));
  addEventListener('scroll', () => $('.barra').classList.toggle('fija', scrollY > 80), { passive: true });

  // ---------- Comentarios: cada uno es una incidencia pública «[Juego] …» en GitHub ----------
  // Para quitar uno de la web basta con cerrarlo en GitHub.
  let pedidos = null;
  const leer = () => pedidos ||= !REPO ? Promise.resolve([]) : fetch(`https://api.github.com/repos/${REPO}/issues?state=open&per_page=100`).then((r) => { if (!r.ok) throw 0; return r.json(); })
    .then((l) => l.filter((i) => !i.pull_request).map((i) => ({ juego: (i.title.match(/^\[([^\]]+)\]/) || [])[1], texto: i.body || '', autor: i.user.login, foto: i.user.avatar_url, fecha: i.created_at })).filter((i) => i.juego && i.texto));
  const nodo = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x) n.textContent = x; return n; };
  async function muro(donde, juego) {
    let l;
    try { l = await leer(); } catch { pedidos = null; donde.replaceChildren(nodo('p', 'vacio', 'No se pudieron cargar los comentarios. Prueba otra vez dentro de un rato.')); return; }
    if (juego) l = l.filter((i) => i.juego === juego);
    if (!l.length) { donde.replaceChildren(nodo('p', 'vacio', juego ? `Todavía nadie ha comentado ${juego}. Puedes ser la primera persona.` : 'Aún no hay comentarios. La rana espera el primero, sin mucho entusiasmo.')); return; }
    donde.replaceChildren(...l.slice(0, 20).map((i) => {
      const n = nodo('article', 'nota'), im = nodo('img'); im.src = i.foto; im.alt = ''; im.loading = 'lazy';
      const q = nodo('div'); q.append(nodo('b', '', i.autor), ' ', nodo('small', '', `${i.juego}, ${new Date(i.fecha).toLocaleDateString('es', { day: 'numeric', month: 'long' })}`));
      n.append(im, q, nodo('p', '', i.texto.slice(0, 1500))); return n;
    }));
  }
  $('#c-juego').innerHTML = [...J.map((g) => g.titulo), 'Behind Fables', 'Froku Studios'].map((t) => `<option>${t}</option>`).join('');
  $('#escribir').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!REPO) { $('#c-aviso').textContent = 'Los comentarios funcionan cuando la web está publicada en GitHub.'; return; }
    const g = $('#c-juego').value, t = $('#c-texto').value.trim();
    if (!t) return;
    open(`https://github.com/${REPO}/issues/new?title=${encodeURIComponent(`[${g}] Comentario`)}&body=${encodeURIComponent(t)}`, '_blank', 'noopener');
    $('#c-aviso').textContent = 'Confírmalo en la pestaña de GitHub. Aparecerá aquí al recargar la página.';
  });
  muro($('#muro'));

  // ---------- Ficha ----------
  function pintarFicha(j) {
    const nuevo = window.NOVEDADES.find((n) => n[0] === j.id);
    const T = window.TEXTOS[j.id];
    const mundo = window.MUNDOS.find((m) => m.id === j.mundo);
    const otros = J.filter((o) => o !== j && (!mundo || o.mundo === j.mundo)).slice(0, 3);
    ficha.style.setProperty('--f', j.fondo);
    ficha.innerHTML = `<a class="volver" href="#/juegos">← Todos los juegos</a>
      <div class="ficha-fondo"><img src="img/${j.id}-fondo.jpg" alt=""></div>
      <div class="ficha-cuerpo"><p class="sello">${j.sello}</p><h1>${j.titulo}</h1>${j.subtitulo ? `<p class="subt">${j.subtitulo}</p>` : ''}
      <div class="datos"><div><p class="texto">${j.texto}</p><ul>${j.puntos.map((p) => `<li>${p}</li>`).join('')}</ul></div>
      <aside class="compra"><dl><dt>Género</dt><dd>${j.genero}</dd><dt>Versión</dt><dd>${j.version}</dd><dt>Sistema</dt><dd>${j.id === 'vespera' ? 'Windows y Android' : 'Windows'}</dd><dt>Tamaño</dt><dd>${j.peso}</dd>${j.adulto ? '<dt>Edad</dt><dd>+18</dd>' : ''}</dl>
      ${archivosDe(j.id)}</aside></div>
      <section class="relato"><h2>La historia</h2><div>${T.historia.map((p) => `<p>${p}</p>`).join('')}</div></section>
      <div class="fotos">${Array.from({ length: j.fotos }, (_, i) => `<button class="ap" style="--n:${i % 2}" aria-label="Ampliar captura ${i + 1}"><img src="img/${j.id}-${i + 1}.jpg" alt="Captura ${i + 1} de ${j.titulo}" loading="lazy" decoding="async"></button>`).join('')}</div>
      <h2>Cómo se juega</h2><dl class="modo">${T.juego.map(([t, x]) => `<div class="ap"><dt>${t}</dt><dd>${x}</dd></div>`).join('')}</dl>
      ${j.controles ? `<h2>Controles</h2><dl class="teclas">${j.controles.map(([a, t]) => `<div><dt>${a}</dt><dd>${t}</dd></div>`).join('')}</dl>` : ''}
      ${nuevo ? `<section class="relato" style="margin:72px 0 0"><h2>Novedades de la ${nuevo[1]}</h2><div><p><b>${nuevo[2]}.</b> ${nuevo[3]}</p></div></section>` : ''}
      <h2>Comentarios</h2><div id="muro-juego"></div><p style="margin-top:18px"><a class="boton" href="#/comentarios" data-comenta>Escribir un comentario</a></p>
      <h2>${mundo ? `También en ${mundo.nombre}` : 'Prueba otro'}</h2><div class="siguiente">${otros.map((o) => `<a class="tarjeta" style="--f:${o.fondo}" href="#/juego/${o.id}"><span class="marco"><img src="img/${o.id}-portada.jpg" alt="" loading="lazy" decoding="async"></span><strong>${o.titulo}</strong><small>${o.genero}</small></a>`).join('')}</div></div>`;
    vigilar(ficha);
    muro($('#muro-juego'), j.titulo);
    $('#c-juego').value = j.titulo;
  }
  const visor = $('#visor');
  ficha.addEventListener('click', (e) => {
    const b = e.target.closest('.fotos button');
    if (b) { visor.querySelector('img').src = b.firstChild.src; visor.showModal(); }
  });
  visor.addEventListener('click', () => visor.close());

  // ---------- Navegación con imagen que viaja ----------
  const marcoDe = (id) => document.querySelector(`.tarjeta[data-id="${id}"] .marco`);
  const sitioDe = (z) => $('#' + z).offsetTop - (z === 'glirbi' ? 0 : 44); // hueco para la barra fija
  const SECCIONES = ['juegos', 'novedades', 'mundos', 'glirbi', 'descargas', 'estudio', 'taller', 'comentarios', 'dudas'];
  let enFicha = null, scrollInicio = 0;
  async function ir() {
    const [, zona, id] = location.hash.split('/');
    const j = zona === 'juego' && J.find((x) => x.id === id);
    visor.open && visor.close();
    if (!j && !enFicha) { // dentro del inicio: solo desplazarse
      const y = SECCIONES.includes(zona) ? sitioDe(zona) : 0;
      return scrollTo({ top: y, behavior: quieto ? 'auto' : 'smooth' });
    }
    const n = j ? J.indexOf(j) : J.findIndex((x) => x.id === enFicha);
    await cargar(n);
    const salia = enFicha;
    let marco = null;
    const enPantalla = (m) => { const r = m.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    if (j && !salia) {
      scrollInicio = scrollY;
      marco = marcoDe(j.id);
      if (!enPantalla(marco)) marco = scrollY < heroe.offsetHeight ? $('#escena') : null;
      if (marco) marco.style.viewTransitionName = 'juego';
    }
    const cambiar = () => {
      if (marco) marco.style.viewTransitionName = '';
      enFicha = j ? j.id : null;
      if (j) pintarFicha(j); else ficha.innerHTML = '';
      inicio.hidden = !!j; ficha.hidden = !j;
      ambiente(j ? n : Math.max(actual, 0));
      document.title = j ? `${j.titulo} · Froku Studios` : 'Froku Studios';
      if (j) { scrollTo({ top: 0, behavior: 'instant' }); ficha.focus({ preventScroll: true }); } else {
        const y = zona !== 'juegos' && SECCIONES.includes(zona) ? sitioDe(zona) : zona === 'juegos' ? (scrollInicio || sitioDe('juegos')) : 0;
        scrollTo({ top: y, behavior: 'instant' });
        inicio.querySelectorAll('.ap').forEach((t) => { if (enPantalla(t)) t.classList.add('visto'); });
        const m = marcoDe(salia);
        if (enPantalla(m)) { marco = m; m.style.viewTransitionName = 'juego'; }
      }
      ritmo();
    };
    if (!document.startViewTransition || quieto) { cambiar(); if (marco) marco.style.viewTransitionName = ''; return; }
    const v = document.startViewTransition(cambiar);
    v.ready.catch(() => {}); // otra transición empezó antes: no es un error
    v.finished.finally(() => { if (marco) marco.style.viewTransitionName = ''; });
  }
  addEventListener('hashchange', ir);
  mostrar(0);
  if (location.hash.length > 2) ir();
})();
