// Array inicial con tres tareas
const tareas = ["Estudiar arrays", "Hacer la compra", "Practicar JavaScript"];

console.log("Tareas iniciales:", tareas);

// 1. Añadir una tarea al final con push
tareas.push("Revisar la práctica");
console.log("Tras push:", tareas);

// 2. Añadir otra tarea al principio con unshift
tareas.unshift("Preparar el entorno");
console.log("Tras unshift:", tareas);

// 3. Eliminar la última con pop y mostrarla
const ultima = tareas.pop();
console.log("Tarea eliminada con pop:", ultima);

// 4. Eliminar la primera con shift y mostrarla
const primera = tareas.shift();
console.log("Tarea eliminada con shift:", primera);

// 5. Mostrar el número de tareas restantes
console.log("Tareas restantes:", tareas.length);

// 6. Recorrerlas con for...of
console.log("Lista final de tareas:");
for (const tarea of tareas) {
  console.log("- " + tarea);
}