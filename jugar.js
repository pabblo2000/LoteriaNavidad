"use strict";
const el = id => document.getElementById(id);
const cesta = new Map();
const totalCompra = () => [...cesta.values()].reduce((suma, cantidad) => suma + cantidad, 0);
let ganadores = [];
let pagina = 0;
const paginasCompra = { cesta: 0, jugados: 0 };
let lineasJugadas = [];
const POR_PAGINA = 25;

const VENDIDOS_2026 = 3_637_231_380 / PRECIO;
let escenario = "real";

function cambiarEscenario(id) {
  escenario = id;
  for (const boton of el("escenarios").querySelectorAll("button")) {
    boton.classList.toggle("primary", boton.id === id);
    boton.setAttribute("aria-pressed", String(boton.id === id));
  }
  if (id === "real") el("ventas").value = (100 * VENDIDOS_2026 / EMISION).toFixed(2);
  if (id === "completa") el("ventas").value = "100";
  el("ventas-rapidas").value = el("ventas").value;
  actualizarCompra();
}

for (const boton of el("escenarios").querySelectorAll("button")) {
  boton.addEventListener("click", () => {
    cambiarEscenario(boton.id);
    if (boton.id === "personal") el("ventas").focus();
  });
}

function decimosVendidos() {
  if (escenario === "real") return VENDIDOS_2026;
  const entrada = el("ventas");
  if (entrada.value === "" || !entrada.validity.valid) return null;
  return Math.round(EMISION * entrada.valueAsNumber / 100);
}

function fila(tabla, datos) {
  const tr = tabla.insertRow();
  for (const dato of datos) {
    const celda = tr.insertCell();
    if (dato instanceof HTMLElement) celda.append(dato);
    else celda.textContent = dato;
  }
}

function metricas(id, valores) {
  const lista = el(id);
  lista.replaceChildren();
  for (const [etiqueta, importe] of valores) {
    const grupo = document.createElement("div");
    const nombre = document.createElement("dt");
    const valor = document.createElement("dd");
    nombre.textContent = etiqueta;
    valor.textContent = moneda.format(importe);
    grupo.append(nombre, valor);
    lista.append(grupo);
  }
}

function actualizarCompra() {
  const cantidad = totalCompra();
  const vendidos = decimosVendidos();
  el("resultados").hidden = true;
  el("balance-espera").hidden = true;
  el("contador-espera").hidden = true;
  el("estado-espera").textContent = "";
  el("ventas-info").textContent = vendidos === null ? t("Introduce un porcentaje entre 0 y 100.") :
    formatea.format(vendidos) + t(" décimos vendidos de ") + formatea.format(EMISION) + " · " + formatea.format(EMISION - vendidos) + t(" sin vender");
  el("cesta-info").textContent = formatea.format(cantidad) + t(" décimos · ") +
    formatea.format(cesta.size) + t(" números distintos · ") + moneda.format(cantidad * PRECIO);
  el("cesta-tabla").hidden = cantidad === 0;
  el("sortear").disabled = vendidos === null || vendidos < cantidad;
  el("vaciar").disabled = cantidad === 0;
  el("hasta-ganar").disabled = vendidos === null || cantidad === 0 || vendidos < cantidad;
  el("iniciar-espera").disabled = el("hasta-ganar").disabled;
  el("mensaje").textContent = vendidos !== null && vendidos < cantidad ?
    t("El total vendido debe cubrir los décimos de tu compra.") : "";
  mostrarCesta();
}

function mostrarPaginaCompra(id, lineas, pintar) {
  const maxPagina = Math.max(0, Math.ceil(lineas.length / POR_PAGINA) - 1);
  const paginaActual = Math.min(maxPagina, Math.max(0, paginasCompra[id]));
  paginasCompra[id] = paginaActual;
  const inicio = paginaActual * POR_PAGINA;
  const tabla = el(id);
  tabla.replaceChildren();
  for (const linea of lineas.slice(inicio, inicio + POR_PAGINA)) pintar(tabla, linea);
  el(id + "-paginador").hidden = maxPagina === 0;
  el(id + "-anterior").disabled = paginaActual === 0;
  el(id + "-siguiente").disabled = paginaActual === maxPagina;
  el(id + "-página").textContent = formatea.format(inicio + 1) + "–" +
    formatea.format(Math.min(inicio + POR_PAGINA, lineas.length)) + t(" de ") + formatea.format(lineas.length);
}

