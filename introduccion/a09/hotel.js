"use strict";

const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

const PRECIOS_NOCHE = { standard: 60, superior: 90 };
const EDAD_MINIMA = 18;
const NOCHES_PARA_DESCUENTO = 7;
const PORCENTAJE_DESCUENTO = 10;

function parsearEdad(texto) {
  const limpio = texto.trim().replace(",", ".");
  if (limpio === "") return null;
  const valor = Number(limpio);
  return Number.isFinite(valor) && valor >= 0 ? valor : null;
}

function parsearNoches(texto) {
  const limpio = texto.trim();
  if (limpio === "") return null;
  const valor = Number(limpio);
  return Number.isSafeInteger(valor) && valor > 0 ? valor : null;
}

function normalizarTipo(texto) {
  const tipo = texto.trim().toLowerCase();
  return Object.hasOwn(PRECIOS_NOCHE, tipo) ? tipo : null;
}

function normalizarNombre(texto) {
  const nombre = texto.trim().replace(/\s+/g, " ");
  return nombre === "" ? "Cliente" : nombre;
}

function calcularPrecio(noches, tipo) {
  const precioInicial = PRECIOS_NOCHE[tipo] * noches;
  const descuento =
    noches >= NOCHES_PARA_DESCUENTO
      ? (precioInicial * PORCENTAJE_DESCUENTO) / 100
      : 0;
  return { precioInicial, descuento, precioFinal: precioInicial - descuento };
}

const euros = (n) => `${n.toFixed(2)} €`;

async function main() {
  const rl = readline.createInterface({ input, output });

  try {
    const nombre = normalizarNombre(await rl.question("Nombre del cliente: "));
    const textoEdad = await rl.question("Edad: ");
    const textoNoches = await rl.question("Número de noches: ");
    const textoTipo = await rl.question('Tipo de habitación ("standard" o "superior"): ');

    const edad = parsearEdad(textoEdad);
    if (edad === null) {
      console.log("Error: la edad debe ser un número válido no negativo.");
      return;
    }

    const noches = parsearNoches(textoNoches);
    if (noches === null) {
      console.log("Error: el número de noches debe ser un entero positivo.");
      return;
    }

    if (edad < EDAD_MINIMA) {
      console.log(`Reserva rechazada: hay que tener al menos ${EDAD_MINIMA} años para reservar.`);
      return;
    }

    const tipo = normalizarTipo(textoTipo);
    if (tipo === null) {
      console.log('Error: tipo de habitación no válido. Solo se admiten "standard" y "superior".');
      return;
    }

    const { precioInicial, descuento, precioFinal } = calcularPrecio(noches, tipo);

    console.log("\n--- Resumen de la reserva ---");
    console.log(`Cliente:          ${nombre}`);
    console.log(`Habitación:       ${tipo}`);
    console.log(`Noches:           ${noches}`);
    console.log(`Precio inicial:   ${euros(precioInicial)}`);
    console.log(`Descuento (${descuento > 0 ? PORCENTAJE_DESCUENTO : 0} %): ${euros(descuento)}`);
    console.log(`Precio final:     ${euros(precioFinal)}`);
  } finally {
    rl.close();
  }
}

main();