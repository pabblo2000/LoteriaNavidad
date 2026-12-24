"use strict";
const NUMEROS = 100_000;
const COPIAS = 2050;
const EMISION = NUMEROS * COPIAS;
const PRECIO = 20;
const EXENCION_PREMIO = 40_000;
const TIPO_RETENCION = 0.20;
const retencionPremio = importe => Math.max(0, importe - EXENCION_PREMIO) * TIPO_RETENCION;
const PRINCIPALES = [
  ["Gordo", 400_000], ["Segundo", 125_000], ["Tercero", 50_000],
  ...Array.from({ length: 2 }, () => ["Cuarto", 20_000]),
  ...Array.from({ length: 8 }, () => ["Quinto", 6000]),
];
const formatea = Intl.NumberFormat(localeSorteo);
const moneda = Intl.NumberFormat(localeSorteo, { style: "currency", currency: "EUR", maximumFractionDigits: 2, minimumFractionDigits: 0 });
const codigo = numero => String(numero).padStart(5, "0");
const enteroAlAzar = max => Math.floor(Math.random() * max);

function generarSorteo(azar = enteroAlAzar) {
  const premios = new Map();
  const extraidos = new Set();
  const principales = [];
  function anotar(numero, nombre, importe) {
    if (!premios.has(numero)) premios.set(numero, { total: 0, retencion: 0, nombres: [] });
    const registro = premios.get(numero);
    registro.total += importe;
    registro.retencion += retencionPremio(importe);
    registro.nombres.push(t(nombre));
  }
  for (const [nombre, importe] of [...PRINCIPALES, ...Array.from({ length: 1794 }, () => ["Pedrea", 100])]) {
    let numero;
    do { numero = azar(NUMEROS); } while (extraidos.has(numero));
    extraidos.add(numero);
    anotar(numero, nombre, importe);
    if (nombre !== "Pedrea") principales.push({ nombre, importe, numero });
  }
  for (const [indice, importe] of [2000, 1250, 960].entries()) {
    const { numero, nombre } = principales[indice];
    anotar((numero + NUMEROS - 1) % NUMEROS, t("Aproximación al ") + t(nombre), importe);
    anotar((numero + 1) % NUMEROS, t("Aproximación al ") + t(nombre), importe);
    for (let candidato = numero % 100; candidato < NUMEROS; candidato += 100) {
      if (candidato !== numero) anotar(candidato, t("Terminación del ") + t(nombre), 100);
    }
  }
  for (const { numero, nombre } of principales.slice(0, 5)) {
    const inicio = Math.floor(numero / 100) * 100;
    for (let candidato = inicio; candidato < inicio + 100; candidato++) {
      if (candidato !== numero) anotar(candidato, t("Centena del ") + t(nombre), 100);
    }
  }
  const gordo = principales[0].numero;
  for (let candidato = gordo % 10; candidato < NUMEROS; candidato += 10) {
    if (candidato !== gordo) anotar(candidato, "Reintegro", 20);
  }
  return { principales, premios };
}


function controlesCantidad(numero, unidades, cambiar) {
  const grupo = document.createElement("span");
  grupo.className = "controles-cantidad";
  for (const paso of [-1, 1]) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = paso === 1 ? "+1" : "−1";
    const accion = paso === 1 ? t("Añadir un décimo del ") : t("Quitar un décimo del ");
    boton.setAttribute("aria-label", accion + codigo(numero));
    boton.disabled = paso === 1 && unidades >= COPIAS;
    boton.addEventListener("click", () => cambiar(unidades + paso));
    grupo.append(boton);
  }
  return grupo;
}

function premiosCompra(compra) {
  const extraidos = new Set();
  for (let i = 0; i < PRINCIPALES.length; i++) {
    let extraido;
    do { extraido = enteroAlAzar(NUMEROS); } while (extraidos.has(extraido));
    extraidos.add(extraido);
  }
  const directos = [...extraidos];
  let pedreas = 1794;
  let elegibles = NUMEROS - directos.length;
  let bruto = 0;
  let retenido = 0;
  let premiados = 0;
  const directosPremiados = [];
  for (const [numero, unidades] of compra) {
    const brutoAnterior = bruto;
    const retenidoAnterior = retenido;
    for (const [indice, extraido] of directos.entries()) {
      if (numero === extraido) {
        const importe = PRINCIPALES[indice][1];
        directosPremiados.push(PRINCIPALES[indice][0]);
        bruto += importe;
        retenido += retencionPremio(importe);
        continue;
      }
      if (indice < 5 && Math.floor(numero / 100) === Math.floor(extraido / 100)) bruto += 100;
      if (indice < 3) {
        const distancia = Math.abs(extraido - numero);
        if (distancia === 1 || distancia === NUMEROS - 1) bruto += [2000, 1250, 960][indice];
        if (extraido % 100 === numero % 100) bruto += 100;
      }
      if (indice === 0 && extraido % 10 === numero % 10) bruto += 20;
    }
    if (!extraidos.has(numero) && enteroAlAzar(elegibles--) < pedreas) {
      pedreas--;
      bruto += 100;
    }
    if (bruto > brutoAnterior) premiados++;
    bruto += (bruto - brutoAnterior) * (unidades - 1);
    retenido += (retenido - retenidoAnterior) * (unidades - 1);
  }
  return { bruto, retenido, premiados, directosPremiados, gordo: compra.has(directos[0]) };
}

