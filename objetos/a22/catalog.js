// Objeto original con información anidada (settings y featured son objetos dentro de objetos)
const catalog = {
  store: "TechShop",
  settings: {
    currency: "EUR",
    showStock: true,
  },
  featured: {
    name: "Monitor",
    price: 199.99,
  },
};

console.log("=== Original antes de copiar y modificar ===");
console.dir(catalog, { depth: null });

// ---------------------------------------------------------------
// COPIAS
// ---------------------------------------------------------------

// Copia SUPERFICIAL con spread.
// El spread crea un objeto nuevo y copia sus propiedades de primer nivel.
// Las propiedades primitivas (store) se copian por valor, pero las propiedades
// que son objetos (settings, featured) se copian por REFERENCIA: la copia y el
// original apuntan exactamente a los mismos objetos en memoria.
const shallowCopy = { ...catalog };

// Copia PROFUNDA con structuredClone.
// structuredClone recorre el objeto recursivamente y crea también nuevos objetos
// para settings y featured. La copia no comparte ninguna referencia con el
// original, así que modificarla nunca afecta al original (y viceversa).
const deepCopy = structuredClone(catalog);

// Comprobación de referencias
console.log("\n=== Comparación de referencias ===");
console.log("shallowCopy === catalog:", shallowCopy === catalog); // false (objeto raíz distinto)
console.log("shallowCopy.settings === catalog.settings:", shallowCopy.settings === catalog.settings); // true (mismo objeto)
console.log("shallowCopy.featured === catalog.featured:", shallowCopy.featured === catalog.featured); // true (mismo objeto)
console.log("deepCopy.settings === catalog.settings:", deepCopy.settings === catalog.settings); // false (objeto nuevo)
console.log("deepCopy.featured === catalog.featured:", deepCopy.featured === catalog.featured); // false (objeto nuevo)

// ---------------------------------------------------------------
// MODIFICACIONES
// ---------------------------------------------------------------

// Al modificar la copia superficial, shallowCopy.settings ES catalog.settings,
// por lo que el cambio también se ve en el ORIGINAL.
shallowCopy.settings.currency = "USD";
shallowCopy.featured.price = 149.99;

// Al modificar la copia profunda, deepCopy.settings es un objeto independiente,
// por lo que el original NO cambia.
deepCopy.settings.currency = "GBP";
deepCopy.featured.price = 249.99;

console.log("\n=== Tras modificar las copias ===");
console.log("--- catalog (original): contaminado por la copia superficial ---");
console.dir(catalog, { depth: null });
console.log("--- shallowCopy ---");
console.dir(shallowCopy, { depth: null });
console.log("--- deepCopy ---");
console.dir(deepCopy, { depth: null });

// ---------------------------------------------------------------
// FUNCIÓN
// ---------------------------------------------------------------

// Actualiza el producto destacado del catálogo que se le pase.
// Modifica el objeto recibido (por referencia) y lo devuelve para poder encadenar.
function updateFeatured(catalog, name, price) {
  catalog.featured.name = name;
  catalog.featured.price = price;
  return catalog;
}

// Se usa sobre la copia profunda, NO sobre el original.
updateFeatured(deepCopy, "Teclado mecánico", 89.9);

console.log("\n=== Tras updateFeatured(deepCopy, ...) ===");
console.log("--- catalog (original, sin cambios por la función) ---");
console.dir(catalog, { depth: null });
console.log("--- deepCopy (actualizada) ---");
console.dir(deepCopy, { depth: null });