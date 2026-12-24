"use strict";

const elemento = id => document.getElementById(id);
const tiposDirectos = new Map();
for (const [nombre] of [...PRINCIPALES, ["Pedrea"]]) {
  if (tiposDirectos.has(nombre)) continue;
  const etiqueta = document.createElement("label");
  const casilla = document.createElement("input");
  casilla.type = "checkbox";
  casilla.checked = true;
  tiposDirectos.set(nombre, casilla);
  etiqueta.append(casilla, " " + t(nombre));
  elemento("tipos-directos").append(etiqueta);
}

const totalDecimos = compra => [...compra.values()].reduce((total, cantidad) => total + cantidad, 0);
let simulacionEnCurso = false;
const listaSimular = iniciarCompra({
  maxNumeros: 50,
  alCambiar: compra => {
    elemento("simular-espera").disabled = simulacionEnCurso || compra.size === 0;
  }
});

function actualizarObjetivo() {
  const objetivo = elemento("objetivo").value;
  elemento("ajuste-importe").hidden = objetivo !== "importe";
  elemento("ajuste-directos").hidden = !["directos", "varios"].includes(objetivo);
  elemento("tipos-directos").hidden = objetivo !== "directos";
}
elemento("objetivo").addEventListener("change", actualizarObjetivo);
actualizarObjetivo();


const porcentajeMC = Intl.NumberFormat(localeSorteo, { style: "percent", maximumFractionDigits: 4 });

elemento("configurar").addEventListener("submit", async evento => {
  evento.preventDefault();
  const error = elemento("error-espera");
  error.textContent = "";
  const compra = listaSimular.leer();
  if (!compra.size) return;
  const objetivo = elemento("objetivo").value;
  const repeticiones = elemento("repeticiones").valueAsNumber;
  const minimo = elemento("minimo-directos").valueAsNumber;
  const umbral = elemento("importe").valueAsNumber;
  if ((["directos", "varios"].includes(objetivo) && !elemento("minimo-directos").reportValidity()) ||
      (objetivo === "importe" && !elemento("importe").reportValidity())) {
    error.textContent = t("Revisa el objetivo.");
    return;
  }
  const elegidos = new Set([...tiposDirectos].filter(([, casilla]) => casilla.checked).map(([nombre]) => nombre));
  const coste = totalDecimos(compra) * PRECIO;
  const frecuencias = new Map();
  const resumen = { perdidas: 0, empates: 0, ganancias: 0 };
  let aciertos = 0;
  simulacionEnCurso = true;
  elemento("simular-espera").disabled = true;
  elemento("resultados").hidden = true;
  elemento("panel-resultados").hidden = true;
  elemento("detalle").hidden = true;
  try {
    for (let i = 0; i < repeticiones; i++) {
      if (i % 500 === 0) {
        error.textContent = t("Simulando") + " " + formatea.format(i) + " / " + formatea.format(repeticiones);
        await new Promise(resolve => setTimeout(resolve, 0));
      }
      const { bruto, retenido, premiados, directosPremiados, gordo } = premiosCompra(compra);
      const balance = bruto - retenido - coste;
      frecuencias.set(bruto, (frecuencias.get(bruto) || 0) + 1);
      resumen[balance < 0 ? "perdidas" : balance > 0 ? "ganancias" : "empates"]++;
      const cumple = objetivo === "gordo" ? gordo :
        objetivo === "premio" ? bruto > 0 :
        objetivo === "beneficio" ? balance > 0 :
        objetivo === "importe" ? balance >= umbral :
        objetivo === "varios" ? premiados >= minimo :
        directosPremiados.filter(nombre => elegidos.has(nombre)).length >= minimo;
      if (cumple) aciertos++;
    }
    mostrarDistribucion(frecuencias, resumen, repeticiones, totalDecimos(compra));
    elemento("resultado-objetivo").textContent = t("Éxitos según el objetivo") + ": " +
      formatea.format(aciertos) + " / " + formatea.format(repeticiones) +
      " (" + porcentajeMC.format(aciertos / repeticiones) + ")";
    error.textContent = "";
  } finally {
    simulacionEnCurso = false;
    elemento("simular-espera").disabled = listaSimular.leer().size === 0;
  }
});
