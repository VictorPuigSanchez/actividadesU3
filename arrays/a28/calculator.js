// Un número: entero o decimal, con signo negativo opcional.
const NUMBER_REGEX = /^-?\d+(\.\d+)?$/;

function Calculator() {
  // Objeto que almacena las operaciones: clave = operador, valor = función.
  this.methods = {};

  // Operaciones iniciales.
  this.addMethod("+", (a, b) => a + b);
  this.addMethod("-", (a, b) => a - b);
}

// Incorpora una operación nueva (o reemplaza una existente).
Calculator.prototype.addMethod = function (name, fn) {
  if (typeof name !== "string" || name.trim() === "" || /\s/.test(name)) {
    throw new Error("El nombre del operador debe ser un texto sin espacios");
  }
  if (typeof fn !== "function") {
    throw new Error("La operación debe ser una función");
  }
  this.methods[name] = fn;
};

// Evalúa una expresión "NUMERO operador NUMERO".
Calculator.prototype.calculate = function (expression) {
  if (typeof expression !== "string") {
    throw new Error("La expresión debe ser un texto");
  }

  // Separa por un único espacio: cualquier espacio extra genera
  // elementos vacíos y la expresión se rechaza por mal formada.
  const parts = expression.split(" ");
  if (parts.length !== 3) {
    throw new Error('Expresión mal formada. Formato esperado: "NUMERO operador NUMERO"');
  }

  const [leftText, operator, rightText] = parts;

  if (!NUMBER_REGEX.test(leftText) || !NUMBER_REGEX.test(rightText)) {
    throw new Error("Los operandos deben ser números válidos");
  }

  // hasOwnProperty evita aceptar claves heredadas como "constructor" o "toString".
  if (!Object.prototype.hasOwnProperty.call(this.methods, operator)) {
    throw new Error(`Operador desconocido: "${operator}"`);
  }

  const a = Number(leftText);
  const b = Number(rightText);

  if (operator === "/" && b === 0) {
    throw new Error("División entre cero");
  }

  const result = this.methods[operator](a, b);

  if (typeof result !== "number" || !Number.isFinite(result)) {
    throw new Error("El resultado no es un número finito");
  }

  return result;
};

// ---------------------------------------------------------------------------
// Pruebas (solo se ejecutan con: node calculator.js)
// ---------------------------------------------------------------------------
if (require.main === module) {
  const calculator = new Calculator();

  // Operaciones nuevas añadidas con addMethod
  calculator.addMethod("*", (a, b) => a * b);
  calculator.addMethod("/", (a, b) => a / b);
  calculator.addMethod("**", (a, b) => a ** b);

  // Entradas válidas: [expresión, resultado esperado]
  const validCases = [
    ["3 + 7", 10],
    ["10 - 4", 6],
    ["6 * 7", 42],
    ["20 / 4", 5],
    ["2 ** 10", 1024],
    ["-3 + 7", 4],
    ["1.5 + 2.5", 4],
  ];

  for (const [expr, expected] of validCases) {
    const result = calculator.calculate(expr);
    console.log(`${result === expected ? "OK " : "FALLO"} ${expr} = ${result}`);
  }

  // Entradas erróneas: cada una debe lanzar un Error.
  const invalidCases = [
    // 1) "3 %% 7" -> operador desconocido: lanza Error('Operador desconocido: "%%"')
    "3 %% 7",
    // 2) "3 +" -> expresión mal formada (faltan elementos): lanza Error('Expresión mal formada...')
    "3 +",
    // Otros casos controlados:
    "8 / 0", //   división entre cero -> Error('División entre cero')
    "a + 2", //   operando no numérico -> Error('Los operandos deben ser números válidos')
    "3  + 7", //  espacios dobles -> Error('Expresión mal formada...')
    "1 constructor 2", // clave heredada, no es un operador -> Error('Operador desconocido...')
  ];

  for (const expr of invalidCases) {
    try {
      calculator.calculate(expr);
      console.log(`FALLO "${expr}" debería haber lanzado un error`);
    } catch (error) {
      console.log(`OK   "${expr}" -> ${error.message}`);
    }
  }
}

module.exports = Calculator;