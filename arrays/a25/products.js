const products = [
  { id: 1, name: "Monitor", price: 180, stock: 4 },
  { id: 2, name: "Keyboard", price: 35, stock: 0 },
  { id: 3, name: "Mouse", price: 20, stock: 12 },
  { id: 4, name: "Webcam", price: 55, stock: 3 },
];

// 1. find: primer producto cuyo id es 3 (devuelve el objeto o undefined)
const productId3 = products.find((product) => product.id === 3);

// 2. filter: productos con stock disponible (nuevo array, mismos objetos)
const inStock = products.filter((product) => product.stock > 0);

// 3. map: array solo con los nombres
const names = products.map((product) => product.name);

// 4. some: ¿hay algún producto de más de 150 €? (boolean)
const hasExpensive = products.some((product) => product.price > 150);

// 5. every: ¿todos los precios son positivos? (boolean)
const allPricesPositive = products.every((product) => product.price > 0);

console.log("1. Producto con id 3:", productId3);
console.log("2. Productos con stock:", inStock);
console.log("3. Nombres:", names);
console.log("4. ¿Alguno de más de 150 €?", hasExpensive);
console.log("5. ¿Todos los precios positivos?", allPricesPositive);

// El array original no se ha modificado
console.log("Original intacto:", products.length === 4);