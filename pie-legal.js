/* ═══════════════════════════════════════════════════════════════════
   COMUNIDAD ITVH — Pie de página compartido (páginas legales)
   Programix NaveJL
   ───────────────────────────────────────────────────────────────────
   Dibuja, dentro de <div id="pie-sitio"></div>, el mismo pie de página
   que tiene la página web de la app. Va junto con pie-legal.css.

   Antes de publicar:
     1. Cambia SITIO por la dirección real de la página web.
     2. Copia a la carpeta imagenes/ de ESTE sitio legal estos archivos
        (los mismos de la página web):
          appbar_modo_oscuro.png   instagram.png   logo_programix_navejl.png
          logo_google_play.png     logo_apple.png
   ═══════════════════════════════════════════════════════════════════ */

(() => {
  'use strict';


  /* ═════════════════════════════════════════════════════════════════
     1. CONFIGURACIÓN  (si algo cambia, se cambia SOLO aquí)
     ═════════════════════════════════════════════════════════════════ */

  /* ─── Dirección de la página web de la app (termina en "/") ─── */
  const SITIO = 'https://CAMBIAR-POR-LA-DIRECCION-DE-LA-WEB/';

  /* ─── Archivo de inicio de la web (el mismo que usa su main.js) ─── */
  const INICIO = 'comunidad_itvh_app.html';

  /* ─── Carpeta de imágenes de ESTE sitio legal ─── */
  const IMG = 'imagenes/';

  /* ─── Enlaces externos ─── */
  const ENLACES = {
    googlePlay: 'https://play.google.com/store/apps/details?id=com.programixnavejl.comunidad_tecnm',
    webIos:     'https://programix-navejl.github.io/Comunidad-ITVH-Proyecto-Web/',
    programix:  'https://programix-navejl.github.io/Programix-NaveJL-Pagina-Oficial/',
    instagram:  'https://www.instagram.com/comunidad_itvh.app'
  };

  /* ─── Documentos legales (están en esta misma carpeta) ─── */
  const LEGAL = [
    { texto: 'Términos y condiciones',            href: 'terminos.html'   },
    { texto: 'Política de privacidad',            href: 'politica.html'   },
    { texto: 'Estándares de seguridad infantil',  href: 'estandares.html' }
  ];

  /* ─── Páginas de la web ─── */
  const MENU = [
    { texto: 'La app',                href: 'la-app.html' },
    { texto: 'Quiénes somos',         href: 'quienes-somos.html' },
    { texto: '¿Nos invitas un café?', href: 'cafe.html' }
  ];


  /* ═════════════════════════════════════════════════════════════════
     2. PLANTILLA DEL PIE
     ═════════════════════════════════════════════════════════════════ */
  function plantilla() {
    const base  = SITIO.replace(/\/?$/, '/');
    const anio  = new Date().getFullYear();
    const menu  = MENU.map(m => `<li><a href="${base}${m.href}">${m.texto}</a></li>`).join('');
    const legal = LEGAL.map(l => `<li><a href="${l.href}">${l.texto}</a></li>`).join('');
    const ext   = 'target="_blank" rel="noopener noreferrer"';

    return `
      <footer class="pie">
        <div class="pie__contenedor">
          <div class="pie__rejilla">

            <div class="pie__marca">
              <div class="pie__cabecera">
                <a href="${base}${INICIO}" aria-label="Comunidad ITVH, ir al inicio">
                  <img class="pie__logo" src="${IMG}appbar_modo_oscuro.png" alt="Comunidad ITVH">
                </a>
                <span class="pie__separador" aria-hidden="true"></span>
                <a class="pie__instagram" href="${ENLACES.instagram}" ${ext} aria-label="Instagram de Comunidad ITVH">
                  <img src="${IMG}instagram.png" alt="Instagram">
                </a>
              </div>
              <p class="pie__lema">Más allá de otra red social, el ITVH en la palma de tu mano.</p>

              <a class="pie__programix" href="${ENLACES.programix}" ${ext} aria-label="Programix NaveJL, página oficial">
                <span class="pie__proyecto">Un proyecto de</span>
                <span class="pie__pastilla">
                  <img src="${IMG}logo_programix_navejl.png" alt="Programix NaveJL">
                </span>
              </a>
            </div>

            <div>
              <h3 class="pie__titulo">Comunidad ITVH</h3>
              <ul class="pie__lista">
                <li><a href="${base}${INICIO}#descargas">Descargar la app</a></li>
                ${menu}
              </ul>
            </div>

            <div>
              <h3 class="pie__titulo">Legal</h3>
              <ul class="pie__lista">${legal}</ul>
            </div>

            <div>
              <h3 class="pie__titulo">Descarga la app</h3>
              <div class="pie__tiendas">
                <a class="pie__tienda" href="${ENLACES.googlePlay}" ${ext}>
                  <img src="${IMG}logo_google_play.png" alt="">
                  <span class="pie__tienda__texto"><small>Android</small><strong>Google Play</strong></span>
                </a>
                <a class="pie__tienda" href="${ENLACES.webIos}" ${ext}>
                  <img src="${IMG}logo_apple.png" alt="">
                  <span class="pie__tienda__texto"><small>iPhone</small><strong>Versión web</strong></span>
                </a>
              </div>
            </div>

          </div>

          <p class="pie__base">© ${anio} Programix NaveJL&nbsp;|&nbsp;Todos los derechos reservados</p>
        </div>
      </footer>`;
  }


  /* ═════════════════════════════════════════════════════════════════
     3. MONTAR EL PIE
     ═════════════════════════════════════════════════════════════════ */
  function montar() {
    const destino = document.getElementById('pie-sitio');
    if (!destino) return;

    if (SITIO.includes('CAMBIAR')) {
      console.warn('pie-legal.js: falta poner la dirección real de la web en SITIO.');
    }
    destino.innerHTML = plantilla();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', montar);
  } else {
    montar();
  }
})();