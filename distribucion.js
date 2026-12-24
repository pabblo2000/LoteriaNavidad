"use strict";
const porId = id => document.getElementById(id);
const porcentaje = new Intl.NumberFormat(localeSorteo, { style: "percent", maximumFractionDigits: 7 });

const logMinimo = -10;
porId("modo-grafico").addEventListener("change", () => {
  const porImporte = porId("modo-grafico").value === "importes";
  porId("columnas").hidden = porImporte;
  porId("vista-por-importe").hidden = !porImporte;
});

function pintarImportes(importes, total) {
  const eje = porId("eje-probabilidad");
  eje.replaceChildren();
  for (let exponente = 0; exponente >= logMinimo; exponente -= 2) {
    const marca = document.createElement("span");
    marca.textContent = porcentaje.format(10 ** exponente);
    eje.append(marca);
  }
  const grafico = porId("columnas-importe");
  grafico.replaceChildren();
  for (const [importe, veces] of importes) {
    if (!veces) continue;
    const probabilidad = veces / total;
    const columna = document.createElement("div");
    columna.className = "columna";
    const cifra = document.createElement("strong");
    cifra.textContent = porcentaje.format(probabilidad);
    const pista = document.createElement("div");
    pista.className = "pista";
    pista.setAttribute("aria-hidden", "true");
    const barra = document.createElement("div");
    barra.className = "barra";
    barra.style.height = (100 * (1 - Math.log10(probabilidad) / logMinimo)) + "%";
    pista.append(barra);
    const etiqueta = document.createElement("span");
    etiqueta.textContent = moneda.format(importe);
    columna.append(cifra, pista, etiqueta);
    grafico.append(columna);
  }
}

function mostrarDistribucion(frecuencias, resumen, total, decimos) {
  const coste = decimos * PRECIO;
  const probabilidades = [
    [t("Pierdes dinero"), resumen.perdidas / total],
    [t("Recuperas lo apostado"), resumen.empates / total],
    [t("Ganas dinero"), resumen.ganancias / total],
  ];
  const grafico = porId("columnas");
  grafico.replaceChildren();
  for (const [etiqueta, probabilidad] of probabilidades) {
    const columna = document.createElement("div");
    columna.className = "columna";
    const cifra = document.createElement("strong");
    cifra.textContent = porcentaje.format(probabilidad);
    const pista = document.createElement("div");
    pista.className = "pista";
    pista.setAttribute("aria-hidden", "true");
    const barra = document.createElement("div");
    barra.className = "barra";
    barra.style.height = (probabilidad * 100) + "%";
    pista.append(barra);
    const texto = document.createElement("span");
    texto.textContent = etiqueta;
    columna.append(cifra, pista, texto);
    grafico.append(columna);
  }
  let varianza = 0;
  const mediaBruta = [...frecuencias].reduce((suma, [premio, veces]) => suma + premio * veces, 0) / total;
  let acumulado = 0;
  let mediana;
  let percentil95;
  const tabla = porId("importes");
  tabla.replaceChildren();
  const importes = [...frecuencias].filter(([, veces]) => veces > 0).sort(([a], [b]) => a - b);
  pintarImportes(importes, total);
  for (const [importe, veces] of importes) {
    acumulado += veces;
    if (mediana === undefined && acumulado >= total / 2) mediana = importe - coste;
    if (percentil95 === undefined && acumulado >= total * 0.95) percentil95 = importe - coste;
    varianza += (importe - mediaBruta) ** 2 * veces / total;
    const fila = tabla.insertRow();
    for (const valor of [moneda.format(importe), moneda.format(importe - coste), porcentaje.format(veces / total)]) {
      fila.insertCell().textContent = valor;
    }
  }
  const desviacion = Math.sqrt(varianza);
  const metricas = porId("metricas");
  metricas.replaceChildren();
  const retencionEsperada = PRINCIPALES.reduce((suma, [, importe]) => suma + retencionPremio(importe), 0) * decimos / NUMEROS;
  for (const [etiqueta, valor] of [[t("Resultado esperado antes de impuestos"), -6 * decimos], [t("Retención esperada"), retencionEsperada], [t("Resultado esperado después de impuestos"), -6 * decimos - retencionEsperada], [t("Mediana antes de impuestos"), mediana], [t("Percentil 95 antes de impuestos"), percentil95], [t("Desviación típica antes de impuestos"), desviacion]]) {
    const bloque = document.createElement("div");
    const nombre = document.createElement("dt");
    const cifra = document.createElement("dd");
    nombre.textContent = etiqueta;
    cifra.textContent = moneda.format(valor);
    bloque.append(nombre, cifra);
    metricas.append(bloque);
  }
  porId("panel-resultados").hidden = false;
  porId("resultados").hidden = false;
  porId("detalle").hidden = false;
}

