/* ═══════════════════════════════════════════════════════════════════
   COMUNIDAD ITVH — Lógica principal del sitio
   Programix NaveJL
   ───────────────────────────────────────────────────────────────────
   Qué hace este archivo:
     1. Guarda en UN solo lugar todos los enlaces del sitio.
     2. Dibuja el menú, el pie de página y la franja fija en cada página
        (así no hay que copiar y pegar lo mismo en todos los .html).
     3. Controla el menú hamburguesa del celular.
     4. Anima los elementos al hacer scroll y los contadores de cifras.
   ═══════════════════════════════════════════════════════════════════ */

(() => {
  'use strict';


  /* ═════════════════════════════════════════════════════════════════
     1. ENLACES  (si algo cambia, se cambia SOLO aquí)
     ═════════════════════════════════════════════════════════════════ */
  const ENLACES = {
    googlePlay: 'https://play.google.com/store/apps/details?id=com.programixnavejl.comunidad_tecnm',
    webIos:     'https://programix-navejl.github.io/Comunidad-ITVH-Proyecto-Web/',
    programix:  'https://programix-navejl.github.io/Programix-NaveJL-Pagina-Oficial/',
    // Ojo: se quitó el parámetro "?exln=…" del enlace original; es solo de rastreo
    instagram:  'https://www.instagram.com/comunidad_itvh.app',
    terminos:   'https://programix-navejl.github.io/Comunidad-ITVH-Cumplimiento-Legal/terminos.html',
    privacidad: 'https://programix-navejl.github.io/Comunidad-ITVH-Cumplimiento-Legal/politica.html',
    estandares: 'https://programix-navejl.github.io/Comunidad-ITVH-Cumplimiento-Legal/estandares.html'
  };

  /* ─── Archivo de la página principal (si lo renombras otra vez, cámbialo SOLO aquí) ─── */
  const INICIO = 'comunidad_itvh_app.html';

  /* ─── Módulos del menú (el id debe coincidir con data-pagina del <body>) ─── */
  const MENU = [
    { id: 'la-app',        texto: 'La app',                href: 'la-app.html' },
    { id: 'quienes-somos', texto: 'Quiénes somos',         href: 'quienes-somos.html' },
    { id: 'cafe',          texto: '¿Nos invitas un café?', href: 'cafe.html', destacado: true }
  ];


  /* ═════════════════════════════════════════════════════════════════
     2. COMPONENTES COMPARTIDOS
     ═════════════════════════════════════════════════════════════════ */

  /* ─── 2.1 Barra de navegación ─── */
  function plantillaNavegacion(paginaActual) {
    const enlaces = MENU.map(m => `
      <li${m.destacado ? ' class="nav__cafe"' : ''}>
        <a href="${m.href}"${m.id === paginaActual ? ' aria-current="page"' : ''}>${m.texto}</a>
      </li>`).join('');

    return `
      <nav class="nav" aria-label="Principal">
        <div class="nav__caja">
          <a class="nav__marca" href="${INICIO}" aria-label="Comunidad ITVH, ir al inicio">
            <img class="nav__icono" src="imagenes/logo_comunidad_itvh.png" alt="">
            <img class="nav__texto" src="imagenes/appbar_modo_claro.png" alt="Comunidad ITVH">
          </a>
          <button class="nav__boton" type="button" aria-expanded="false"
                  aria-controls="menu-principal" aria-label="Abrir menú">
            <span></span><span></span><span></span>
          </button>
          <ul class="nav__enlaces" id="menu-principal">${enlaces}</ul>
        </div>
      </nav>`;
  }

  /* ─── 2.2 Pie de página + franja fija ─── */
  function plantillaPie() {
    const anio = new Date().getFullYear();
    const menu = MENU.map(m => `<li><a href="${m.href}">${m.texto}</a></li>`).join('');

    return `
      <footer class="pie">
        <div class="contenedor">
          <div class="pie__rejilla">

            <div class="pie__marca">
              <div class="pie__cabecera">
                <a href="${INICIO}" aria-label="Comunidad ITVH, ir al inicio">
                  <img class="pie__logo" src="imagenes/appbar_modo_oscuro.png" alt="Comunidad ITVH">
                </a>
                <span class="pie__separador" aria-hidden="true"></span>
                <a class="pie__instagram" data-enlace="instagram" aria-label="Instagram de Comunidad ITVH">
                  <img src="imagenes/instagram.png" alt="Instagram">
                </a>
              </div>
              <p class="pie__lema">Más allá de otra red social, el ITVH en la palma de tu mano.</p>

              <a class="pie__programix" data-enlace="programix" aria-label="Programix NaveJL, página oficial">
                <span class="pie__proyecto">Un proyecto de</span>
                <span class="pie__pastilla">
                  <img src="imagenes/logo_programix_navejl.png" alt="Programix NaveJL">
                </span>
              </a>
            </div>

            <div>
              <h3 class="pie__titulo">Comunidad ITVH</h3>
              <ul class="pie__lista">
                <li><a href="${INICIO}#descargas">Descargar la app</a></li>
                ${menu}
              </ul>
            </div>

            <div>
              <h3 class="pie__titulo">Legal</h3>
              <ul class="pie__lista">
                <li><a data-enlace="terminos">Términos y condiciones</a></li>
                <li><a data-enlace="privacidad">Política de privacidad</a></li>
                <li><a data-enlace="estandares">Estándares de seguridad infantil</a></li>
              </ul>
            </div>

            <div>
              <h3 class="pie__titulo">Descarga la app</h3>
              <div class="pie__tiendas">
                <a class="tienda" data-enlace="googlePlay">
                  <img src="imagenes/logo_google_play.png" alt="">
                  <span class="tienda__texto"><small>Android</small><strong>Google Play</strong></span>
                </a>
                <a class="tienda" data-enlace="webIos">
                  <img src="imagenes/logo_apple.png" alt="">
                  <span class="tienda__texto"><small>iPhone</small><strong>Versión web</strong></span>
                </a>
              </div>
            </div>

          </div>

          <p class="pie__base">© ${anio} Programix NaveJL&nbsp;|&nbsp;Todos los derechos reservados</p>
        </div>
      </footer>

      <aside class="franja" aria-label="Invitación a descargar la app">
        <div class="franja__interior">
          <p class="franja__texto">Únete a la comunidad</p>
          <a class="boton boton--oscuro" href="${INICIO}#descargas">Descarga la app</a>
        </div>
      </aside>`;
  }

  /* ─── 2.3 Inyectar los componentes en la página ─── */
  function montarComponentes() {
    const pagina = document.body.dataset.pagina || '';

    const cabecera = document.getElementById('cabecera');
    if (cabecera) cabecera.innerHTML = plantillaNavegacion(pagina);

    const pie = document.getElementById('pie');
    if (pie) pie.innerHTML = plantillaPie();
  }

  /* ─── 2.4 Resolver los enlaces marcados con data-enlace="clave" ─── */
  function resolverEnlaces() {
    document.querySelectorAll('[data-enlace]').forEach(a => {
      const url = ENLACES[a.dataset.enlace];
      if (!url) return;
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });

    // Enlaces internos a la página principal: <a data-inicio>
    document.querySelectorAll('[data-inicio]').forEach(a => { a.href = INICIO; });
  }


  /* ═════════════════════════════════════════════════════════════════
     3. MENÚ HAMBURGUESA (celular)
     ═════════════════════════════════════════════════════════════════ */
  function iniciarMenu() {
    const nav = document.querySelector('.nav');
    const boton = nav && nav.querySelector('.nav__boton');
    if (!nav || !boton) return;

    const alternar = (abrir) => {
      nav.classList.toggle('nav--abierto', abrir);
      boton.setAttribute('aria-expanded', String(abrir));
      boton.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    };

    boton.addEventListener('click', () => alternar(!nav.classList.contains('nav--abierto')));

    // Cerrar al elegir una opción, al tocar fuera o con Escape
    nav.querySelectorAll('.nav__enlaces a').forEach(a => a.addEventListener('click', () => alternar(false)));
    document.addEventListener('click', (e) => { if (!nav.contains(e.target)) alternar(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') alternar(false); });
  }


  /* ═════════════════════════════════════════════════════════════════
     4. ANIMACIONES AL HACER SCROLL
     ═════════════════════════════════════════════════════════════════ */
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ─── 4.1 Aparecer elementos con la clase .revelar ─── */
  function iniciarRevelado() {
    const elementos = document.querySelectorAll('.revelar');
    if (!elementos.length) return;

    if (reducirMovimiento || !('IntersectionObserver' in window)) {
      elementos.forEach(el => el.classList.add('visible'));
      return;
    }

    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach(entrada => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      });
    }, { threshold: 0.15 });

    elementos.forEach(el => observador.observe(el));
  }

  /* ─── 4.2 Contadores de "Nuestras cifras" ───
     En el HTML: <span class="cifra__numero" data-objetivo="258" data-prefijo="+">
     (Más adelante estos números se pueden traer en vivo desde Supabase.) */
  function animarContador(el) {
    const objetivo = Number(el.dataset.objetivo) || 0;
    const prefijo = el.dataset.prefijo || '';
    const duracion = 1600;
    const inicio = performance.now();

    const paso = (ahora) => {
      const progreso = Math.min((ahora - inicio) / duracion, 1);
      const suavizado = 1 - Math.pow(1 - progreso, 3);          // ease-out
      el.textContent = prefijo + Math.round(objetivo * suavizado).toLocaleString('es-MX');
      if (progreso < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }

  function iniciarContadores() {
    const contadores = document.querySelectorAll('[data-objetivo]');
    if (!contadores.length || reducirMovimiento || !('IntersectionObserver' in window)) return;

    contadores.forEach(el => { el.textContent = (el.dataset.prefijo || '') + '0'; });

    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach(entrada => {
        if (!entrada.isIntersecting) return;
        animarContador(entrada.target);
        observador.unobserve(entrada.target);
      });
    }, { threshold: 0.6 });

    contadores.forEach(el => observador.observe(el));
  }


  /* ─── 4.3 Línea del tiempo (Quiénes somos) ───
     En escritorio las tarjetas forman una "escalera"; aquí se dibujan las
     curvas punteadas que las unen, con un punto en medio de cada una.
     En celular no se dibuja nada: la línea vertical es solo CSS. */
  function iniciarLineaDelTiempo() {
    const caja = document.querySelector('.linea__caja');
    if (!caja) return;

    const lista = caja.querySelector('.linea');
    const hitos = Array.from(lista.querySelectorAll('.hito'));
    const NS = 'http://www.w3.org/2000/svg';
    const escritorio = window.matchMedia('(min-width: 900px)');

    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'linea__curvas');
    svg.setAttribute('aria-hidden', 'true');
    caja.appendChild(svg);

    /* Posición de la tarjeta dentro de la lista (con offset*, que ignora
       la inclinación y la animación de aparecer) */
    const medir = (hito) => {
      const t = hito.querySelector('.hito__tarjeta');
      return {
        x: hito.offsetLeft + t.offsetLeft,
        y: hito.offsetTop + t.offsetTop,
        w: t.offsetWidth,
        h: t.offsetHeight
      };
    };

    const dibujar = () => {
      svg.replaceChildren();
      svg.classList.remove('visible');
      if (!escritorio.matches) return;

      svg.setAttribute('viewBox', `0 0 ${lista.offsetWidth} ${lista.offsetHeight}`);

      for (let i = 0; i < hitos.length - 1; i++) {
        const a = medir(hitos[i]);
        const b = medir(hitos[i + 1]);
        const aLaIzquierda = i % 2 === 0;           // 0, 2, 4… viven en la columna izquierda

        const sx = aLaIzquierda ? a.x + a.w : a.x;   // sale por el borde que mira al vecino
        const ex = aLaIzquierda ? b.x : b.x + b.w;   // llega al borde opuesto del siguiente
        const sy = a.y + a.h * 0.62;
        const ey = b.y + b.h * 0.38;
        const dx = (ex - sx) / 2;

        const curva = document.createElementNS(NS, 'path');
        curva.setAttribute('class', 'linea__curva');
        curva.setAttribute('d', `M${sx} ${sy} C${sx + dx} ${sy}, ${ex - dx} ${ey}, ${ex} ${ey}`);
        svg.appendChild(curva);

        const nodo = document.createElementNS(NS, 'circle');
        nodo.setAttribute('class', 'linea__nodo');
        nodo.setAttribute('cx', (sx + ex) / 2);
        nodo.setAttribute('cy', (sy + ey) / 2);
        nodo.setAttribute('r', 8);
        svg.appendChild(nodo);
      }
      requestAnimationFrame(() => svg.classList.add('visible'));
    };

    let pendiente = null;
    const redibujar = () => {
      cancelAnimationFrame(pendiente);
      pendiente = requestAnimationFrame(dibujar);
    };

    dibujar();
    window.addEventListener('resize', redibujar);
    escritorio.addEventListener('change', redibujar);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(redibujar);   // las fuentes cambian el alto
    if ('ResizeObserver' in window) new ResizeObserver(redibujar).observe(lista);
  }


  /* ─── 4.4 Copiar datos al portapapeles (¿Nos invitas un café?) ───
     En el HTML: <button data-copiar="texto a copiar" data-aviso="CLABE copiada"> */
  async function copiarTexto(texto) {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch (_) {
      // Respaldo para navegadores o contextos sin Clipboard API
      const campo = document.createElement('textarea');
      campo.value = texto;
      campo.setAttribute('readonly', '');
      campo.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(campo);
      campo.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      campo.remove();
      return ok;
    }
  }

  function iniciarCopiar() {
    const botones = document.querySelectorAll('[data-copiar]');
    if (!botones.length) return;
    const aviso = document.getElementById('aviso-copiado');
    let temporizador = null;

    botones.forEach(boton => {
      boton.addEventListener('click', async () => {
        const ok = await copiarTexto(boton.dataset.copiar);

        botones.forEach(b => b.classList.remove('copiado'));
        if (ok) boton.classList.add('copiado');
        if (aviso) aviso.textContent = ok ? boton.dataset.aviso : 'No se pudo copiar; mantén presionado el texto para copiarlo.';

        clearTimeout(temporizador);
        temporizador = setTimeout(() => {
          boton.classList.remove('copiado');
          if (aviso) aviso.textContent = '';
        }, 2500);
      });
    });
  }


  /* ═════════════════════════════════════════════════════════════════
     5. ARRANQUE
     ═════════════════════════════════════════════════════════════════ */
  function iniciar() {
    montarComponentes();
    resolverEnlaces();
    iniciarMenu();
    iniciarRevelado();
    iniciarContadores();
    iniciarLineaDelTiempo();
    iniciarCopiar();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();