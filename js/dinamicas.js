(function () {
    const mezclar = (a) => { a = [...a]; for (let k = a.length - 1; k > 0; k--) { const r = Math.floor(Math.random() * (k + 1)); [a[k], a[r]] = [a[r], a[k]]; } return a; };
    const H = '<span style="color:#e0112b">♥</span>';
  
    /* ---------- DINÁMICA 1: ¿QUIÉN LO DIJO? ---------- */
    const FRASES = [
      ["\"Así no era\"", "Lizeth"],
      ["\"Chulacas\" (queriendo decir chalacas)", "Misael"],
      ["\"Te amo hasta el infinito y más allá\"", "Misael"],
      ["\"Te amo\" casi sin voz, en el cine", "Lizeth"],
      ["\"¿Quieres ser mi enamorada?\"", "Misael"],
      ["\"Sí, sí quiero\"", "Lizeth"],
      ["\"Zambuco\"", "Lizeth"],
      ["\"Fotico\"", "Misael"],
      ["\"Será mi último cartucho\"", "Misael"],
      ["\"Épico\" y \"el top de top\"", "Lizeth"],
      ["\"Ven, acompáñame al cine, es para mi prima\"", "Lizeth"],
      ["\"Mis antenitas y mis cachetitos de bombón\"", "Misael"],
      ["\"My boy\"", "Lizeth"],
      ["\"Solo quiero que venga y salga de ti\"", "Lizeth"],
      ["\"Esperarte en el EPPO se ha vuelto una costumbre\"", "Misael"],
      ["\"Estoy aquí, aunque no pueda abrazarte\"", "Misael"]
    ];
    const zona = document.getElementById("quienZona"), qmsg = document.getElementById("quienMsg");
    if (zona) {
      let ronda = [], i = 0, pts = 0;
      function jugar() {
        ronda = mezclar(FRASES).slice(0, 8); i = 0; pts = 0; qmsg.textContent = ""; mostrar();
      }
      function mostrar() {
        if (i >= ronda.length) {
          zona.innerHTML = "";
          qmsg.innerHTML = "Acertaste " + pts + " de " + ronda.length + (pts === ronda.length ? ", ¡nos sabemos de memoria, mi amor! " : ", y igual te amo completito. ") + H + "<br>";
          const r = document.createElement("button"); r.className = "btn"; r.textContent = "Jugar otra vez"; r.onclick = jugar; qmsg.appendChild(r);
          return;
        }
        zona.innerHTML = "<p style='font-size:1.1rem;font-weight:600;margin-bottom:15px'>" + (i + 1) + "/" + ronda.length + " · " + ronda[i][0] + "</p><div id='quienOps' style='display:flex;flex-direction:column;gap:10px;max-width:320px;margin:0 auto'></div>";
        ["Misael", "Lizeth"].forEach((n) => {
          const b = document.createElement("button"); b.className = "btn-opcion-juego"; b.textContent = n;
          b.onclick = () => {
            if (n === ronda[i][1]) { pts++; qmsg.textContent = "¡Correcto!"; } else { qmsg.textContent = "Era " + ronda[i][1] + "."; }
            i++; setTimeout(() => { qmsg.textContent = ""; mostrar(); }, 900);
          };
          document.getElementById("quienOps").appendChild(b);
        });
      }
      jugar();
    }
  
    /* ---------- DINÁMICA 2: RAZONES PARA AMARTE ---------- */
    const RAZONES = [
      "Porque tu \"hola\" me arregla un día entero.",
      "Por cómo se te achinan los ojitos cuando te ríes de verdad.",
      "Porque contigo el silencio también se siente bonito.",
      "Por tus cachetitos, que no me canso de mirar.",
      "Porque me haces querer ser un mejor hombre.",
      "Por la forma en que dices las cosas, de frente y sin rodeos.",
      "Porque te esfuerzas por tus sueños aun cuando estás cansada.",
      "Por tus abrazos, donde se me olvida lo que me preocupaba.",
      "Porque te acuerdas de detalles que yo creía que nadie notaba.",
      "Por tu carita seria cuando te aguantas la risa.",
      "Porque incluso enojada me sigues pareciendo preciosa.",
      "Por cómo se siente tu mano dentro de la mía.",
      "Porque me cuidas a tu manera, y tu manera me encanta.",
      "Porque contigo puedo ser yo, sin disfraz.",
      "Por tus ocurrencias, que nadie más podría inventar.",
      "Porque elegiste conversar cuando era más fácil rendirse.",
      "Por tu cabello y ese olor que se queda conmigo.",
      "Porque me alegras hasta con un audio de pocos segundos.",
      "Porque tu familia se te nota en lo noble que eres.",
      "Porque imagino el futuro y en todas las versiones estás tú.",
      "Por tus besos, que todavía me ponen nervioso.",
      "Porque me celebras como si mis logros fueran tuyos.",
      "Porque lo simple contigo se vuelve recuerdo.",
      "Porque eres valiente, aunque a veces no te des cuenta.",
      "Porque me dejas cuidarte.",
      "Por tu voz cuando te pones cariñosa.",
      "Porque nuestro idioma solo lo entendemos los dos.",
      "Porque el 30 de cada mes ahora es mi fecha favorita.",
      "Porque sí, sin condiciones y sin fecha de vencimiento.",
      "Porque eres tú, mi Lizeth, y con eso me basta."
];
    const btn = document.getElementById("razonBtn"), txt = document.getElementById("razonTexto"), cont = document.getElementById("razonCont");
    if (btn) {
      let bolsa = [], vistas = 0;
      btn.onclick = () => {
        if (!bolsa.length) { bolsa = mezclar(RAZONES); if (vistas) cont.textContent = ""; }
        txt.innerHTML = H + " " + bolsa.pop() + " " + H;
        vistas++; cont.textContent = "Razón " + vistas + " de " + RAZONES.length + " (y faltan millones)";
        if (!bolsa.length) { vistas = 0; }
      };
    }
  })();