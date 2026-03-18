const tabs = Array.from(document.querySelectorAll(".tab"));
const gameModes = Array.from(document.querySelectorAll(".game-mode"));
const selectorBaseWrap = document.getElementById("selectorBaseWrap");
const selectorBaseLabel = document.getElementById("selectorBaseLabel");
const selectorBase = document.getElementById("selectorBase");
const nivelSelect = document.getElementById("nivelSelect");
const cantidadSelect = document.getElementById("cantidadSelect");
const iniciarBtn = document.getElementById("iniciarBtn");
const comprobarBtn = document.getElementById("comprobarBtn");
const pistaBtn = document.getElementById("pistaBtn");
const saltarBtn = document.getElementById("saltarBtn");
const respuestaInput = document.getElementById("respuestaInput");
const zonaJuego = document.getElementById("zonaJuego");
const comboEsquema = document.getElementById("comboEsquema");
const answerArea = document.querySelector(".answer-area");
const gameBanner = document.getElementById("gameBanner");
const timerDisplay = document.getElementById("timerDisplay");
const timerValue = document.getElementById("timerValue");

const preguntaTexto = document.getElementById("preguntaTexto");
const mensaje = document.getElementById("mensaje");
const pista = document.getElementById("pista");
const tipsTitulo = document.getElementById("tipsTitulo");
const tipsLista = document.getElementById("tipsLista");

const aciertosEl = document.getElementById("aciertos");
const rachaEl = document.getElementById("racha");
const estrellasEl = document.getElementById("estrellas");
const pasoEl = document.getElementById("paso");
const barraEl = document.getElementById("barra");

const animoAcierto = [
  "Excelente, lo lograste.",
  "Muy bien, vas genial.",
  "Perfecto, sigue asi.",
  "Buen trabajo, campeona.",
  "Cada vez mejor."
];

const animoError = [
  "No pasa nada, intentemos otra vez.",
  "Aprender lleva tiempo. Tu puedes.",
  "Respira y prueba de nuevo.",
  "Vamos con calma, paso a paso."
];

let preguntas = [];
let indice = 0;
let aciertos = 0;
let racha = 0;
let estrellas = 0;
let bloqueado = true;
let modoActual = "suma";
let juegoActual = "clasico";
let comboEstado = { linea1: false, linea2: false };
let segundosRestantes = 60;
let cronometroId = null;
let tiempoTerminado = false;
let siguientePreguntaTimeoutId = null;

const tipsPorModo = {
  suma: {
    titulo: "Trucos rapidos de suma",
    items: [
      "<strong>+10:</strong> sube una decena completa.",
      "<strong>Dobles:</strong> 8 + 8 o 9 + 9 aceleran el calculo.",
      "<strong>Descomponer:</strong> 17 + 6 = 17 + 3 + 3.",
      "<strong>Meta:</strong> consigue 3 aciertos seguidos."
    ]
  },
  resta: {
    titulo: "Trucos rapidos de resta",
    items: [
      "<strong>Hacia atras:</strong> cuenta hacia atras de 2 en 2 o 5 en 5.",
      "<strong>Compensa:</strong> 40 - 19 = 40 - 20 + 1.",
      "<strong>Visual:</strong> piensa en quitar piezas de un bloque.",
      "<strong>Meta:</strong> mantener la calma ayuda mucho."
    ]
  },
  multiplicacion: {
    titulo: "Trucos rapidos de multiplicacion",
    items: [
      "<strong>x2:</strong> sumar dos veces el mismo numero.",
      "<strong>x5:</strong> termina en 0 o 5.",
      "<strong>x10:</strong> agrega un cero.",
      "<strong>Meta:</strong> junta estrellas por cada acierto."
    ]
  },
  division: {
    titulo: "Trucos rapidos de division",
    items: [
      "<strong>Relacion:</strong> si 6 x 4 = 24, entonces 24 / 6 = 4.",
      "<strong>Chequeo:</strong> multiplica tu respuesta para comprobar.",
      "<strong>Paso a paso:</strong> usa grupos iguales.",
      "<strong>Meta:</strong> busca resultados exactos."
    ]
  },
  combinadas: {
    titulo: "Trucos de operaciones combinadas",
    items: [
      "<strong>Orden:</strong> parentesis/corchetes, luego multiplicacion/division, luego suma/resta.",
      "<strong>Separar:</strong> resuelve por partes pequeñas.",
      "<strong>Revisa:</strong> una cuenta corta para confirmar.",
      "<strong>Meta:</strong> piensa, resuelve y celebra."
    ]
  }
};

