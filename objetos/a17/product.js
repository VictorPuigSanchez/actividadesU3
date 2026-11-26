// Objeto literal con tres propiedades
const product = {
  name: "Teclado mecánico",
  price: 59.9,
  stock: 25
};

// 1. Mostrar las tres propiedades con notación de punto
console.log("1. Propiedades iniciales:");
console.log("name:", product.name);
console.log("price:", product.price);
console.log("stock:", product.stock);

// 2. Añadir 'category' después de crear el objeto
product.category = "Periféricos";
console.log("\n2. Tras añadir category:");
console.log(product);

// 3. Modificar el stock
product.stock = 18;
console.log("\n3. Tras modificar el stock:");
console.log("stock:", product.stock);

// 4. Eliminar 'category'
delete product.category;
console.log("\n4. Tras eliminar category:");
console.log(product);

// 5. Comprobar con 'in' si existe 'stock'
console.log("\n5. Comprobaciones con 'in':");
console.log("¿Existe 'stock'?", "stock" in product);
console.log("¿Existe 'category'?", "category" in product);

// 6. Recorrer las propiedades con for...in
console.log("\n6. Recorrido con for...in:");
for (const key in product) {
  console.log(`${key}: ${product[key]}`);
}