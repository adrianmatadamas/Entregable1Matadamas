// Función para realizar la suma
function sumar(num1, num2) {
    return num1 + num2;
}

// Función para realizar la resta
function restar(num1, num2) {
    return num1 - num2;
}

// Función para realizar la multiplicación
function multiplicar(num1, num2) {
    return num1 * num2;
}

// Función para realizar la división
function dividir(num1, num2) {
    if (num2 === 0) {
        return "No se puede dividir por cero.";
    } else {
        return num1 / num2;
    }
}

// Función principal que inicia el simulador
function iniciarSimulador() {
    let num1 = parseFloat(prompt("Ingresa el primer número:"));
    let num2 = parseFloat(prompt("Ingresa el segundo número:"));

    if (isNaN(num1) || isNaN(num2)) {
        alert("Entrada inválida. Por favor, ingresa números válidos.");
        return;
    }

    let operacion = prompt("¿Qué operación deseas realizar? (suma, resta, multiplicación, división)");

    let resultado;
    switch (operacion) {
        case "suma":
            resultado = sumar(num1, num2);
            break;
        case "resta":
            resultado = restar(num1, num2);
            break;
        case "multiplicación":
            resultado = multiplicar(num1, num2);
            break;
        case "división":
            resultado = dividir(num1, num2);
            break;
        default:
            alert("Operación inválida. Por favor, elige una operación válida.");
            return;
    }

    console.log("El resultado es: " + resultado);
    alert("El resultado es: " + resultado);
}

// Llamada a la función principal para iniciar el simulador
iniciarSimulador();