function mostrarCesta() {
  mostrarPaginaCompra("cesta", [...cesta], (tabla, [numero, unidades]) => {
    const controles = controlesCantidad(numero, unidades, nuevaCantidad => {
      if (nuevaCantidad > unidades && !validarAlta(1)) return;
      if (nuevaCantidad > 0) cesta.set(numero, nuevaCantidad);
      else cesta.delete(numero);
      actualizarCompra();
    });
    fila(tabla, [codigo(numero), unidades, controles]);
  });
}

function validarAlta(cantidad) {
  const vendidos = decimosVendidos();
  const total = totalCompra() + cantidad;
  const error = vendidos === null ? t("Configura primero un porcentaje vendido válido.") :
    total > vendidos ? t("Sube el porcentaje vendido para añadir esos décimos.") : "";
  el("mensaje").textContent = error;
  return !error;
}

el("compra").addEventListener("submit", evento => {
  evento.preventDefault();
  if (!compraManual) {
    el("distintos").click();
    return;
  }
  const entrada = el("numero").value.trim();
  const cantidad = el("cantidad").valueAsNumber;
  if (!validarAlta(cantidad)) return;
  if (!/^[0-9]{1,5}$/.test(entrada)) {
    el("mensaje").textContent = t("Introduce un número del 00000 al 99999.");
    el("numero").focus();
    return;
  }
  const numero = Number(entrada);
  const unidades = (cesta.get(numero) || 0) + cantidad;
  if (unidades > COPIAS) {
    el("mensaje").textContent = t("Hay hasta ") + formatea.format(COPIAS) + t(" décimos emitidos por número.");
    return;
  }
  cesta.set(numero, unidades);
  el("numero").value = "";
  actualizarCompra();
});

let compraManual = true;
for (const [id, manual] of [["modo-manual", true], ["modo-aleatorio", false]]) {
  el(id).addEventListener("click", () => {
    compraManual = manual;
    actualizarModoCompra();
  });
}

function actualizarModoCompra() {
  const manual = compraManual;
  for (const [id, activo] of [["modo-manual", manual], ["modo-aleatorio", !manual]]) {
    el(id).setAttribute("aria-pressed", String(activo));
    el(id).classList.toggle("primary", activo);
  }
  el("numero-manual").hidden = !manual;
  el("numero").disabled = !manual;
  el("anadir-manual").hidden = !manual;
  el("compra-aleatoria").hidden = manual;
  el("mensaje").textContent = "";
}

function ampliarConNumerosDistintos(cantidad) {
  if (!validarAlta(cantidad)) return;
  if (cantidad > NUMEROS - cesta.size) {
    el("mensaje").textContent = t("Quedan ") + formatea.format(NUMEROS - cesta.size) + t(" números distintos por añadir.");
    return;
  }
  const disponibles = [];
  for (let numero = 0; numero < NUMEROS; numero++) {
    if (!cesta.has(numero)) disponibles.push(numero);
  }
  if (cantidad === disponibles.length) {
    for (const numero of disponibles) cesta.set(numero, 1);
  } else {
    for (let i = 0; i < cantidad; i++) {
      const elegido = i + enteroAlAzar(disponibles.length - i);
      [disponibles[i], disponibles[elegido]] = [disponibles[elegido], disponibles[i]];
      cesta.set(disponibles[i], 1);
    }
  }
  actualizarCompra();
}

el("distintos").addEventListener("click", () => {
  if (el("cantidad").reportValidity()) ampliarConNumerosDistintos(el("cantidad").valueAsNumber);
});

function mostrarJugados() {
  mostrarPaginaCompra("jugados", lineasJugadas, (tabla, [numero, unidades, importe, retencion]) => {
    fila(tabla, [codigo(numero), unidades, moneda.format(importe), moneda.format(retencion), moneda.format(importe - retencion)]);
  });
}

for (const [id, mostrar] of [["cesta", mostrarCesta], ["jugados", mostrarJugados]]) {
  el(id + "-anterior").addEventListener("click", () => { paginasCompra[id]--; mostrar(); });
  el(id + "-siguiente").addEventListener("click", () => { paginasCompra[id]++; mostrar(); });
}

el("vaciar").addEventListener("click", () => {
  cesta.clear();
  actualizarCompra();
});
el("ventas").addEventListener("input", () => cambiarEscenario("personal"));
el("ventas-rapidas").addEventListener("input", () => {
  el("ventas").value = el("ventas-rapidas").value;
  cambiarEscenario("personal");
});