const parametroPorModo = {
  suma: {
    label: "Base de suma",
    defaultValue: "libre",
    options: [
      { value: "libre", text: "Sin base fija" },
      { value: "10", text: "Base 10" },
      { value: "20", text: "Base 20" },
      { value: "50", text: "Base 50" }
    ]
  },
  resta: {
    label: "Base de resta",
    defaultValue: "libre",
    options: [
      { value: "libre", text: "Sin base fija" },
      { value: "20", text: "Alrededor de 20" },
      { value: "50", text: "Alrededor de 50" },
      { value: "100", text: "Alrededor de 100" }
    ]
  },
  multiplicacion: {
    label: "Tabla base",
    defaultValue: "mix",
    options: [
      { value: "2", text: "Tabla del 2" },
      { value: "3", text: "Tabla del 3" },
      { value: "4", text: "Tabla del 4" },
      { value: "5", text: "Tabla del 5" },
      { value: "6", text: "Tabla del 6" },
      { value: "7", text: "Tabla del 7" },
      { value: "8", text: "Tabla del 8" },
      { value: "9", text: "Tabla del 9" },
      { value: "10", text: "Tabla del 10" },
      { value: "mix", text: "Mezcla" }
    ]
  },
  division: {
    label: "Divisor base",
    defaultValue: "mix",
    options: [
      { value: "2", text: "Dividir por 2" },
      { value: "3", text: "Dividir por 3" },
      { value: "4", text: "Dividir por 4" },
      { value: "5", text: "Dividir por 5" },
      { value: "6", text: "Dividir por 6" },
      { value: "7", text: "Dividir por 7" },
      { value: "8", text: "Dividir por 8" },
      { value: "9", text: "Dividir por 9" },
      { value: "10", text: "Dividir por 10" },
      { value: "mix", text: "Divisor mixto" }
    ]
  },
  combinadas: {
    label: "Tipo combinada",
    defaultValue: "mix",
    options: [
      { value: "mix", text: "Mixtas" },
      { value: "sumamul", text: "Suma y multiplicacion" },
      { value: "mulresta", text: "Multiplicacion y resta" },
      { value: "parentesis", text: "Con parentesis" }
    ]
  }
};

function nombreJuego(id) {
  if (id === "contrarreloj") return "Contrarreloj";
  return "Clasico";
}

function detenerCronometro() {
  if (cronometroId) {
    clearInterval(cronometroId);
    cronometroId = null;
  }
}

function limpiarSiguientePregunta() {
  if (siguientePreguntaTimeoutId) {
    clearTimeout(siguientePreguntaTimeoutId);
    siguientePreguntaTimeoutId = null;
  }
}

function programarSiguientePregunta(delayMs) {
  limpiarSiguientePregunta();
  siguientePreguntaTimeoutId = setTimeout(() => {
    siguientePreguntaTimeoutId = null;
    if (!bloqueado) {
      mostrarPregunta();
    }
  }, delayMs);
}

function numeroRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function rangoPorNivel(nivel, operacion = modoActual) {
  if (operacion === "suma" || operacion === "resta") {
    if (nivel === "facil") return { min: 0, max: 10 };
    if (nivel === "medio") return { min: 3, max: 20 };
    return { min: 8, max: 35 };
  }

  if (nivel === "facil") return { min: 1, max: 12 };
  if (nivel === "medio") return { min: 3, max: 30 };
  return { min: 6, max: 60 };
}

