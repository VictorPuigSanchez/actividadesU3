const account = {
  owner: "Marta López",
  balance: 100,

  // Una cantidad es válida si es un número finito y estrictamente positivo.
  isValidAmount(amount) {
    return typeof amount === "number" && Number.isFinite(amount) && amount > 0;
  },

  // Añade una cantidad válida al saldo. Devuelve true si la operación se realizó.
  deposit(amount) {
    if (!this.isValidAmount(amount)) {
      console.log(`Depósito rechazado: cantidad no válida (${amount}).`);
      return false;
    }
    this.balance += amount;
    console.log(`Depósito de ${amount.toFixed(2)} realizado.`);
    return true;
  },

  // Descuenta una cantidad válida solo si hay saldo suficiente.
  withdraw(amount) {
    if (!this.isValidAmount(amount)) {
      console.log(`Retirada rechazada: cantidad no válida (${amount}).`);
      return false;
    }
    if (amount > this.balance) {
      console.log(`Retirada rechazada: saldo insuficiente (${this.balance.toFixed(2)}).`);
      return false;
    }
    this.balance -= amount;
    console.log(`Retirada de ${amount.toFixed(2)} realizada.`);
    return true;
  },

  // Muestra titular y saldo con dos decimales.
  showBalance() {
    console.log(`Titular: ${this.owner} | Saldo: ${this.balance.toFixed(2)} €`);
  },
};

// ---- Secuencia de operaciones (saldo inicial: 100.00) ----
account.showBalance();      // Saldo esperado: 100.00

account.deposit(50);        // 1. Depósito válido        -> 150.00
account.showBalance();

account.withdraw(30);       // 2. Retirada válida        -> 120.00
account.showBalance();

account.withdraw(500);      // 3. Saldo insuficiente     -> 120.00 (sin cambios)
account.showBalance();

account.deposit(-10);       // 4. Cantidad negativa      -> 120.00 (sin cambios)
account.showBalance();

account.deposit("abc");     // 5. Valor no numérico      -> 120.00 (sin cambios)
account.showBalance();

account.deposit(0);         // 6. Cantidad cero          -> 120.00 (sin cambios)
account.showBalance();

account.deposit(25.75);     // 7. Depósito con decimales -> 145.75
account.showBalance();

account.withdraw(45.75);    // 8. Retirada válida        -> 100.00
account.showBalance();