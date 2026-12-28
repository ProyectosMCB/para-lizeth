// JUEGO: arma nuestro recuerdo (rompecabezas 3x3)
(function () {
    const tablero = document.getElementById("pzTablero"), msg = document.getElementById("pzMsg");
    if (!tablero) return;
    // Usa todas las fotos de la carpeta img (foto1, foto2, ...), sin repetir hasta verlas todas
    const EXT = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG"], MAX = 100;
    let bolsa = [], cargando = false;
    let orden = [], sel = null, movs = 0, src = "", listo = false;
    const armada = () => orden.every((p, i) => p === i);
  
    function pintar() {
      tablero.innerHTML = "";
      tablero.classList.toggle("lista", listo);
      orden.forEach((pieza, i) => {
        const b = document.createElement("button");
        b.setAttribute("aria-label", "Pieza en la posición " + (i + 1));
        b.style.backgroundImage = `url("${src}")`;
        b.style.backgroundPosition = `${(pieza % 3) * 50}% ${Math.floor(pieza / 3) * 50}%`;
        b.style.aspectRatio = tablero.dataset.ratio;
        if (sel === i) b.className = "sel";
        b.onclick = () => tocar(i);
        tablero.appendChild(b);
      });
    }
    function tocar(i) {
      if (listo) return;
      if (sel === null) { sel = i; return pintar(); }
      if (sel !== i) { [orden[sel], orden[i]] = [orden[i], orden[sel]]; movs++; }
      sel = null;
      listo = armada();
      msg.textContent = listo ? `¡Lo armaste en ${movs} movimientos, mi amor! Cada pieza encaja, como tú y yo.` : `Movimientos: ${movs}`;
      pintar();
    }
    const probar = (url) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = url; });
    async function buscarFoto(n) {
      for (const e of EXT) { const img = await probar(`img/foto${n}.${e}`); if (img) return img; }
      return null;
    }
    async function nueva() {
      if (cargando) return;
      cargando = true;
      let img = null, vueltas = 0;
      while (!img && vueltas < 2) {
        if (!bolsa.length) {
          vueltas++;
          bolsa = Array.from({ length: MAX }, (_, k) => k + 1).sort(() => Math.random() - 0.5);
        }
        img = await buscarFoto(bolsa.pop());
      }
      cargando = false;
      if (!img) { msg.textContent = "No encontré fotos. Revisa la carpeta img."; return; }
      src = img.getAttribute("src");
      tablero.dataset.ratio = img.naturalWidth / img.naturalHeight;
      orden = [0, 1, 2, 3, 4, 5, 6, 7, 8]; sel = null; movs = 0; listo = false; msg.textContent = "";
      do { orden.sort(() => Math.random() - 0.5); } while (armada());
      pintar();
    }
    document.getElementById("pzOtra").onclick = nueva;
    nueva();
  })();