function listaMultiplicadores(nivel) {
  if (nivel === "facil") return [1, 2, 3, 4, 5, 6];
  if (nivel === "medio") return [2, 3, 4, 5, 6, 7, 8, 9, 10];
  return [3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
}

function formatearOperacion(texto) {
  return texto.replaceAll(" x ", " × ").replaceAll(" / ", " ÷ ");
}

function renderEsquemaCombinada(desglose) {
  const topRow = `
    <div class="combo-work-row">
      <div class="combo-cell"><span class="combo-ref">${desglose.refs[0]}</span><input class="combo-box combo-input combo-input-locked" data-line="1" data-index="0" inputmode="numeric" value="${desglose.top[0]}" disabled></div>
      <span class="combo-sign">×</span>
      <div class="combo-cell"><span class="combo-ref">${desglose.refs[1]}</span><input class="combo-box combo-input" data-line="1" data-index="1" inputmode="numeric"></div>
      <span class="combo-sign">−</span>
      <div class="combo-cell"><span class="combo-ref">${desglose.refs[2]}</span><input class="combo-box combo-input combo-input-locked" data-line="1" data-index="2" inputmode="numeric" value="${desglose.top[2]}" disabled></div>
      <span class="combo-sign">÷</span>
      <div class="combo-cell"><span class="combo-ref">${desglose.refs[3]}</span><input class="combo-box combo-input" data-line="1" data-index="3" inputmode="numeric"></div>
      <span class="combo-sign">=</span>
    </div>
    <button class="combo-validate-btn" data-validate-line="1">Validar linea 1</button>
  `;

  const bottomRow = `
    <div class="combo-work-row combo-work-row-bottom">
      <div class="combo-cell"><div class="combo-ref">Resultado de ×</div><input class="combo-box combo-box-result combo-input" data-line="2" data-index="0" inputmode="numeric" disabled></div>
      <span class="combo-sign">−</span>
      <div class="combo-cell"><div class="combo-ref">Resultado de ÷</div><input class="combo-box combo-box-result combo-input" data-line="2" data-index="1" inputmode="numeric" disabled></div>
      <span class="combo-sign">=</span>
      <div class="combo-cell"><div class="combo-ref">Resultado final</div><input class="combo-box combo-box-final combo-input" data-line="2" data-index="2" inputmode="numeric" disabled></div>
    </div>
    <button class="combo-validate-btn" data-validate-line="2" disabled>Validar linea 2</button>
  `;

  return `${topRow}${bottomRow}`;
}

function compararLinea(linea, esperados) {
  const inputs = Array.from(comboEsquema.querySelectorAll(`.combo-input[data-line="${linea}"]`));
  if (inputs.length !== esperados.length) return false;

  for (let i = 0; i < inputs.length; i += 1) {
    if (inputs[i].disabled) {
      const fijo = Number(inputs[i].value);
      if (Number.isNaN(fijo) || fijo !== esperados[i]) return false;
      continue;
    }
    const valorTexto = inputs[i].value.trim();
    if (valorTexto === "") return false;
    const valor = Number(valorTexto);
    if (Number.isNaN(valor) || valor !== esperados[i]) return false;
  }

  return true;
}

function bloquearLinea(linea) {
  const inputs = comboEsquema.querySelectorAll(`.combo-input[data-line="${linea}"]`);
  inputs.forEach((input) => {
    input.disabled = true;
    input.classList.add("is-correct");
  });
}

function habilitarLinea(linea) {
  const inputs = comboEsquema.querySelectorAll(`.combo-input[data-line="${linea}"]`);
  inputs.forEach((input) => {
    if (!input.classList.contains("combo-input-locked")) {
      input.disabled = false;
    }
  });
}

function marcarLineaError(linea) {
  const inputs = comboEsquema.querySelectorAll(`.combo-input[data-line="${linea}"]`);
  inputs.forEach((input) => {
    input.classList.remove("is-error");
    void input.offsetWidth;
    input.classList.add("is-error");
  });
}

function resolverAcierto() {
  aciertos += 1;
  racha += 1;
  agregarEstrellas(1);
  if (racha > 0 && racha % 3 === 0) {
    agregarEstrellas(2);
  }
  aciertosEl.textContent = String(aciertos);
  rachaEl.textContent = String(racha);
  marcarMensaje(animoAcierto[numeroRandom(0, animoAcierto.length - 1)], "ok");
  celebrar();
  indice += 1;
  actualizarBarra();
  programarSiguientePregunta(550);
}

function resolverError(actual) {
  racha = 0;
  rachaEl.textContent = "0";
  marcarMensaje(`${animoError[numeroRandom(0, animoError.length - 1)]} Resultado correcto: ${actual.resultado}.`, "warn");
  indice += 1;
  actualizarBarra();
  programarSiguientePregunta(850);
}

function iniciarContrarreloj() {
  detenerCronometro();
  segundosRestantes = 60;
  timerValue.textContent = String(segundosRestantes);
  timerDisplay.hidden = false;
  cronometroId = setInterval(() => {
    if (bloqueado) {
      detenerCronometro();
      return;
    }

    segundosRestantes -= 1;
    timerValue.textContent = String(Math.max(0, segundosRestantes));
    if (segundosRestantes <= 0) {
      tiempoTerminado = true;
      finalizarRonda();
    }
  }, 1000);
}

function validarLineaCombinada(linea) {
  if (bloqueado || modoActual !== "combinadas") return;
  const actual = preguntas[indice];
  if (!actual || !actual.desglose) return;

  if (linea === 1) {
    if (!compararLinea(1, actual.desglose.top)) {
      marcarLineaError(1);
      marcarMensaje("Linea 1 aun tiene un resultado incorrecto. Revisa parentesis y operaciones.", "warn");
      return;
    }

    comboEstado.linea1 = true;
    bloquearLinea(1);
    habilitarLinea(2);
    const btnLinea2 = comboEsquema.querySelector("[data-validate-line='2']");
    if (btnLinea2) btnLinea2.disabled = false;
    marcarMensaje("Linea 1 correcta. Ahora valida la linea 2.", "ok");
    return;
  }

  if (!comboEstado.linea1) {
    marcarMensaje("Primero valida la linea 1.", "warn");
    return;
  }

  if (!compararLinea(2, actual.desglose.bottom)) {
    marcarLineaError(2);
    marcarMensaje("Linea 2 aun tiene un resultado incorrecto. Intentalo de nuevo.", "warn");
    return;
  }

  comboEstado.linea2 = true;
  bloquearLinea(2);
  resolverAcierto();
}

function actualizarSelectorPorModo() {
  const config = parametroPorModo[modoActual];
  selectorBaseLabel.textContent = config.label;
  selectorBase.innerHTML = config.options
    .map((opt) => `<option value="${opt.value}">${opt.text}</option>`)
    .join("");
  selectorBase.value = config.defaultValue;
}

function crearPreguntaSuma(nivel) {
  const { min, max } = rangoPorNivel(nivel, "suma");
  const base = selectorBase.value;
  const a = base === "libre" ? numeroRandom(min, max) : Number(base);
  const b = numeroRandom(min, max);
  return {
    texto: `${a} + ${b} = ?`,
    resultado: a + b,
    pista: `Pista: ${a} + ${b} es juntar dos cantidades.`
  };
}

function crearPreguntaResta(nivel) {
  const { min, max } = rangoPorNivel(nivel, "resta");
  const base = selectorBase.value;
  const mayor = base === "libre"
    ? numeroRandom(min + 3, max + 6)
    : Number(base) + numeroRandom(0, Math.max(3, Math.floor((max - min) / 2)));
  const menor = numeroRandom(min, Math.max(min, mayor - 1));
  return {
    texto: `${mayor} - ${menor} = ?`,
    resultado: mayor - menor,
    pista: `Pista: piensa cuanto falta de ${menor} para llegar a ${mayor}.`
  };
}

function crearPreguntaMultiplicacion(nivel) {
  const tablaElegida = selectorBase.value;
  const multiplicadores = listaMultiplicadores(nivel);
  const factorB = multiplicadores[numeroRandom(0, multiplicadores.length - 1)];
  const factorA = tablaElegida === "mix" ? numeroRandom(2, 10) : Number(tablaElegida);

  return {
    texto: `${factorA} x ${factorB} = ?`,
    resultado: factorA * factorB,
    pista: `Pista: ${factorA} x ${factorB} es sumar ${factorA} ${factorB} veces.`
  };
}

function crearPreguntaDivision(nivel) {
  const multiplicadores = listaMultiplicadores(nivel);
  const divisorBase = selectorBase.value;
  const divisor = divisorBase === "mix"
    ? multiplicadores[numeroRandom(0, multiplicadores.length - 1)]
    : Number(divisorBase);
  const cociente = multiplicadores[numeroRandom(0, multiplicadores.length - 1)];
  const dividendo = divisor * cociente;

  return {
    texto: `${dividendo} / ${divisor} = ?`,
    resultado: cociente,
    pista: `Pista: busca que numero por ${divisor} da ${dividendo}.`
  };
}

function crearPreguntaCombinada(nivel) {
  const { min, max } = rangoPorNivel(nivel);
  const preferencia = selectorBase.value;
  const a = numeroRandom(2, preferencia === "sumamul" ? 8 : 10);
  const b = numeroRandom(Math.max(1, Math.floor(min / 4)), Math.max(3, Math.floor(max / 6)));
  const c = numeroRandom(2, 9);
  const e = numeroRandom(2, 9);
  const f = numeroRandom(2, 9);

  const suma1 = b + c;
  const suma2 = e + f;
  const left = a * suma1;

  // Fuerza una division exacta para no generar decimales.
  const cocienteDivision = preferencia === "parentesis" ? numeroRandom(1, 6) : numeroRandom(1, 4);
  const d = suma2 * cocienteDivision;
  const resultado = left - cocienteDivision;

  return {
    texto: `[${a} x (${b} + ${c})] - [${d} / (${e} + ${f})] = ?`,
    resultado,
    pista: `Pista: primero resuelve parentesis/corchetes, luego multiplicacion/division y al final suma/resta.`,
    orden: "Desglose: 1) Parentesis/Corchetes  2) Multiplicacion/Division  3) Suma/Resta",
    desglose: {
      refs: [`${a}`, `(${b} + ${c})`, `${d}`, `(${e} + ${f})`],
      top: [a, suma1, d, suma2],
      bottom: [left, cocienteDivision, resultado]
    }
  };
}

function crearPregunta() {
  const nivel = nivelSelect.value;
  if (modoActual === "suma") return crearPreguntaSuma(nivel);
  if (modoActual === "resta") return crearPreguntaResta(nivel);
  if (modoActual === "multiplicacion") return crearPreguntaMultiplicacion(nivel);
  if (modoActual === "division") return crearPreguntaDivision(nivel);
  return crearPreguntaCombinada(nivel);
}

function actualizarTips() {
  const config = tipsPorModo[modoActual];
  tipsTitulo.textContent = config.titulo;
  tipsLista.innerHTML = config.items.map((item) => `<li>${item}</li>`).join("");
}

function actualizarJuegoUI() {
  const combinadas = modoActual === "combinadas";
  if (juegoActual !== "clasico" && juegoActual !== "contrarreloj") {
    juegoActual = "clasico";
  }
  const juegoForzado = combinadas ? "clasico" : juegoActual;
  if (combinadas) {
    juegoActual = "clasico";
  }

  gameModes.forEach((btn) => {
    const esActual = btn.dataset.game === juegoForzado;
    btn.classList.toggle("is-active", esActual);
    btn.setAttribute("aria-selected", String(esActual));
    btn.disabled = combinadas && btn.dataset.game !== "clasico";
  });

  gameBanner.textContent = `Juego activo: ${nombreJuego(juegoForzado)}`;
}

function aplicarTemaOperacion() {
  zonaJuego.classList.remove("op-suma", "op-resta", "op-multiplicacion", "op-division");
  if (modoActual === "suma") zonaJuego.classList.add("op-suma");
  if (modoActual === "resta") zonaJuego.classList.add("op-resta");
  if (modoActual === "multiplicacion") zonaJuego.classList.add("op-multiplicacion");
  if (modoActual === "division") zonaJuego.classList.add("op-division");
}

function actualizarModoUI() {
  tabs.forEach((tab) => {
    const activo = tab.dataset.mode === modoActual;
    tab.classList.toggle("is-active", activo);
    tab.setAttribute("aria-selected", String(activo));
  });

  selectorBaseWrap.hidden = false;
  actualizarSelectorPorModo();
  zonaJuego.classList.toggle("is-combo", modoActual === "combinadas");
  aplicarTemaOperacion();
  actualizarJuegoUI();
  answerArea.hidden = modoActual === "combinadas";
  if (modoActual !== "combinadas") {
    comboEsquema.hidden = true;
    comboEsquema.innerHTML = "";
  }
  actualizarTips();
}

function agregarEstrellas(valor) {
  estrellas += valor;
  estrellasEl.textContent = String(estrellas);
}

function mensajeInicio() {
  if (modoActual === "combinadas") {
    return "Modo combinadas activo. Resuelve por partes.";
  }
  if (juegoActual === "contrarreloj") {
    return `Modo ${modoActual} en contrarreloj. Tienes 60 segundos.`;
  }
  return `Modo ${modoActual} activo. Tu puedes.`;
}

function crearRonda() {
  detenerCronometro();
  limpiarSiguientePregunta();
  tiempoTerminado = false;
  const cantidad = Number(cantidadSelect.value);
  preguntas = Array.from({ length: cantidad }, () => crearPregunta());

  // Evita preguntas iguales consecutivas para mantener el ritmo.
  for (let i = 1; i < preguntas.length; i += 1) {
    if (preguntas[i].texto === preguntas[i - 1].texto) {
      preguntas[i] = crearPregunta();
    }
  }

  indice = 0;
  aciertos = 0;
  racha = 0;
  bloqueado = false;
  comboEstado = { linea1: false, linea2: false };
  actualizarJuegoUI();

  aciertosEl.textContent = "0";
  rachaEl.textContent = "0";
  estrellasEl.textContent = String(estrellas);
  barraEl.style.width = "0%";
  pista.hidden = true;
  pista.textContent = "";
  mensaje.textContent = mensajeInicio();
  mensaje.className = "message";

  const esCombinadas = modoActual === "combinadas";

  answerArea.hidden = esCombinadas;
  respuestaInput.disabled = esCombinadas;
  comprobarBtn.disabled = esCombinadas;
  pistaBtn.disabled = false;
  saltarBtn.disabled = false;
  timerDisplay.hidden = juegoActual !== "contrarreloj" || esCombinadas;

  if (juegoActual === "contrarreloj" && !esCombinadas) {
    iniciarContrarreloj();
  }

  mostrarPregunta();
  if (!esCombinadas) {
    respuestaInput.focus();
  }
}

function mostrarPregunta() {
  if (indice >= preguntas.length) {
    finalizarRonda();
    return;
  }

  const actual = preguntas[indice];
  const expresion = formatearOperacion(actual.texto);
  if (modoActual === "combinadas") {
    const orden = actual.orden || "Desglose: 1) Parentesis/Corchetes  2) Multiplicacion/Division  3) Suma/Resta";
    preguntaTexto.innerHTML = `
      <span class="combo-chip">Combinada</span>
      <span class="combo-main">${expresion}</span>
      <span class="combo-order">${orden}</span>
    `;
    comboEstado = { linea1: false, linea2: false };
    comboEsquema.hidden = false;
    comboEsquema.innerHTML = renderEsquemaCombinada(actual.desglose);
    const btnLinea1 = comboEsquema.querySelector("[data-validate-line='1']");
    const btnLinea2 = comboEsquema.querySelector("[data-validate-line='2']");
    if (btnLinea1) {
      btnLinea1.addEventListener("click", () => validarLineaCombinada(1));
    }
    if (btnLinea2) {
      btnLinea2.addEventListener("click", () => validarLineaCombinada(2));
    }
  } else {
    preguntaTexto.textContent = expresion;
    comboEsquema.hidden = true;
    comboEsquema.innerHTML = "";
    answerArea.hidden = false;
    respuestaInput.focus();
  }
  pasoEl.textContent = `${indice + 1}/${preguntas.length}`;
  respuestaInput.value = "";
  pista.hidden = true;
  pista.textContent = "";
}

function actualizarBarra() {
  const progreso = ((indice) / preguntas.length) * 100;
  barraEl.style.width = `${progreso}%`;
}

function marcarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = `message ${tipo}`;
}

