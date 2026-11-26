function readNumbers() {
  let sum = 0;
  let count = 0;

  while (true) {
    const answer = prompt("Introduce un número (vacío, STOP o Cancelar para terminar):");

    if (answer === null) {
      break;
    }

    const text = answer.trim();

    if (text === "") {
      break;
    }

    if (text.toUpperCase() === "STOP") {
      break;
    }
    
    if (!/^[+-]?(\d+([.,]\d+)?|[.,]\d+)$/.test(text)) {
      alert(`"${text}" no es un número válido. Inténtalo de nuevo.`);
      continue;
    }

    const value = Number(text.replace(",", "."));

    sum += value;
    count++;
  }

  return { sum, count };
}

// Ejemplo de uso:
const { sum, count } = readNumbers();
console.log(`Has introducido ${count} número(s) y su suma es ${sum}.`);