const readline = require("readline");

function validarEntero(texto) {
  const limpio = texto.trim();

  if (!/^\d+$/.test(limpio)) {
    return null;
  }

  const numero = Number(limpio);

  if (!Number.isSafeInteger(numero) || numero <= 0) {
    return null;
  }

  return numero;
}

function cuentaAtrasWhile(n) {
  let actual = n;
  while (actual >= 0) {
    console.log(actual);
    actual--;
  }
  console.log("¡Despegue!");
}

function cuentaAtrasFor(n) {
  for (let actual = n; actual >= 0; actual--) {
    console.log(actual);
  }
  console.log("¡Despegue!");
}

/*
 * Comparación while vs for
 *
 * - Resultado: ambas versiones producen exactamente la misma salida.
 * - while: la inicialización (let actual = n), la condición (actual >= 0) y
 *   la actualización (actual--) están en tres sitios distintos. Es más
 *   flexible y encaja cuando no se sabe de antemano cuántas vueltas habrá,
 *   pero es más fácil olvidar el decremento y caer en un bucle infinito.
 * - for: reúne los tres elementos en una sola línea, así que el control del
 *   bucle se lee de un vistazo y la variable actual queda limitada al bucle
 *   (let). Es más compacto y seguro cuando el número de iteraciones es
 *   conocido, como en esta cuenta atrás.
 * - Conclusión: para este problema for resulta algo más claro; while sería
 *   preferible si la condición de parada dependiera de algo externo.
 */

function main() {
  const usarFor = process.argv[2] === "for";

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question("Introduce un número entero positivo: ", (respuesta) => {
    rl.close();

    const n = validarEntero(respuesta);
    if (n === null) {
      console.error("Error: debes introducir un número entero positivo.");
      process.exitCode = 1;
      return;
    }

    if (usarFor) {
      cuentaAtrasFor(n);
    } else {
      cuentaAtrasWhile(n);
    }
  });
}

main();