// Distribución hipergeométrica. Calculamos pesos relativos desde la moda
// para evitar factoriales grandes y descartamos colas de precisión despreciable.
function ventasNumero(disponibles, ventas, copias, pesos) {
  const menor = Math.max(0, copias - (disponibles - ventas));
  const mayor = Math.min(copias, ventas);
  if (menor === mayor) return menor;
  const moda = Math.floor((ventas + 1) * (copias + 1) / (disponibles + 2));
  let inicio = moda;
  let fin = moda;
  let suma = 1;
  pesos[moda] = 1;
  const resto = disponibles - ventas - copias;
  while (inicio > menor && pesos[inicio] > 1e-17) {
    const k = inicio;
    pesos[--inicio] = pesos[k] * k * (resto + k) / ((ventas - k + 1) * (copias - k + 1));
    suma += pesos[inicio];
  }
  while (fin < mayor && pesos[fin] > 1e-17) {
    const k = fin;
    pesos[++fin] = pesos[k] * (ventas - k) * (copias - k) / ((k + 1) * (resto + k + 1));
    suma += pesos[fin];
  }
  let valor = Math.random() * suma;
  for (let k = inicio; k < fin; k++) {
    valor -= pesos[k];
    if (valor <= 0) return k;
  }
  return fin;
}

function simularVentas(premios, vendidos, cantidad) {
  const pesos = new Float64Array(COPIAS + 1);
  let disponibles = EMISION - cantidad;
  let ventas = vendidos - cantidad;
  let pago = 0;
  let impuestos = 0;
  for (const [numero, premio] of premios) {
    const propios = cesta.get(numero) || 0;
    const copias = COPIAS - propios;
    const otros = ventasNumero(disponibles, ventas, copias, pesos);
    disponibles -= copias;
    ventas -= otros;
    pago += premio.total * (propios + otros);
    impuestos += premio.retencion * (propios + otros);
  }
  return { pago, impuestos };
}

function mostrarGanadores() {
  const filtro = el("buscar").value.trim();
  const lista = filtro ? ganadores.filter(([numero]) => codigo(numero).includes(filtro)) : ganadores;
  const inicio = pagina * POR_PAGINA;
  el("todos").replaceChildren();
  for (const [numero, premio] of lista.slice(inicio, inicio + POR_PAGINA)) {
    fila(el("todos"), [codigo(numero), premio.nombres.join(" + "), moneda.format(premio.total)]);
  }
  el("pagina").textContent = lista.length ?
    (inicio + 1) + "–" + Math.min(inicio + POR_PAGINA, lista.length) + t(" de ") + formatea.format(lista.length) :
    t("Sin coincidencias");
  el("anterior").disabled = pagina === 0;
  el("siguiente").disabled = inicio + POR_PAGINA >= lista.length;
}

el("buscar").addEventListener("input", () => { pagina = 0; mostrarGanadores(); });
el("anterior").addEventListener("click", () => { pagina--; mostrarGanadores(); });
el("siguiente").addEventListener("click", () => { pagina++; mostrarGanadores(); });

