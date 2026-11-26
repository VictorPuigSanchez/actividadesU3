const num1 = Number(prompt("Introduce un número"))
const num2 = Number(prompt("Introduce otro número"))

const suma = num1 + num2

alert("Suma: " + suma)
alert("Resta: " + (num1 - num2))
alert("Multiplicación: " + (num1 * num2))
if(num2 != 0) {
    alert("División: " + (num1 / num2))
    alert("Resto: " + (num1 % num2))
}

if(num1 > num2) {
    alert(num1 + " es mayor que " + num2)
} else if(num2 > num1) {
    alert(num2 + " es mayor que " + num1)
} else {
    alert("Los dos números son el mismo")
}

if(num1 % 2 == 0) {
    alert(num1 + " es par")
} else {
    alert(num1 + " es impar")
}

if(num2 % 2 == 0) {
    alert(num2 + " es par")
} else {
    alert(num2 + " es impar")
}