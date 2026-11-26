function UserProfile(name, role) {
  // `this` apunta al nuevo objeto que crea `new`
  this.name = name;
  this.role = role;
  this.active = true;

  // Devuelve un texto con los datos del usuario
  this.showInfo = function () {
    const estado = this.active ? "activo" : "inactivo";
    return `Nombre: ${this.name} | Rol: ${this.role} | Estado: ${estado}`;
  };

  // Cambia active a false
  this.deactivate = function () {
    this.active = false;
  };

  // AMPLIACIÓN: devuelve true si el rol coincide, false en caso contrario
  this.hasRole = function (roleToCheck) {
    return this.role === roleToCheck;
  };
}

// Creación de al menos tres perfiles con roles diferentes
const user1 = new UserProfile("Ana", "admin");
const user2 = new UserProfile("Luis", "editor");
const user3 = new UserProfile("Marta", "invitado");

// Desactivamos uno de ellos
user2.deactivate();

// Mostramos la información de todos
const users = [user1, user2, user3];
users.forEach(function (user) {
  console.log(user.showInfo());
});

// Prueba de la ampliación hasRole()
console.log("¿Ana es admin?", user1.hasRole("admin"));     // true
console.log("¿Luis es admin?", user2.hasRole("admin"));    // false