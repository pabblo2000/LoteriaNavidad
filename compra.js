"use strict";

function iniciarCompra({ maxNumeros = NUMEROS, alCambiar }) {
  const el = id => document.getElementById(id);
  const compra = new Map();
  const numero = el("numero-comprado");
  const cantidad = el("cantidad-comprada");
  const aviso = el("mensaje-lista");
  let manual = true;

  function pintar() {
    const total = [...compra.values()].reduce((suma, unidades) => suma + unidades, 0);
    el("lista-info").textContent = formatea.format(total) + t(" décimos · ") +
      formatea.format(compra.size) + t(" números distintos · ") + moneda.format(total * PRECIO);
    el("lista-comprados").hidden = compra.size === 0;
    el("lista-vaciar").disabled = compra.size === 0;
    const tabla = el("comprados");
    tabla.replaceChildren();
    for (const [valor, unidades] of compra) {
      const fila = tabla.insertRow();
      fila.insertCell().textContent = codigo(valor);
      fila.insertCell().textContent = unidades;
      const controles = controlesCantidad(valor, unidades, nuevaCantidad => {
        if (nuevaCantidad > 0) compra.set(valor, nuevaCantidad);
        else compra.delete(valor);
        aviso.textContent = "";
        pintar();
      });
      fila.insertCell().append(controles);
    }
    alCambiar(compra);
  }

  for (const [id, modo] of [["lista-manual", true], ["lista-aleatorio", false]]) {
    el(id).addEventListener("click", () => {
      manual = modo;
      for (const [otroId, seleccionado] of [["lista-manual", manual], ["lista-aleatorio", !manual]]) {
        el(otroId).setAttribute("aria-pressed", String(seleccionado));
        el(otroId).classList.toggle("primary", seleccionado);
      }
      el("lista-campo-numero").hidden = !manual;
      el("lista-ayuda-aleatorio").hidden = manual;
      numero.disabled = !manual;
      cantidad.max = manual ? COPIAS : 50;
      if (cantidad.valueAsNumber > Number(cantidad.max)) cantidad.value = "1";
      aviso.textContent = "";
    });
  }

  el("anadir-decimo").addEventListener("submit", evento => {
    evento.preventDefault();
    const unidades = cantidad.valueAsNumber;
    const valor = Number(numero.value);
    const restantes = maxNumeros - compra.size;
    if ((manual ? Number(!compra.has(valor)) : unidades) > restantes) {
      aviso.textContent = t("Quedan {n} números distintos por añadir.").replace("{n}", formatea.format(restantes));
      return;
    }
    if (manual) {
      const total = (compra.get(valor) || 0) + unidades;
      if (total > COPIAS) {
        aviso.textContent = t("Hay hasta ") + formatea.format(COPIAS) + t(" décimos por número.");
        return;
      }
      compra.set(valor, total);
      numero.value = "";
      numero.focus();
    } else {
      const disponibles = [];
      for (let i = 0; i < NUMEROS; i++) if (!compra.has(i)) disponibles.push(i);
      for (let i = 0; i < unidades; i++) {
        const elegido = enteroAlAzar(disponibles.length);
        compra.set(disponibles[elegido], 1);
        disponibles[elegido] = disponibles.at(-1);
        disponibles.pop();
      }
    }
    aviso.textContent = "";
    pintar();
  });

  el("lista-vaciar").addEventListener("click", () => {
    compra.clear();
    aviso.textContent = "";
    pintar();
  });
  pintar();
  return { leer: () => new Map(compra) };
}
