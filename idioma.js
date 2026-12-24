"use strict";
const textosIngles = {
  "Intentos realizados": "Attempts made",
  "Número de simulaciones": "Number of simulations",
  "Explora premios y probabilidades.": "Explore prizes and probabilities.",
  "Éxitos según el objetivo": "Successes for the selected goal",
  "Cobro neto del intento ganador": "Net payout in the winning attempt",
  "Jugar hasta ganar": "Play until winning",
  "Objetivo para detenerse": "Stop when you",
  "Obtener beneficio en un sorteo": "Make a profit in one draw",
  "Cobrar cualquier premio": "Win any prize",
  "Ganar el Gordo": "Win El Gordo",
  "Iniciar repetición": "Start repeating",
  "Detener": "Stop",
  "Cada intento repite tu compra completa. El balance acumula todos los premios y costes hasta detenerse.": "Each attempt repeats your full purchase. The balance includes all prizes and costs up to the stopping point.",
  "Objetivo alcanzado": "Goal reached",
  "Simulación detenida": "Simulation stopped",
  "Simulando": "Simulating",
  "Intentos": "Attempts",

  "Real 2026": "2026 sales",
  "Personalizado": "Custom",
  "Ventas provisionales de SELAE (Europa Press)": "Provisional SELAE sales (Europa Press)",
  "Impacto económico para el Estado": "Public finances",
  "Se simula qué décimos se venden al azar, respetando tu compra y el total vendido. Las cifras del sorteo son simuladas, incluso al usar las ventas de 2026.": "The model randomly assigns sales while respecting your tickets and total sales. Draw results are simulated even when using 2026 sales.",
  "El resultado público suma el margen de SELAE y las retenciones antes de comisiones y gastos.": "The public sector total includes SELAE’s margin and tax withheld before commissions and expenses.",
  "Premios brutos vendidos": "Gross prizes on sold tickets",
  "Premios de décimos sin vender": "Prizes on unsold tickets",
  "Margen de SELAE": "SELAE margin",
  "Resultado público conjunto": "Public sector total",
  "Premios esperados sin vender": "Expected prizes on unsold tickets",
  "Margen esperado de SELAE": "Expected SELAE margin",
  " sin vender": " unsold",
  "Añadir un décimo del ": "Add one ticket for ",
  "Añade un décimo por cada número aleatorio distinto.": "Adds one ticket for each distinct random number.",
  "Añade al menos un décimo.": "Add at least one ticket.",
  "Quedan {n} números distintos por añadir.": "You can add {n} more distinct numbers.",

  "Jugar": "Play",
  "Simular": "Simulate",
  "Comprobar": "Check tickets",
  "Modalidades": "Sections",
  "Lotería de Navidad": "Christmas Lottery",
  "Simulador de la Lotería de Navidad": "Christmas Lottery Simulator",
  "Simular · Lotería de Navidad": "Simulate · Christmas Lottery",
  "Comprobar · Lotería de Navidad": "Check tickets · Christmas Lottery",
  "Simular la Lotería de Navidad": "Simulate the Christmas Lottery",
  "Comprueba tus décimos": "Check your tickets",
  "Configura tu compra y simula el sorteo de 2026.": "Choose your tickets and simulate the 2026 draw.",
  "Explora premios, probabilidades y tiempos de espera.": "Explore prizes, probabilities and waiting times.",
  "Consulta los premios asociados al Gordo de tus números.": "Check which prizes your numbers qualify for based on El Gordo.",
  "22 DIC 2026": "22 DEC 2026",
  "por décimo": "per ticket",
  "Datos del sorteo": "Draw details",
  "Ventas del sorteo": "Ticket sales",
  "Porcentaje vendido": "Percentage sold",
  "Porcentaje vendido entre 0 y 100": "Percentage sold, from 0 to 100",
  "Ajustar el porcentaje vendido": "Adjust the percentage sold",
  "El total vendido incluye tus décimos. Un 0 % permite simular el sorteo sin compradores.": "The sales total includes your tickets. Set it to 0% to simulate a draw with no buyers.",
  "Tu compra": "Your tickets",
  "Elegir números": "Choose numbers",
  "Manual": "Manual",
  "Aleatorio": "Random",
  "Número": "Number",
  "Cantidad": "Quantity",
  "Añadir": "Add",
  "Añadir esa cantidad de números distintos": "Add that many distinct numbers",
  "Añadir otro número": "Add another number",
  "Décimos": "Tickets",
  "Quitar": "Remove",
  "Anterior": "Previous",
  "Siguiente": "Next",
  "Generar sorteo": "Run draw",
  "Vaciar compra": "Clear tickets",
  "400.000 € por décimo · Primer premio": "€400,000 per ticket · First prize",
  "Tu resultado": "Your result",
  "Premio bruto": "Gross prize",
  "Retención": "Tax withheld",
  "Cobro neto": "Net payout",
  "Premios y ventas": "Prizes and sales",
  "El pago esperado supone que los décimos que compra el resto del público se eligen al azar entre los disponibles. Los importes de esta sección son brutos.": "The expected payout assumes other buyers choose randomly from the available tickets. Amounts in this section are before tax.",
  "Números ganadores": "Winning numbers",
  "Premio": "Prize",
  "Importe del premio por décimo": "Prize amount per ticket",
  "Ver todos los números premiados": "View all winning numbers",
  "Buscar número": "Find a number",
  "Premios": "Prizes",
  "Total por décimo": "Total per ticket",
  "Simulación sin dinero real.": "Simulation with no real money.",
  "Plan oficial de premios de SELAE": "Official SELAE prize schedule",
  "Número del Gordo": "El Gordo number",
  "Comprobar décimos": "Check tickets",
  "La comprobación cubre el Gordo, sus aproximaciones, su centena, las dos últimas cifras y el reintegro. Para confirmar otros premios necesitas el resultado completo del sorteo.": "This check covers El Gordo, adjacent numbers, the same hundred, the last two digits and the ticket refund. Other prizes require the full draw results.",
  "Premios comprobados": "Checked prizes",
  "Concepto": "Prize type",
  "Bruto": "Gross",
  "Neto": "Net",
  "Monte Carlo · ¿Cuántos sorteos hasta que toque?": "Monte Carlo · How many draws until you win?",
  "La misma compra se repite en cada sorteo. Cada décimo cuesta 20 €.": "The same tickets are entered in each draw. Each ticket costs €20.",
  "Qué cuenta como éxito": "What counts as success",
  "Ganar el Gordo": "Win El Gordo",
  "Cobrar cualquier premio": "Win any prize",
  "Ganar dinero tras impuestos": "Make a profit after tax",
  "Alcanzar un beneficio neto personalizado": "Reach a custom net profit",
  "Cobrar premio en varios números": "Win prizes on several numbers",
  "Acertar varios premios directos": "Match several drawn prize numbers",
  "Simulaciones de espera": "Waiting-time simulations",
  "Beneficio neto mínimo en un solo sorteo (€)": "Minimum net profit in a single draw (€)",
  "Premios menos impuestos y menos el coste de todos tus décimos de ese sorteo.": "Prizes minus tax and the cost of all tickets in that draw.",
  "Cuántos números deben estar premiados": "How many numbers must win",
  "Premios directos que cuentan": "Eligible drawn prizes",
  "Números de tu compra que deben acertar como mínimo en el mismo sorteo": "Minimum number of your picks that must win in the same draw",
  "Gráficos de resultados": "Results charts",
  "Gráfico": "Chart",
  "Resumen de resultados": "Results summary",
  "Probabilidad por importe exacto": "Probability by exact prize amount",
  "Cada columna es un premio bruto total de tu compra por sorteo, incluidos los premios acumulados y los 0 €. El eje vertical usa una escala logarítmica. Desplázate horizontalmente para ver todos los importes observados.": "Each column shows a total gross prize for your tickets in one draw, including combined prizes and €0. The vertical axis uses a log scale. Scroll horizontally to see every observed amount.",
  "Probabilidad por importe de premio bruto": "Probability by gross prize amount",
  "Premios por importe": "Prizes by amount",
  "Cada fila corresponde a un premio bruto posible observado. Los premios que coinciden en un número se suman.": "Each row shows an observed gross prize total. Prizes on the same number are added together.",
  "Balance antes de impuestos": "Balance before tax",
  "Probabilidad estimada": "Estimated probability",
  "Tiempo de espera": "Waiting time",
  "Total apostado": "Total spent",
  "Premios brutos": "Gross prizes",
  "Impuestos retenidos": "Tax withheld",
  "Premios cobrados tras impuestos": "Prizes received after tax",
  "Balance neto": "Net balance",
  "El balance de la primera simulación incluye todos sus premios, hasta el sorteo en que alcanzas el objetivo. La retención es del 20 % sobre la parte de cada premio que supera los 40.000 € por décimo.": "The first simulation’s balance includes all prizes through the draw that meets your goal. Tax withholding is 20% on the portion of each prize above €40,000 per ticket.",
  "Fiscalidad de los premios": "Prize tax rules",
  "Métrica": "Metric",
  "Modelo exacto": "Exact model",
  "Modelo estimado": "Estimated model",
  "Simulada": "Simulated",
  "Gordo": "El Gordo",
  "El Gordo": "El Gordo",
  "Segundo": "Second prize",
  "Tercero": "Third prize",
  "Cuarto": "Fourth prize",
  "Quinto": "Fifth prize",
  "Pedrea": "Minor prize (Pedrea)",
  "Aproximación": "Adjacent number",
  "Centena": "Same hundred",
  "Dos últimas cifras": "Last two digits",
  "Reintegro": "Ticket refund",
  "Aproximación al ": "Adjacent to ",
  "Centena del ": "Same hundred as ",
  "Terminación del ": "Last two digits of ",
  "Sin premio asociado al Gordo": "No prize linked to El Gordo",
  " décimo": " ticket",
  " décimos": " tickets",
  " décimos por número.": " tickets per number.",
  " décimos emitidos por número.": " tickets issued per number.",
  " décimos vendidos de ": " tickets sold out of ",
  " décimos · ": " tickets · ",
  " números distintos por añadir.": " distinct numbers left to add.",
  " números distintos · ": " distinct numbers · ",
  "Hay hasta ": "There are up to ",
  "Quitar un décimo del ": "Remove one ticket for ",
  "Total neto comprobado: ": "Total net payout checked: ",
  "Introduce un porcentaje entre 0 y 100.": "Enter a percentage from 0 to 100.",
  "El total vendido debe cubrir los décimos de tu compra.": "Total sales must cover the number of tickets you entered.",
  "Configura primero un porcentaje vendido válido.": "Enter a valid sales percentage first.",
  "Sube el porcentaje vendido para añadir esos décimos.": "Increase the percentage sold to add these tickets.",
  "Introduce un número del 00000 al 99999.": "Enter a number from 00000 to 99999.",
  "Quedan ": "There are ",
  "Sin coincidencias": "No matches",
  "Ver todos los números premiados (": "View all winning numbers (",
  " de ": " of ",
  "Gasto": "Cost",
  "Recaudación": "Ticket revenue",
  "Premios de toda la emisión": "Prizes for all tickets issued",
  "Pago esperado": "Expected payout",
  "Premios esperados sin cobrar por falta de venta": "Expected prizes on unsold tickets",
  "Pierdes dinero": "Lose money",
  "Recuperas lo apostado": "Break even",
  "Ganas dinero": "Make a profit",
  "Resultado esperado antes de impuestos": "Expected balance before tax",
  "Retención esperada": "Expected tax withheld",
  "Resultado esperado después de impuestos": "Expected balance after tax",
  "Mediana antes de impuestos": "Median before tax",
  "Percentil 95 antes de impuestos": "95th percentile before tax",
  "Desviación típica antes de impuestos": "Standard deviation before tax",
  " por sorteo.": " per draw.",
  "Estimando la probabilidad: ": "Estimating probability: ",
  " sorteos.": " draws.",
  " sorteos. Podría ser posible; con esta muestra no se puede estimar el tiempo de espera.": " draws. The goal may still be possible, but this sample cannot estimate the waiting time.",
  " éxitos en ": " successes in ",
  " (1 entre ": " (1 in ",
  "Revisa los números y el límite de 2.050 décimos por número.": "Check your numbers and the limit of 2,050 tickets per number.",
  "Revisa el objetivo.": "Check your goal.",
  "No se observó ningún éxito en ": "No successes were observed in ",
  "Objetivo imposible con la cantidad de números y los premios elegidos.": "This goal is impossible with the chosen numbers and prizes.",
  "Simulando el tiempo de espera...": "Simulating the waiting time…",
  "Primera espera simulada: ": "First simulated wait: ",
  " Importe apostado en esa espera: ": " Amount spent during that wait: ",
  " Se observaron ": " Observed ",
  "Probabilidad por sorteo": "Probability per draw",
  "Media de sorteos hasta el primer éxito": "Average number of draws until first success",
  "Balance neto medio al alcanzar el objetivo": "Average net balance upon reaching the goal",
  "Sorteos para que lo consiga el 50 % (mediana)": "Draws for 50% to succeed (median)",
  "Sorteos para que lo consiga el 90 %": "Draws for 90% to succeed"
};

