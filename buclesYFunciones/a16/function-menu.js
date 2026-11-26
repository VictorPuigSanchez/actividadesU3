const readline = require("node:readline/promises");
const { stdin, stdout } = require("node:process");

/* ------------------------------------------------------------------ */
/* 1. Operaciones básicas (cada fórmula vive en un único sitio)        */
/* ------------------------------------------------------------------ */

function sum(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error("No se puede dividir entre cero.");
  }
  return a / b;
}

/* ------------------------------------------------------------------ */
/* 2. calculate: recibe la operación como callback                     */
/*    No contiene ninguna fórmula, solo la invoca.                     */
/* ------------------------------------------------------------------ */

function calculate(a, b, operation) {
  if (typeof operation !== "function") {
    throw new TypeError("La operación debe ser una función.");
  }
  return operation(a, b);
}

/* ------------------------------------------------------------------ */
/* 3. Tabla de operaciones: asocia el símbolo con su función           */
/*    (las funciones se tratan como valores)                           */
/* ------------------------------------------------------------------ */

const operations = {
  "+": sum,
  "-": subtract,
  "*": multiply,
  "/": divide,
};

/* ------------------------------------------------------------------ */
/* 4. Validación (funciones flecha)                                    */
/* ------------------------------------------------------------------ */

// Devuelve un número válido o NaN. Acepta coma decimal ("3,5").
const parseNumber = (text) => {
  const clean = text.trim().replace(",", ".");
  if (clean === "") return NaN;
  const value = Number(clean);
  return Number.isFinite(value) ? value : NaN;
};

const isYes = (answer) => ["s", "si", "sí", "y", "yes"].includes(answer.trim().toLowerCase());

/* ------------------------------------------------------------------ */
/* 5. Entrada de datos: repite la pregunta hasta que sea válida        */
/* ------------------------------------------------------------------ */

async function askNumber(rl, label) {
  while (true) {
    const value = parseNumber(await rl.question(label));
    if (!Number.isNaN(value)) return value;
    console.log("  Valor no válido. Introduce un número (por ejemplo 4 o 3.5).");
  }
}

async function askOperation(rl) {
  const symbols = Object.keys(operations).join(" ");
  while (true) {
    const symbol = (await rl.question(`Operación (${symbols}): `)).trim();
    if (symbol in operations) return operations[symbol]; // devolvemos la función
    console.log("  Operación no válida.");
  }
}

/* ------------------------------------------------------------------ */
/* 6. Programa principal                                               */
/* ------------------------------------------------------------------ */

async function main() {
  const rl = readline.createInterface({ input: stdin, output: stdout });
  console.log("=== Calculadora con callbacks ===");

  let again = true;
  while (again) {
    const a = await askNumber(rl, "Primer número: ");
    const b = await askNumber(rl, "Segundo número: ");
    const operation = await askOperation(rl);

    try {
      console.log(`Resultado: ${calculate(a, b, operation)}`);
    } catch (error) {
      console.log(`Error: ${error.message}`);
    }

    again = isYes(await rl.question("\n¿Quieres hacer otra operación? (s/n): "));
    console.log();
  }

  console.log("¡Hasta pronto!");
  rl.close();
}

// Solo arranca el menú si se ejecuta directamente (no al hacer require).
if (require.main === module) {
  main();
}

module.exports = { sum, subtract, multiply, divide, calculate, parseNumber };

/* ------------------------------------------------------------------ */
/* 7. Casos de prueba (descomenta para comprobarlos)                   */
/* ------------------------------------------------------------------ */

// console.log(calculate(2, 3, sum));              // 5
// console.log(calculate(10, 4, subtract));        // 6
// console.log(calculate(6, 7, multiply));         // 42
// console.log(calculate(9, 2, divide));           // 4.5
// console.log(calculate(5, 0, divide));           // Error: No se puede dividir entre cero.
//
// Extra: callback anónimo con función flecha
// console.log(calculate(2, 5, (x, y) => x ** y)); // 32