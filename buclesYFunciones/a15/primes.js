function isPrime(number) {
  // Los no enteros y los menores que 2 nunca son primos
  if (!Number.isInteger(number) || number < 2) {
    return false;
  }

  for (let divisor = 2; divisor * divisor <= number; divisor++) {
    if (number % divisor === 0) {
      return false; // divisor encontrado: se corta aquí, no se sigue comprobando
    }
  }

  return true;
}

function showPrimes(limit) {
  if (!Number.isInteger(limit) || limit < 2) {
    throw new RangeError("El límite debe ser un entero mayor o igual que 2");
  }

  const primes = [];
  for (let n = 2; n <= limit; n++) {
    if (isPrime(n)) {
      primes.push(n);
    }
  }

  console.log(`Primos entre 2 y ${limit}: ${primes.join(", ")}`);
  return primes;
}

showPrimes(50);

try {
  showPrimes(1);
} catch (error) {
  console.log("Error:", error.message);
}

try {
  showPrimes(10.5);
} catch (error) {
  console.log("Error:", error.message);
}