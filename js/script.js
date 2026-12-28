// CONTADOR DE DÍAS Y PRÓXIMO MES
(function () {
  const inicio = new Date(2026, 3, 30), hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const DIA = 86400000;
  const caja = document.getElementById("diasJuntos");
  if (caja) {
    const dias = Math.max(0, Math.round((hoy - inicio) / DIA));
    const t0 = performance.now();
    (function sube(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / 1600));
      caja.textContent = Math.round(dias * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(sube);
    })(t0);
  }
  const prox = document.getElementById("proximoMes");
  if (prox) {
    // día 30 de cada mes (en febrero, el último día)
    const dia30 = (a, m) => new Date(a, m, Math.min(30, new Date(a, m + 1, 0).getDate()));
    let f = dia30(hoy.getFullYear(), hoy.getMonth());
    if (f < hoy) f = dia30(hoy.getFullYear(), hoy.getMonth() + 1);
    const n = (f.getFullYear() - 2026) * 12 + f.getMonth() - 3;
    const faltan = Math.round((f - hoy) / DIA);
    prox.textContent = faltan === 0 ? `¡Hoy cumplimos ${n} meses, mi amor!` : `${faltan === 1 ? "Falta 1 día" : "Faltan " + faltan + " días"} para cumplir ${n} meses.`;
  }
})();

// CORAZONES QUE SUBEN Y CHISPITAS AL TOCAR
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colores = ["#ff4f7b", "#ffc15e", "#ff8fa3", "#b89cff"];
  function corazon(clase, x, y) {
    const c = document.createElement("span");
    c.className = clase; c.textContent = "♥"; c.setAttribute("aria-hidden", "true");
    c.style.left = x; if (y) c.style.top = y;
    c.style.color = colores[Math.floor(Math.random() * colores.length)];
    c.style.fontSize = 12 + Math.random() * 18 + "px";
    c.style.setProperty("--dx", Math.random() * 120 - 60 + "px");
    document.body.appendChild(c);
    c.addEventListener("animationend", () => c.remove());
  }
  setInterval(() => { if (!document.hidden) corazon("heart", Math.random() * 96 + "vw"); }, 900);
  document.addEventListener("pointerdown", (e) => {
    for (let i = 0; i < 4; i++) corazon("chispa", e.clientX - 8 + "px", e.clientY - 8 + "px");
  });
})();

// SOBRE DE LA CARTA
(function () {
  const sobre = document.getElementById("sobre");
  if (!sobre) return;
  sobre.addEventListener("click", () => {
    sobre.classList.add("abierto");
    setTimeout(() => {
      document.getElementById("sobreZona").hidden = true;
      document.getElementById("carta").hidden = false;
    }, 1100);
  });
})();

// VISOR (álbum)
(function () {
  const visor = document.getElementById("visor"), cerrar = document.getElementById("cerrar");
  if (!visor || !cerrar) return;
  const salir = () => { visor.style.display = "none"; document.getElementById("contenidoVisor").innerHTML = ""; };
  cerrar.addEventListener("click", salir);
  visor.addEventListener("click", (e) => { if (e.target === visor || e.target.id === "contenidoVisor") salir(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" || (e.key === "Enter" && e.target === cerrar)) salir(); });
})();
