const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

const DESCUENTOS = {
  JS10: 10,
  JS20: 20,
};

const redondear = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

const formatearEuros = (n) =>
  n.toLocaleString("es-ES", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + " €";

function parsearPrecio(texto) {
  const limpio = texto.trim().replace(",", ".");
  if (limpio === "") return NaN;
  const precio = Number(limpio);
  return Number.isFinite(precio) && precio >= 0 ? precio : NaN;
}

function parsearCantidad(texto) {
  const limpio = texto.trim();
  if (limpio === "") return NaN;
  const cantidad = Number(limpio);
  return Number.isInteger(cantidad) && cantidad >= 1 ? cantidad : NaN;
}

async function main() {
  const rl = readline.createInterface({ input, output });

  const nombreTexto = await rl.question("Nombre del cliente: ");
  const precioTexto = await rl.question("Precio del producto (€): ");
  const cantidadTexto = await rl.question("Cantidad de unidades: ");
  const codigoTexto = await rl.question("Código de descuento: ");
  rl.close();

  const nombre = nombreTexto.trim() || "Invitado";

  const precio = parsearPrecio(precioTexto);
  if (Number.isNaN(precio)) {
    console.log("\nError: el precio debe ser un número mayor o igual que 0.");
    return;
  }

  const cantidad = parsearCantidad(cantidadTexto);
  if (Number.isNaN(cantidad)) {
    console.log("\nError: la cantidad debe ser un número entero mayor o igual que 1.");
    return;
  }

  const subtotal = redondear(precio * cantidad);
  const codigo = codigoTexto.trim().toUpperCase();
  const porcentaje = DESCUENTOS[codigo] ?? 0;
  const ahorro = redondear((subtotal * porcentaje) / 100);
  const total = redondear(subtotal - ahorro);

  console.log("\n--- RESUMEN DE LA COMPRA ---");
  console.log(`Cliente: ${nombre}`);
  console.log(`Precio: ${formatearEuros(precio)}`);
  console.log(`Cantidad: ${cantidad}`);
  console.log(`Subtotal: ${formatearEuros(subtotal)}`);
  console.log(`Descuento: ${porcentaje} %`);
  console.log(`Ahorro: ${formatearEuros(ahorro)}`);
  console.log(`TOTAL: ${formatearEuros(total)}`);
}

main();