el("sortear").addEventListener("click", () => {
  const vendidos = decimosVendidos();
  const cantidad = totalCompra();
  if (vendidos === null || vendidos < cantidad) return;
  const { principales, premios } = generarSorteo();
  el("gordo").textContent = codigo(principales[0].numero);
  el("principales").replaceChildren();
  for (const { nombre, numero, importe } of principales) {
    fila(el("principales"), [t(nombre), codigo(numero), moneda.format(importe)]);
  }
  let bruto = 0;
  let retenido = 0;
  lineasJugadas = [];
  paginasCompra.jugados = 0;
  el("jugados-tabla").hidden = cantidad === 0;
  for (const [numero, unidades] of cesta) {
    const premio = premios.get(numero);
    const importe = (premio?.total ?? 0) * unidades;
    const retencion = (premio?.retencion ?? 0) * unidades;
    bruto += importe;
    retenido += retencion;
    lineasJugadas.push([numero, unidades, importe, retencion]);
  }
  mostrarJugados();
  const gasto = cantidad * PRECIO;
  const cobrado = bruto - retenido;
  metricas("tu-resultado", [[t("Gasto"), gasto], [t("Premio bruto"), bruto], [t("Impuestos retenidos"), retenido], [t("Cobro neto"), cobrado], [t("Balance neto"), cobrado - gasto]]);
  const emitidos = [...premios.values()].reduce((suma, premio) => suma + premio.total, 0) * COPIAS;
  const { pago, impuestos } = simularVentas(premios, vendidos, cantidad);
  const ingresos = vendidos * PRECIO;
  const margen = ingresos - pago;
  const pagoMedio = vendidos * (emitidos / EMISION);
  metricas("resumen-ventas", [
    [t("Recaudación"), ingresos],
    [t("Premios de toda la emisión"), emitidos],
    [t("Premios brutos vendidos"), pago],
    [t("Premios de décimos sin vender"), emitidos - pago],
    [t("Impuestos retenidos"), impuestos],
    [t("Margen de SELAE"), margen],
    [t("Resultado público conjunto"), margen + impuestos],
    [t("Premios esperados sin vender"), emitidos - pagoMedio],
    [t("Margen esperado de SELAE"), ingresos - pagoMedio],
  ]);
  ganadores = [...premios.entries()].sort(([a], [b]) => a - b);
  el("todos-titulo").textContent = t("Ver todos los números premiados (") + formatea.format(ganadores.length) + ")";
  el("buscar").value = "";
  pagina = 0;
  mostrarGanadores();
  el("resultados").hidden = false;
  el("resultado-titulo").focus();
});

cambiarEscenario("real");
actualizarModoCompra();

let detenerEspera = false;
let esperando = false;

el("hasta-ganar").addEventListener("click", () => {
  el("opciones-espera").hidden = !el("opciones-espera").hidden;
});
el("parar-espera").addEventListener("click", () => { detenerEspera = true; });

el("iniciar-espera").addEventListener("click", async () => {
  const vendidos = decimosVendidos();
  const compra = new Map(cesta);
  const cantidad = totalCompra();
  if (esperando || !cantidad || vendidos === null || vendidos < cantidad) return;
  const objetivo = el("meta-jugar").value;
  esperando = true;
  detenerEspera = false;
  const controles = [...document.querySelectorAll(".panel-compra button, .panel-compra input, .panel-compra select, .panel-ventas button, .panel-ventas input")]
    .filter(control => control.id !== "parar-espera")
    .map(control => [control, control.disabled]);
  for (const [control] of controles) control.disabled = true;
  el("resultados").hidden = true;
  el("iniciar-espera").disabled = true;
  el("parar-espera").disabled = false;
  el("sortear").disabled = true;
  el("hasta-ganar").disabled = true;
  let intentos = 0, bruto = 0, retencion = 0, exito = false, ultimo = null;
  el("balance-espera").hidden = false;
  el("contador-espera").hidden = false;

  function mostrarEspera() {
    const gasto = intentos * cantidad * PRECIO;
    const balance = bruto - retencion - gasto;
    const valores = [
      [t("Total apostado"), gasto], [t("Premios brutos"), bruto],
      [t("Impuestos retenidos"), retencion], [t("Cobro neto"), bruto - retencion],
      [t("Balance neto"), balance]
    ];
    if (ultimo) valores.push([t("Cobro neto del intento ganador"), ultimo.bruto - ultimo.retenido]);
    metricas("balance-espera", valores);
    const estado = exito ? t("Objetivo alcanzado") : detenerEspera ? t("Simulación detenida") : t("Simulando");
    el("numero-intentos").textContent = formatea.format(intentos);
    if (el("estado-espera").textContent !== estado) el("estado-espera").textContent = estado;
  }

  try {
    while (!detenerEspera && !exito) {
      const inicio = performance.now();
      do {
        const premio = premiosCompra(compra);
        intentos++;
        bruto += premio.bruto;
        retencion += premio.retenido;
        exito = objetivo === "gordo" ? premio.gordo :
          objetivo === "premio" ? premio.bruto > 0 : premio.bruto - premio.retenido > cantidad * PRECIO;
        if (exito) ultimo = premio;
      } while (!exito && performance.now() - inicio < 35);
      mostrarEspera();
      if (!exito) await new Promise(resolve => setTimeout(resolve, 0));
    }
  } finally {
    esperando = false;
    for (const [control, deshabilitado] of controles) control.disabled = deshabilitado;
    el("parar-espera").disabled = true;
    actualizarCompra();
    mostrarEspera();
    el("balance-espera").hidden = false;
    el("contador-espera").hidden = false;
  }
});
