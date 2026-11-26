const EDAD_MINIMA = 18;
const NOMBRE_POR_DEFECTO = "Anónimo";

function convertirEdad(edadTexto) {
  if (edadTexto === null || edadTexto === undefined) return null;
  const limpio = String(edadTexto).trim();
  if (limpio === "") return null;

  const edad = Number(limpio);
  if (!Number.isFinite(edad) || edad < 0) return null;
  return edad;
}

function obtenerNombre(nombreTexto) {
  const limpio = (nombreTexto ?? "").trim();
  return limpio || NOMBRE_POR_DEFECTO;
}

function ejecutar() {
  const nombreEntrada = prompt("¿Cómo te llamas?");
  const edadEntrada = prompt("¿Cuántos años tienes?");

  console.log("Tipos antes de convertir:");
  console.log("  nombre:", typeof nombreEntrada, "| edad:", typeof edadEntrada);

  const nombre = obtenerNombre(nombreEntrada);
  const edad = convertirEdad(edadEntrada);

  console.log("Tipos después de convertir:");
  console.log("  nombre:", typeof nombre, "| edad:", typeof edad);

  console.log("Comparativa con el nombre recibido:");
  console.log("  ||:", nombreEntrada || NOMBRE_POR_DEFECTO);
  console.log("  ??:", nombreEntrada ?? NOMBRE_POR_DEFECTO);

  if (edad === null) {
    console.log(`Edad no válida: "${edadEntrada}". Introduce un número igual o mayor que 0.`);
    return;
  }

  if (edad >= EDAD_MINIMA) {
    console.log(`Hola, ${nombre}. Tienes ${edad} años: acceso permitido.`);
  } else {
    console.log(`Hola, ${nombre}. Tienes ${edad} años: acceso denegado (mínimo ${EDAD_MINIMA}).`);
  }
}

ejecutar();

/*
CASOS DE PRUEBA (entrada -> salida esperada)

1. nombre "Ana", edad "25"
   -> Tipos antes: string / string | después: string / number
   -> "Hola, Ana. Tienes 25 años: acceso permitido."

2. nombre "Luis", edad "17"
   -> "Hola, Luis. Tienes 17 años: acceso denegado (mínimo 18)."

3. nombre "Marta", edad "18"  (límite exacto)
   -> "Hola, Marta. Tienes 18 años: acceso permitido."

4. nombre "" (aceptar sin escribir), edad "30"
   -> nombre = "Anónimo"
   -> Comparativa: ||: Anónimo | ??: (cadena vacía)
   -> "Hola, Anónimo. Tienes 30 años: acceso permitido."

5. nombre cancelado (null), edad "20"
   -> Tipos antes: object / string
   -> Comparativa: ||: Anónimo | ??: Anónimo
   -> "Hola, Anónimo. Tienes 20 años: acceso permitido."

6. nombre "   " (solo espacios), edad "16"
   -> nombre = "Anónimo" (gracias a trim())
   -> "Hola, Anónimo. Tienes 16 años: acceso denegado (mínimo 18)."

7. nombre "Pedro", edad "abc"
   -> Número no válido (NaN)
   -> 'Edad no válida: "abc". Introduce un número igual o mayor que 0.'

8. nombre "Eva", edad "-5"
   -> Negativa, se rechaza
   -> 'Edad no válida: "-5". Introduce un número igual o mayor que 0.'

9. nombre "Raúl", edad "" (vacía)
   -> Se rechaza (sin la comprobación previa, Number("") daría 0)
   -> 'Edad no válida: "". Introduce un número igual o mayor que 0.'

10. nombre "Sol", edad cancelada (null)
    -> Tipos antes: string / object | después: string / object (edad = null)
    -> 'Edad no válida: "null". Introduce un número igual o mayor que 0.'
*/