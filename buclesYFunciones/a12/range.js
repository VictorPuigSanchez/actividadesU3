const readline = require("readline/promises");
 
async function pedirEntero(rl) {
  while (true) {
    const texto = (await rl.question("Introduce un entero n mayor que 0: ")).trim();
    const n = Number(texto);
 
    if (texto !== "" && Number.isInteger(n) && n > 0) {
      return n;
    }
    console.log("Valor no válido. Debe ser un entero mayor que 0.");
  }
}
 
async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  const n = await pedirEntero(rl);
  rl.close();
 
  let pares = 0;
  let sumaMultiplosDe3 = 0;
 
  for (let i = 1; i <= n; i++) {
    const esPar = i % 2 === 0;
 
    if (esPar) {
      pares++;
    }
    if (i % 3 === 0) {
      sumaMultiplosDe3 += i;
    }
 
    console.log(`${i} es ${esPar ? "par" : "impar"}`);
  }
 
  const impares = n - pares;
  
  console.log("\n--- Resumen ---");
  console.log(`Pares: ${pares}`);
  console.log(`Impares: ${impares}`);
  console.log(`Suma de los múltiplos de 3: ${sumaMultiplosDe3}`);
}
 
main();