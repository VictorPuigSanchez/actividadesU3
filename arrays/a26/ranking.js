// 1. Array original de participantes
const participantes = [
  { name: "Luis", score: 87 },
  { name: "Marta", score: 72 },
  { name: "Ana", score: 95 },
  { name: "Pablo", score: 64 },
  { name: "Carla", score: 81 },
];

/* 2. Función comparadora: orden descendente por puntuación.
//    Si devuelve un valor positivo, b va antes que a.*/
const porPuntuacionDesc = (a, b) => b.score - a.score;

/* 3. Copia superficial con el operador spread para NO modificar el original.
//    (sort() ordena "in place", por eso hay que copiar antes.)*/
const ranking = [...participantes].sort(porPuntuacionDesc);

// 4. Mostrar ambos arrays
console.log("Array original (sin modificar):");
console.table(participantes);

console.log("Array ordenado (mayor a menor):");
console.table(ranking);

/* 5. Comprobar que mantienen órdenes diferentes
    Se compara posición a posición: si algún nombre difiere, el orden es distinto.*/
const mismoOrden = participantes.every((p, i) => p.name === ranking[i].name);
console.log(
  mismoOrden
    ? "Los dos arrays tienen el mismo orden (algo ha ido mal)."
    : "Comprobado: los arrays mantienen órdenes diferentes."
);

// Comprobación extra: el original sigue con su orden inicial
console.log(
  "Orden original:",
  participantes.map((p) => p.name).join(", ")
);
console.log("Orden ranking: ", ranking.map((p) => p.name).join(", "));

/* 6. Array de textos con formato "1. Ana - 95 puntos"
    El segundo parámetro de map es el índice, que usamos para la posición.*/
const textos = ranking.map(
  (p, indice) => `${indice + 1}. ${p.name} - ${p.score} puntos`
);

console.log("\nClasificación:");
console.log(textos);