(() => {
  "use strict";

  // Orden "desordenado" de las casillas, como en un calendario de verdad.
  const ORDEN = [7, 15, 3, 24, 11, 19, 1, 22, 9, 14, 5, 17, 12, 20, 2, 8, 23, 4, 16, 10, 21, 6, 13, 18];
  const ALTAS = new Set([3, 12, 19]);
  const COLORES = ["p-rojo", "p-verde", "p-azul", "p-crema"];
  const ADORNOS = ["❄", "✦", "★", "♥", "❅", "✧"];
  const CLAVE = "adviento-abiertas-" + CONFIG.anio;

  const $ = (sel) => document.querySelector(sel);
  const calendario = $("#calendario");
  const modal = $("#modal");

  // ---------- Fechas ----------
  function hoy() {
    if (CONFIG.fechaSimulada) {
      const [y, m, d] = CONFIG.fechaSimulada.split("-").map(Number);
      return new Date(y, m - 1, d);
    }
    const n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }

  function estadoDe(dia) {
    const fecha = new Date(CONFIG.anio, 11, dia);
    const h = hoy();
    if (fecha.getTime() === h.getTime()) return "hoy";
    return fecha < h ? "pasado" : "futuro";
  }

  function sePuedeAbrir(dia) {
    const e = estadoDe(dia);
    return e === "hoy" || (e === "pasado" && CONFIG.permitirDiasPasados);
  }

  function diasHasta(dia) {
    return Math.round((new Date(CONFIG.anio, 11, dia) - hoy()) / 86400000);
  }

  // ---------- Memoria de casillas abiertas ----------
  function leerAbiertas() {
    try { return new Set(JSON.parse(localStorage.getItem(CLAVE) || "[]")); }
    catch { return new Set(); }
  }
  function guardarAbierta(dia) {
    const s = leerAbiertas();
    s.add(dia);
    try { localStorage.setItem(CLAVE, JSON.stringify([...s])); } catch { /* sin memoria, no pasa nada */ }
  }

  // ---------- Guirnalda ----------
  function pintarGuirnalda() {
    const g = $(".guirnalda");
    const colores = ["#ff5a5a", "#ffd166", "#5ee6a8", "#6ab8ff", "#ff8ad8"];
    const n = Math.max(10, Math.floor(window.innerWidth / 38));
    g.innerHTML = "";
    for (let i = 0; i < n; i++) {
      const b = document.createElement("span");
      b.className = "bombilla";
      b.style.setProperty("--c", colores[i % colores.length]);
      b.style.setProperty("--d", (i % 5) * 0.45 + "s");
      g.appendChild(b);
    }
  }

  // ---------- Cabecera ----------
  function pintarCuenta() {
    $("#nombre").textContent = CONFIG.nombre;
    document.title = "El Adviento de " + CONFIG.nombre;
    const faltan = diasHasta(25);
    const el = $("#cuenta");
    const h = hoy();
    const enDiciembre = h.getFullYear() === CONFIG.anio && h.getMonth() === 11 && h.getDate() <= 24;

    if (faltan <= 0) {
      el.innerHTML = "<strong>¡Feliz Navidad!</strong> Ya puedes volver a leerlas todas ♥";
    } else if (enDiciembre) {
      el.innerHTML = `Hoy puedes abrir la casilla <strong>${h.getDate()}</strong> · faltan <strong>${faltan}</strong> ${faltan === 1 ? "día" : "días"} para Navidad`;
    } else {
      el.innerHTML = `Faltan <strong>${faltan}</strong> días para Navidad`;
    }
  }

  // ---------- Calendario ----------
  function ponerMiniatura(interior, info) {
    if (!info || !info.foto) return;
    const img = new Image();
    img.onload = () => {
      interior.style.backgroundImage = `url("${info.foto}")`;
      interior.classList.add("con-foto");
    };
    img.src = info.foto;
  }

  function pintarCalendario() {
    const abiertas = leerAbiertas();
    calendario.innerHTML = "";

    ORDEN.forEach((dia, i) => {
      const info = DIAS.find((d) => d.dia === dia);
      const estado = estadoDe(dia);
      const color = dia === 24 ? "p-verde" : COLORES[(i * 3 + dia) % COLORES.length];
      const abierta = abiertas.has(dia) && sePuedeAbrir(dia);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `casilla ${estado}`;
      if (dia === 24) btn.classList.add("grande");
      else if (ALTAS.has(dia)) btn.classList.add("alta");
      if (abierta) btn.classList.add("abierta");
      btn.dataset.dia = dia;
      btn.setAttribute("aria-label",
        `Día ${dia}` + (estado === "futuro" ? ", todavía cerrado" : estado === "hoy" ? ", ¡hoy!" : ""));

      const interior = document.createElement("div");
      interior.className = "interior";
      interior.innerHTML = `<span class="interior-corazon">♥</span><span class="interior-texto">Volver a leer</span>`;
      if (abierta) ponerMiniatura(interior, info);

      const puerta = document.createElement("div");
      puerta.className = `puerta ${color}`;
      const etiqueta = estado === "hoy" ? "¡Hoy!" : estado === "futuro" ? "🔒" : "";
      puerta.innerHTML =
        (dia === 24 ? `<span class="lazo"></span>` : `<span class="adorno">${ADORNOS[dia % ADORNOS.length]}</span>`) +
        `<span class="numero">${dia}</span>` +
        (etiqueta ? `<span class="candado">${etiqueta}</span>` : "");

      btn.append(interior, puerta);
      btn.addEventListener("click", () => alPulsar(btn, dia, info, interior));
      calendario.appendChild(btn);
    });
  }

  function alPulsar(btn, dia, info, interior) {
    if (!sePuedeAbrir(dia)) {
      btn.classList.remove("tiembla");
      void btn.offsetWidth;
      btn.classList.add("tiembla");
      const faltan = diasHasta(dia);
      if (faltan > 0) {
        avisar(faltan === 1
          ? "Paciencia… esta se abre mañana 💌"
          : `Paciencia… faltan ${faltan} días para abrir esta 💌`);
      } else {
        avisar("Esta casilla ya pasó ✨");
      }
      return;
    }

    if (btn.classList.contains("abierta")) {
      abrirCarta(dia, info);
      return;
    }

    btn.classList.add("abierta");
    guardarAbierta(dia);
    ponerMiniatura(interior, info);
    const r = btn.getBoundingClientRect();
    chispas(r.left + r.width / 2, r.top + r.height / 2);
    setTimeout(() => abrirCarta(dia, info), 700);
  }

  // ---------- Carta ----------
  let ultimoFoco = null;

  function abrirCarta(dia, info) {
    info = info || { titulo: "Sorpresa", mensaje: "", foto: null };
    ultimoFoco = document.activeElement;
    $("#aviso").classList.remove("visible");

    $("#carta-dia").textContent = `${dia} de diciembre`;
    $("#modal-titulo").textContent = info.titulo || "";
    $("#carta-mensaje").textContent = info.mensaje || "";
    $("#carta-firma").textContent = CONFIG.firma || "";

    const fig = $("#carta-foto");
    const img = $("#carta-img");
    fig.hidden = true;
    img.onload = null;
    img.removeAttribute("src");
    const cajaVideo = $("#carta-video-caja");
    const video = $("#carta-video");
    cajaVideo.hidden = true;
    video.pause();
    video.removeAttribute("src");
    video.removeAttribute("poster");
    if (info.video) {
      video.onloadedmetadata = () => { cajaVideo.hidden = false; };
      video.onerror = () => { cajaVideo.hidden = true; };
      if (info.foto) video.poster = info.foto;
      video.src = info.video;
      video.load();
    } else if (info.foto) {
      img.onload = () => { fig.hidden = false; };
      img.onerror = () => { fig.hidden = true; };
      img.alt = info.titulo || `Foto del día ${dia}`;
      img.src = info.foto;
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".cerrar").focus();
    if (dia === 24) setTimeout(() => lluviaDeChispas(), 300);
  }

  function cerrarCarta() {
    modal.hidden = true;
    $("#carta-video").pause();
    document.body.style.overflow = "";
    if (ultimoFoco) ultimoFoco.focus();
  }

  modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-cerrar]")) cerrarCarta();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) cerrarCarta();
  });

  // ---------- Aviso ----------
  let temporizadorAviso;
  function avisar(texto) {
    const a = $("#aviso");
    a.textContent = texto;
    a.classList.add("visible");
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => a.classList.remove("visible"), 2600);
  }

  // ---------- Chispas ----------
  const SIMBOLOS = ["✦", "★", "♥", "❄", "✧"];
  const TONOS = ["#f6dc9c", "#e3bc62", "#ff7b8a", "#ffffff", "#9fe3c2"];

  function chispas(x, y, n = 22) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.className = "chispa";
      s.textContent = SIMBOLOS[i % SIMBOLOS.length];
      const ang = Math.random() * Math.PI * 2;
      const dist = 50 + Math.random() * 110;
      s.style.left = x + "px";
      s.style.top = y + "px";
      s.style.setProperty("--x", Math.cos(ang) * dist + "px");
      s.style.setProperty("--y", Math.sin(ang) * dist + "px");
      s.style.setProperty("--r", (Math.random() * 360 - 180) + "deg");
      s.style.setProperty("--s", 10 + Math.random() * 14 + "px");
      s.style.setProperty("--c", TONOS[i % TONOS.length]);
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1200);
    }
  }

  function lluviaDeChispas() {
    for (let k = 0; k < 6; k++) {
      setTimeout(() => chispas(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight * 0.7, 16), k * 250);
    }
  }

  // ---------- Nieve ----------
  function nieve() {
    const c = $("#nieve");
    const ctx = c.getContext("2d");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let copos = [];
    let w, h;

    function ajustar() {
      const dpr = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(160, Math.floor((w * h) / 9000));
      copos = Array.from({ length: n }, () => nuevo(true));
    }
    function nuevo(inicio) {
      return {
        x: Math.random() * w,
        y: inicio ? Math.random() * h : -10,
        r: 0.8 + Math.random() * 2.6,
        v: 0.3 + Math.random() * 0.9,
        o: Math.random() * Math.PI * 2,
        a: 0.35 + Math.random() * 0.55,
      };
    }
    function dibujar() {
      ctx.clearRect(0, 0, w, h);
      for (const p of copos) {
        p.y += p.v;
        p.o += 0.01;
        p.x += Math.sin(p.o) * 0.4;
        if (p.y > h + 10) Object.assign(p, nuevo(false));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.a})`;
        ctx.fill();
      }
      requestAnimationFrame(dibujar);
    }
    window.addEventListener("resize", ajustar);
    ajustar();
    dibujar();
  }

  // ---------- Al llegar la medianoche, se actualiza solo ----------
  function programarMedianoche() {
    if (CONFIG.fechaSimulada) return;
    const ahora = new Date();
    const manana = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() + 1, 0, 0, 2);
    setTimeout(() => {
      pintarCuenta();
      pintarCalendario();
      programarMedianoche();
    }, manana - ahora);
  }

  // ---------- Inicio ----------
  pintarGuirnalda();
  pintarCuenta();
  pintarCalendario();
  nieve();
  programarMedianoche();
  window.addEventListener("resize", () => {
    clearTimeout(pintarGuirnalda._t);
    pintarGuirnalda._t = setTimeout(pintarGuirnalda, 200);
  });
})();
