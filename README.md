# Lotería de Navidad · Simulador

Proyecto personal para explorar la Lotería de Navidad española mediante simulaciones y métodos de Monte Carlo. Permite experimentar con compras de décimos, premios, impuestos y ventas sin utilizar dinero real.

## Cómo utilizarlo

Descarga el repositorio y abre **index.html** en tu navegador. No requiere instalar dependencias ni ejecutar un servidor.

- **Jugar** permite elegir números manualmente o al azar, generar un sorteo y repetir la compra hasta alcanzar un objetivo. Muestra los intentos y el balance acumulado.
- **Simular** permite configurar el número de simulaciones y explorar histogramas, probabilidades y la tabla de premios por importe.
- **Comprobar** permite introducir resultados y revisar los premios de los décimos seleccionados.

La interfaz está disponible en español e inglés.

## Modelo y limitaciones

El simulador utiliza el plan de premios configurado para 2026 y calcula las retenciones sobre la parte de cada premio que supera el mínimo exento. Los sorteos simulados son aleatorios. Los resultados dependen del tamaño de la muestra y los premios grandes pueden ser muy poco frecuentes.

El escenario de ventas permite explorar el efecto de los décimos no vendidos bajo el supuesto de venta aleatoria. Las cifras simuladas no representan los premios realmente pagados en un sorteo concreto.

## Estructura

- **index.html**, **distribucion.html** y **comprobar.html** contienen las tres vistas.
- **sorteo.js** contiene la lógica del sorteo y las retenciones.
- **compra.js** y los demás archivos JavaScript gestionan las compras, las vistas y las simulaciones.
- **styles.css** define la presentación e **idioma.js** gestiona las traducciones.

Este proyecto es educativo y no permite realizar apuestas reales.
