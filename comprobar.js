"use strict";

function premiosDelGordo(numero, gordo) {
  if (numero === gordo) return [PRINCIPALES[0]];
  const premios = [];
  const distancia = Math.abs(numero - gordo);
  if (distancia === 1 || distancia === NUMEROS - 1) premios.push([t("Aproximación"), 2000]);
  if (Math.floor(numero / 100) === Math.floor(gordo / 100)) premios.push([t("Centena"), 100]);
  if (numero % 100 === gordo % 100) premios.push([t("Dos últimas cifras"), 100]);
  if (numero % 10 === gordo % 10) premios.push(["Reintegro", PRECIO]);
  return premios;
}

const campo = id => document.getElementById(id);
const listaComprobar = iniciarCompra({
  alCambiar: compra => {
    campo("resultado").hidden = true;
    campo("enviar-comprobacion").disabled = compra.size === 0;
  }
});

campo("comprobar").addEventListener("input", () => {
  campo("resultado").hidden = true;
});
campo("comprobar").addEventListener("submit", evento => {
  evento.preventDefault();
  const compra = listaComprobar.leer();
  if (compra.size === 0) return;
  const gordo = Number(campo("gordo-real").value);
  const tabla = campo("premios");
  tabla.replaceChildren();
  let cobro = 0;
  for (const [numero, cantidad] of compra) {
    const premios = premiosDelGordo(numero, gordo);
    const bruto = premios.reduce((suma, [, euros]) => suma + euros, 0) * cantidad;
    const retenido = premios.reduce((suma, [, euros]) => suma + retencionPremio(euros), 0) * cantidad;
    cobro += bruto - retenido;
    const fila = tabla.insertRow();
    const concepto = premios.map(([nombre]) => t(nombre)).join(" + ") || t("Sin premio asociado al Gordo");
    for (const valor of [codigo(numero), cantidad, concepto, moneda.format(bruto), moneda.format(retenido), moneda.format(bruto - retenido)]) {
      fila.insertCell().textContent = valor;
    }
  }
  campo("resumen").textContent = t("Total neto comprobado: ") + moneda.format(cobro) + ".";
  campo("resultado").hidden = false;
});

