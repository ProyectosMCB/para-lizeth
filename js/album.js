// ÁLBUM: busca solo img/fotoN y videos/videoN y arma un libro que pasa páginas.
(function () {
  const libro = document.getElementById("libro");
  if (!libro) return;
  const EXT = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG"];
  const VIDEOS_FUERA = [6]; // video6 se muestra en la página de juegos
  let actual = 0, ocupado = false, paginas = [];

  const frase = (p) => window.FRASES[p.id] ?? window.FRASES_EXTRA[p.orden % window.FRASES_EXTRA.length];

  const probarImg = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(src); i.onerror = () => ok(null); i.src = src; });
  async function foto(n) {
    for (const e of EXT) { const s = await probarImg(`img/foto${n}.${e}`); if (s) return { id: "foto" + n, src: s }; }
    return null;
  }
  async function video(n) {
    const src = `videos/video${n}.mp4`;
    if (location.protocol !== "file:") {
      try { const r = await fetch(src, { method: "HEAD" }); return r.ok ? { id: "video" + n, src, video: true } : null; } catch { return null; }
    }
    return new Promise((ok) => {
      const v = document.createElement("video"); v.preload = "metadata";
      v.onloadedmetadata = () => ok({ id: "video" + n, src, video: true }); v.onerror = () => ok(null); v.src = src;
    });
  }
  // Busca de 10 en 10 y para cuando pasan 20 números seguidos sin archivo
  async function buscar(fn, saltar = []) {
    const lista = []; let vacios = 0;
    for (let n = 1; n <= 400 && vacios < 2; n += 10) {
      const lote = await Promise.all(Array.from({ length: 10 }, (_, k) => saltar.includes(n + k) ? null : fn(n + k)));
      const hay = lote.filter(Boolean);
      vacios = hay.length ? 0 : vacios + 1;
      lista.push(...hay);
    }
    return lista;
  }

  const movil = () => matchMedia("(max-width: 760px)").matches;
  const porVista = () => (movil() ? 1 : 2);

  function pagina(i, lado) {
    const div = document.createElement("div");
    div.className = "hoja " + lado;
    const p = paginas[i];
    if (!p) { div.classList.add("guarda"); return div; }
    if (p.portada) {
      div.classList.add("portada");
      div.innerHTML = "<h2>Lizeth y Misael</h2><span>♥</span><p>Ocho meses de nosotros</p>";
      return div;
    }
    if (p.cierre) {
      div.classList.add("portada");
      div.innerHTML = "<h2>Continuará...</h2><span>♥</span><p>Faltan las fotos más bonitas: las que aún no nos tomamos.</p>";
      return div;
    }
    const marco = document.createElement("div"); marco.className = "marco";
    const m = document.createElement(p.video ? "video" : "img");
    if (p.video) { m.controls = true; m.playsInline = true; m.preload = "metadata"; m.src = p.src + "#t=0.5"; }
    else { m.src = p.src; m.alt = frase(p); m.onclick = () => abrir(p.src); }
    const t = document.createElement("p"); t.className = "frase-foto"; t.textContent = frase(p);
    marco.appendChild(m); div.append(marco, t);
    return div;
  }

  function contador() {
    const fin = Math.min(actual + porVista(), paginas.length);
    document.getElementById("hojaNum").textContent = (movil() || fin - actual < 2 ? `Página ${actual + 1}` : `Páginas ${actual + 1} y ${fin}`) + ` de ${paginas.length}`;
    document.getElementById("hojaAntes").disabled = actual === 0;
    document.getElementById("hojaDespues").disabled = actual + porVista() >= paginas.length;
  }
  // Tira de miniaturas para saltar a cualquier foto o video
  const tira = document.getElementById("tira");
  function armarTira() {
    paginas.forEach((p, i) => {
      if (!p.id) return;
      const b = document.createElement("button");
      b.type = "button"; b.dataset.i = i; b.setAttribute("aria-label", "Ir a " + p.id);
      if (p.video) b.textContent = "▶"; else b.style.backgroundImage = `url("${p.src}")`;
      b.onclick = () => {
        if (ocupado) return;
        libro.querySelectorAll("video").forEach((v) => v.pause());
        actual = i - (i % porVista()); pintar();
      };
      tira.appendChild(b);
    });
  }
  function marcarTira() {
    tira.querySelectorAll("button").forEach((b) => {
      const i = Number(b.dataset.i), activa = i >= actual && i < actual + porVista();
      b.classList.toggle("activa", activa);
      if (activa) tira.scrollLeft = b.offsetLeft - tira.offsetLeft - tira.clientWidth / 2;
    });
  }

  function pintar() {
    if (actual % porVista()) actual--;
    libro.innerHTML = "";
    libro.classList.toggle("una", movil());
    if (movil()) libro.appendChild(pagina(actual, "sola"));
    else libro.append(pagina(actual, "izq"), pagina(actual + 1, "der"));
    contador();
    marcarTira();
  }

  function pasar(d) {
    const paso = porVista(), destino = actual + d * paso;
    if (ocupado || destino < 0 || destino >= paginas.length) return;
    libro.querySelectorAll("video").forEach((v) => v.pause());
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { actual = destino; return pintar(); }
    ocupado = true;
    const vuela = document.createElement("div");
    let cara, dorso;
    libro.innerHTML = "";
    if (movil()) {
      vuela.className = "vuela sola " + (d > 0 ? "sale" : "entra");
      libro.appendChild(pagina(d > 0 ? destino : actual, "sola"));
      cara = pagina(d > 0 ? actual : destino, "sola");
      dorso = document.createElement("div"); dorso.className = "hoja guarda";
    } else if (d > 0) {
      vuela.className = "vuela adelante";
      libro.append(pagina(actual, "izq"), pagina(destino + 1, "der"));
      cara = pagina(actual + 1, "der"); dorso = pagina(destino, "izq");
    } else {
      vuela.className = "vuela atras";
      libro.append(pagina(destino, "izq"), pagina(actual + 1, "der"));
      cara = pagina(actual, "izq"); dorso = pagina(destino + 1, "der");
    }
    cara.classList.add("cara"); dorso.classList.add("dorso");
    vuela.append(cara, dorso); libro.appendChild(vuela);
    setTimeout(() => { actual = destino; ocupado = false; pintar(); }, 850);
  }

  function abrir(src) {
    const img = document.createElement("img"); img.src = src; img.alt = "";
    document.getElementById("contenidoVisor").replaceChildren(img);
    document.getElementById("visor").style.display = "flex";
  }

  document.getElementById("hojaAntes").onclick = () => pasar(-1);
  document.getElementById("hojaDespues").onclick = () => pasar(1);
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "VIDEO") return;
    if (e.key === "ArrowRight") pasar(1);
    if (e.key === "ArrowLeft") pasar(-1);
  });
  libro.addEventListener("click", (e) => {
    if (e.target.closest("video, img")) return;
    const r = libro.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
    if (x > 0.8) pasar(1); else if (x < 0.2) pasar(-1);
  });
  let x0 = null;
  libro.addEventListener("touchstart", (e) => { x0 = e.target.closest("video") ? null : e.touches[0].clientX; }, { passive: true });
  libro.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 45) pasar(dx < 0 ? 1 : -1);
  });
  let eraMovil = movil();
  addEventListener("resize", () => { if (movil() !== eraMovil) { eraMovil = movil(); ocupado = false; pintar(); } });

  libro.innerHTML = "<p class='cargando'>Abriendo nuestro álbum...</p>";
  Promise.all([buscar(foto), buscar(video, VIDEOS_FUERA)]).then(([fotos, videos]) => {
    // intercala los videos entre las fotos
    const todo = [...fotos], cada = Math.max(2, Math.floor(fotos.length / (videos.length + 1)));
    videos.forEach((v, k) => todo.splice(Math.min(todo.length, (k + 1) * cada + k), 0, v));
    todo.forEach((p, k) => (p.orden = k));
    paginas = [{ portada: true }, ...todo, { cierre: true }];
    armarTira();
    pintar();
  });
})();