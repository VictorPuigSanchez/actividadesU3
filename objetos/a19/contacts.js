const NO_DISPONIBLE = "No disponible";

/**
 * Muestra por consola el nombre, el correo y la ciudad de un contacto.
 * - Si falta el correo o la dirección, se muestra "No disponible".
 * - Usa ?. para acceder de forma segura a address.city (no lanza error si address no existe).
 * - Usa ?? para sustituir null/undefined por el texto por defecto.
 */
function showContact(contact) {
  const name = contact?.name ?? NO_DISPONIBLE;
  const email = contact?.email ?? NO_DISPONIBLE;
  const city = contact?.address?.city ?? NO_DISPONIBLE;

  console.log(`Nombre: ${name}`);
  console.log(`Correo: ${email}`);
  console.log(`Ciudad: ${city}`);
  console.log("---");
}

// ---------- Pruebas ----------

// 1. Contacto completo
const contact1 = {
  name: "Marta",
  email: "marta@example.com",
  address: {
    city: "Castellón",
    postalCode: "12001",
  },
};

// 2. Contacto sin dirección (address no existe)
const contact2 = {
  name: "Luis",
  email: "luis@example.com",
};

// 3. Contacto sin correo, con dirección
const contact3 = {
  name: "Ana",
  address: {
    city: "Valencia",
    postalCode: "46001",
  },
};

// 4. Contacto con dirección pero sin ciudad (solo código postal)
const contact4 = {
  name: "Pedro",
  email: "pedro@example.com",
  address: {
    postalCode: "03001",
  },
};

// 5. Contacto con address a null (también lo gestiona ?.)
const contact5 = {
  name: "Elena",
  email: null,
  address: null,
};

[contact1, contact2, contact3, contact4, contact5].forEach(showContact);