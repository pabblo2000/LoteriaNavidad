# Spanish Christmas Lottery Simulator

A personal project exploring Spain’s Christmas Lottery through Monte Carlo simulation. Experiment with ticket purchases, prizes, tax withholding and ticket sales without spending real money.

## Getting started

Download the repository and open **index.html** in your browser. No dependencies or server are required.

- **Play** lets you select numbers manually or at random, run a draw and repeat your purchase until a goal is reached. It shows the attempt count and cumulative balance.
- **Simulate** lets you choose the number of simulations and explore histograms, probabilities and the prize breakdown by amount.
- **Check** lets you enter draw results and check the prizes for your selected tickets.

The interface supports English and Spanish.

## Model and limitations

The simulator uses the configured 2026 prize schedule and calculates tax withholding on the portion of each prize above the exemption threshold. Draws are random. Results depend on the sample size, and large prizes can be extremely rare.

The sales scenario explores the effect of unsold tickets under a random-sales assumption. Simulated figures do not represent the actual prizes paid in a particular draw.

## Project structure

- **index.html**, **distribucion.html** and **comprobar.html** contain the three views.
- **sorteo.js** contains the draw and tax logic.
- **compra.js** and the other JavaScript files manage purchases, views and simulations.
- **styles.css** defines the presentation and **idioma.js** manages translations.

This is an educational project. It does not support real-money gambling.