function celebrar() {
  preguntaTexto.classList.remove("pop");
  void preguntaTexto.offsetWidth;
  preguntaTexto.classList.add("pop");
}

function revisarRespuesta() {
  if (bloqueado || indice >= preguntas.length) return;
  if (modoActual === "combinadas") {
    marcarMensaje("En combinadas usa los botones de validar por linea.", "warn");
    return;
  }

  const actual = preguntas[indice];
  const respuesta = Number(respuestaInput.value);

  if (Number.isNaN(respuestaInput.valueAsNumber) || respuestaInput.value.trim() === "") {
    marcarMensaje("Escribe un numero para continuar.", "warn");
    return;
  }

  if (respuesta === actual.resultado) {
    resolverAcierto();
  } else {
    resolverError(actual);
  }
}

function construirPista(a, b) {
  return `Pista: ${a} ${b}`;
}

function verPista() {
  if (bloqueado || indice >= preguntas.length) return;
  const actual = preguntas[indice];
  pista.hidden = false;
  pista.textContent = actual.pista || construirPista("", "piensa paso a paso");
}

function saltarPregunta() {
  if (bloqueado || indice >= preguntas.length) return;
  racha = 0;
  rachaEl.textContent = "0";
  const actual = preguntas[indice];
  marcarMensaje(`Saltada. La respuesta era ${actual.resultado}.`, "warn");
  indice += 1;
  actualizarBarra();
  programarSiguientePregunta(600);
}

