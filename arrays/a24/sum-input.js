function sumInput() {
  const numbers = [];
  let sum = 0;

  while (true) {
    const input = prompt("Introduce un número (Cancelar, vacío o texto para terminar):");

    // Cancelar devuelve null
    if (input === null) break;

    // Cadena vacía (o solo espacios): Number("") daría 0, así que se comprueba antes
    if (input.trim() === "") break;

    const value = Number(input);

    // Valor no numérico (NaN) o infinito: fin de la entrada. El 0 sí es válido.
    if (!Number.isFinite(value)) break;

    numbers.push(value);
    sum += value;
  }

  const count = numbers.length;

  console.log("Array introducido:", numbers);
  console.log("Cantidad de números:", count);
  console.log("Suma:", sum);

  if (count === 0) {
    console.log("Media: no disponible (no se introdujo ningún número)");
  } else {
    console.log("Media:", sum / count);
  }
}

sumInput();