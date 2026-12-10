/* ============================================================
   RENDER.JS
   ------------------------------------------------------------
   Este archivo NO tiene textos ni precios adentro — solo lógica
   para tomar los datos de contenido.js y dibujarlos en la página.
   Normalmente solo se edita contenido.js. Si quieren agregar una
   sección nueva, este es el lugar donde se le enseña al sitio
   cómo dibujarla.
   ============================================================ */

(function () {
  const C = window.CONTENIDO;
  if (!C) {
    console.error("contenido.js no se cargó antes que render.js");
    return;
  }

  // -------- Utilidades --------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function crear(tag, opciones = {}) {
    const el = document.createElement(tag);
    if (opciones.clase) el.className = opciones.clase;
    if (opciones.html !== undefined) el.innerHTML = opciones.html;
    if (opciones.texto !== undefined) el.textContent = opciones.texto;
    return el;
  }

  function resolverRuta(ruta) {
    return ruta.split(".").reduce((obj, clave) => (obj ? obj[clave] : undefined), C);
  }

  // -------- 1. Logo (lirio) y adorno de las portadas --------
  const LIRIO = (grosor) =>
    '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="' + grosor + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M24 44 L24 28"/>' +
    '<path d="M24 38 C20 38 17 35 16 32"/>' +
    '<path d="M24 28 C24 20 20 12 24 4 C28 12 24 20 24 28 Z"/>' +
    '<path d="M24 28 C30 22 38 18 44 20 C38 24 30 26 24 28 Z"/>' +
    '<path d="M24 28 C18 22 10 18 4 20 C10 24 18 26 24 28 Z"/>' +
    '<path d="M24 28 C29 21 34 13 32 6 C27 11 25 20 24 28 Z"/>' +
    '<path d="M24 28 C19 21 14 13 16 6 C21 11 23 20 24 28 Z"/>' +
    '<circle cx="24" cy="27" r="1.6" fill="currentColor" stroke="none"/>' +
    "</svg>";

  $$("[data-logo]").forEach((el) => { el.innerHTML = LIRIO(1.6); });

  $$(".hero").forEach((hero) => {
    hero.insertBefore(crear("div", { clase: "hero-lirio", html: LIRIO(0.5) }), hero.firstChild);
  });

  // -------- 2. Foto de portada (si hay una en contenido.js) --------
  $$("[data-foto]").forEach((el) => {
    const ruta = resolverRuta(el.getAttribute("data-foto"));
    if (ruta) {
      el.style.setProperty("--foto", 'url("' + ruta + '")');
      el.classList.add("con-foto");
    }
  });

  // -------- 3. Elementos con data-bind (comunes a todas las páginas) --------
  // data-bind="ruta.al.dato" llena el texto; data-bind-html permite HTML
  // (para el subrayado de corrección); data-bind-href llena un link.
  $$("[data-bind]").forEach((el) => {
    const valor = resolverRuta(el.getAttribute("data-bind"));
    if (valor !== undefined) el.textContent = valor;
  });

  $$("[data-bind-html]").forEach((el) => {
    const valor = resolverRuta(el.getAttribute("data-bind-html"));
    if (valor !== undefined) el.innerHTML = valor;
  });

  $$("[data-bind-href]").forEach((el) => {
    const valor = resolverRuta(el.getAttribute("data-bind-href"));
    if (valor !== undefined) el.setAttribute("href", valor);
  });

  // Todos los links de correo (sección de contacto y footer) usan el mismo dato
  $$("#link-correo, [data-mailto]").forEach((el) => { el.href = "mailto:" + C.sitio.correo; });

  // -------- 4. Navegación (header y footer, en las 3 páginas) --------
  const paginaActual = location.pathname.split("/").pop() || "index.html";

  $$("[data-nav]").forEach((contenedor) => {
    contenedor.innerHTML = "";
    C.navegacion.forEach((item) => {
      const a = crear("a", { texto: item.texto });
      a.href = item.href;
      if (item.href === paginaActual) a.classList.add("activo");
      const li = crear("li");
      li.appendChild(a);
      contenedor.appendChild(li);
    });
  });

  // -------- 5. Página de Inicio: cómo funciona --------
  const pasosLista = $("#pasos-lista");
  if (pasosLista) {
    C.inicio.pasos.forEach((paso, i) => {
      const div = crear("div", { clase: "paso" });
      div.appendChild(crear("span", { clase: "paso-numero", texto: String(i + 1) }));
      div.appendChild(crear("h3", { texto: paso.titulo }));
      div.appendChild(crear("p", { texto: paso.texto }));
      pasosLista.appendChild(div);
    });
  }

  // -------- 6. Página de Horarios y precios --------
  const tablaHorarios = $("#tabla-horarios-cuerpo");
  if (tablaHorarios) {
    C.horarios.dias.forEach((fila) => {
      const tr = crear("tr");
      tr.appendChild(crear("td", { texto: fila.dia }));
      tr.appendChild(crear("td", { texto: fila.horario }));
      tablaHorarios.appendChild(tr);
    });
  }

  const packsGrid = $("#packs-grid");
  if (packsGrid) {
    C.horarios.packs.forEach((pack) => {
      const tarjeta = crear("div", { clase: "pack" + (pack.destacado ? " destacado" : "") });
      tarjeta.appendChild(crear("span", { clase: "etiqueta", texto: pack.etiqueta }));
      tarjeta.appendChild(crear("h3", { clase: "pack-horas", texto: pack.nombre }));
      tarjeta.appendChild(crear("p", { clase: "pack-precio", texto: "$ " + pack.precio }));
      tarjeta.appendChild(crear("p", { clase: "pack-desc", texto: pack.descripcion }));
      packsGrid.appendChild(tarjeta);
    });
  }

  // Preguntas frecuentes (acordeón). Si no hay preguntas, se oculta la sección.
  const faqLista = $("#faq-lista");
  if (faqLista) {
    const preguntas = C.horarios.faq || [];
    if (!preguntas.length) {
      const seccion = faqLista.closest("section");
      if (seccion) seccion.style.display = "none";
    }
    preguntas.forEach((item, i) => {
      const detalle = crear("details", { clase: "faq-item" });
      if (i === 0) detalle.open = true;
      detalle.appendChild(crear("summary", { texto: item.pregunta }));
      detalle.appendChild(crear("p", { texto: item.respuesta }));
      faqLista.appendChild(detalle);
    });
  }

  // -------- 7. Página de Profesores --------
  const profesoresGrid = $("#profesores-grid");
  if (profesoresGrid) {
    C.profesores.lista.forEach((profe) => {
      const card = crear("article", { clase: "profe" });

      const foto = crear("div", { clase: "profe-foto" });
      if (profe.foto) {
        const img = crear("img");
        img.src = profe.foto;
        img.alt = profe.nombre;
        foto.appendChild(img);
      } else {
        foto.textContent = profe.iniciales;
      }
      card.appendChild(foto);

      const info = crear("div", { clase: "profe-info" });
      info.appendChild(crear("span", { clase: "etiqueta", texto: profe.etiqueta }));
      info.appendChild(crear("h3", { texto: profe.nombre }));
      info.appendChild(crear("p", { texto: profe.descripcion }));
      card.appendChild(info);

      profesoresGrid.appendChild(card);
    });
  }
})();
