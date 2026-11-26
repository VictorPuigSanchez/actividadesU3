// Inventario original: claves = productos, valores = unidades disponibles.
const inventory = {
  monitor: 8,
  keyboard: 15,
  mouse: 20,
};

// Devuelve el número total de unidades recorriendo el objeto con for...in.
function countTotal(obj) {
  let total = 0;
  for (const product in obj) {
    // Solo propiedades propias (ignora las heredadas del prototipo).
    if (Object.hasOwn(obj, product)) {
      total += obj[product];
    }
  }
  return total;
}

console.log("Total inicial:", countTotal(inventory)); // 43

// Copia superficial con spread (equivalente a Object.assign({}, inventory)).
const branchInventory = { ...inventory };
// const branchInventory = Object.assign({}, inventory);

// Modificamos solo la copia de la sucursal.
branchInventory.monitor = 0;

console.log("Original:", inventory);          // { monitor: 8, keyboard: 15, mouse: 20 }
console.log("Sucursal:", branchInventory);     // { monitor: 0, keyboard: 15, mouse: 20 }
console.log("Total original:", countTotal(inventory));           // 43 (sin cambios)
console.log("Total sucursal:", countTotal(branchInventory));     // 35
console.log("¿Son el mismo objeto?", inventory === branchInventory); // false