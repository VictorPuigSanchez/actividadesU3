function getSeason(month) {
    const m = month.trim().toLowerCase();

    switch (m) {
        case "diciembre":
        case "enero":
        case "febrero":
            return "Invierno";
        case "marzo":
        case "abril":
        case "mayo":
            return "Primavera";
        case "junio":
        case "julio":
        case "agosto":
            return "Verano";
        case "septiembre":
        case "setiembre":
        case "octubre":
        case "noviembre":
            return "Otoño";
        default:
            return null;
    }
}

const input = prompt("Introduce el nombre de un mes:");

if (input === null) {
    alert("Operación cancelada.");
} else {
    const season = getSeason(input);

    if (season === null) {
        alert("«" + input + "» no es un mes válido. Escribe, por ejemplo: enero, febrero, marzo...");
    } else {
        alert("El mes de " + input.trim() + " pertenece a la estación: " + season);
    }
}