const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

function parsearNumero(texto) {
  const limpio = texto.trim().replace(",", ".");

  if (limpio === "") return null;

  const numero = Number(limpio);

  if (!Number.isFinite(numero)) return null;
  if (numero < 0) return null;

  return numero;
}

async function pedirNumero(rl, mensaje) {
  while (true) {
    const respuesta = await rl.question(mensaje);
    const numero = parsearNumero(respuesta);

    if (numero !== null) return numero;

    console.log("Entrada no válida: introduce un número mayor o igual que 0.");
  }
}

async function main() {
  const rl = readline.createInterface({ input, output });

  try {
    const precio = await pedirNumero(rl, "Precio del artículo (sin IVA): ");
    const porcentajeIva = await pedirNumero(rl, "Porcentaje de IVA (%): ");

    const importeIva = precio * (porcentajeIva / 100);
    const total = precio + importeIva;

    console.log("\n--- Resultado ---");
    console.log(`Precio base:   ${precio.toFixed(2)}`);
    console.log(`IVA (${porcentajeIva}%): ${importeIva.toFixed(2)}`);
    console.log(`Precio total:  ${total.toFixed(2)}`);
  } finally {
    rl.close();
  }
}

main();