function finalizarRonda() {
  bloqueado = true;
  detenerCronometro();
  limpiarSiguientePregunta();
  respuestaInput.disabled = true;
  comprobarBtn.disabled = true;
  pistaBtn.disabled = true;
  saltarBtn.disabled = true;
  barraEl.style.width = "100%";

  const porcentaje = Math.round((aciertos / preguntas.length) * 100);
  pasoEl.textContent = `${preguntas.length}/${preguntas.length}`;

  let cierre = "Excelente mision. Sigue practicando para hacerlo aun mas facil.";
  if (porcentaje >= 90) cierre = "Increible. Superaste la mision con nivel pro.";
  else if (porcentaje >= 70) cierre = "Muy buen avance. Ya se nota tu esfuerzo.";
  else if (porcentaje >= 50) cierre = "Buen intento. Cada mision te hace mas fuerte.";
  if (tiempoTerminado) cierre = "Tiempo agotado. Hiciste un gran esfuerzo.";

  preguntaTexto.textContent = `Mision terminada: ${aciertos}/${preguntas.length}`;
  marcarMensaje(`${cierre} Puntaje: ${porcentaje}%. Estrellas totales: ${estrellas}.`, porcentaje >= 70 ? "ok" : "warn");
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    modoActual = tab.dataset.mode;
    actualizarModoUI();
    if (!bloqueado) {
      detenerCronometro();
      limpiarSiguientePregunta();
      bloqueado = true;
      respuestaInput.disabled = true;
      comprobarBtn.disabled = true;
      pistaBtn.disabled = true;
      saltarBtn.disabled = true;
      answerArea.hidden = modoActual === "combinadas";
      preguntaTexto.textContent = "Modo cambiado. Pulsa Comenzar mision.";
      comboEsquema.hidden = true;
      comboEsquema.innerHTML = "";
      marcarMensaje("Configuracion lista. Inicia una nueva mision.", "ok");
      pasoEl.textContent = "0/0";
      barraEl.style.width = "0%";
    }
  });
});

gameModes.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.disabled) return;
    juegoActual = btn.dataset.game;
    actualizarJuegoUI();
    if (!bloqueado) {
      detenerCronometro();
      limpiarSiguientePregunta();
      bloqueado = true;
      preguntaTexto.textContent = "Juego cambiado. Pulsa Comenzar mision.";
      comboEsquema.hidden = true;
      comboEsquema.innerHTML = "";
      answerArea.hidden = modoActual === "combinadas";
      timerDisplay.hidden = true;
      marcarMensaje("Listo. Inicia una nueva mision con este juego.", "ok");
      pasoEl.textContent = "0/0";
      barraEl.style.width = "0%";
    }
  });
});

iniciarBtn.addEventListener("click", crearRonda);
comprobarBtn.addEventListener("click", revisarRespuesta);
pistaBtn.addEventListener("click", verPista);
saltarBtn.addEventListener("click", saltarPregunta);

respuestaInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    revisarRespuesta();
  }
});

actualizarModoUI();