const selectorIdioma = document.getElementById("idioma");
const urlIdioma = new URL(location.href);
const preferenciaIdioma = (() => {
  try { return localStorage.getItem("loteria-idioma"); }
  catch { return null; }
})();
const idioma = (urlIdioma.searchParams.get("lang") || preferenciaIdioma) === "en" ? "en" : "es";
const localeSorteo = idioma === "en" ? "en-GB" : "es-ES";
const t = texto => idioma === "en" && Object.hasOwn(textosIngles, texto) ? textosIngles[texto] : texto;

if (selectorIdioma) {
  selectorIdioma.value = idioma;
  selectorIdioma.addEventListener("change", () => {
    try { localStorage.setItem("loteria-idioma", selectorIdioma.value); }
    catch { /* The URL also carries the chosen language. */ }
    urlIdioma.searchParams.set("lang", selectorIdioma.value);
    location.href = urlIdioma.href;
  });
}

function traducirElementos(raiz) {
  const walker = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const nodo = walker.currentNode;
    if (nodo.parentElement?.closest("script, select#idioma")) continue;
    const original = nodo.data.trim();
    const traducido = t(original);
    if (traducido !== original) nodo.data = nodo.data.replace(original, traducido);
  }
  for (const el of raiz.querySelectorAll("[aria-label], template")) {
    if (el.hasAttribute("aria-label")) el.setAttribute("aria-label", t(el.getAttribute("aria-label")));
    if (el.tagName === "TEMPLATE") traducirElementos(el.content);
  }
}

if (idioma === "en") {
  document.documentElement.lang = "en";
  traducirElementos(document.documentElement);
}
for (const link of document.querySelectorAll(".modos a")) {
  const destino = new URL(link.href);
  destino.searchParams.set("lang", idioma);
  link.href = destino.href;
}
