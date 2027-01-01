//GLOBALES
let precio = 0;
let totalCompra = 0;
let semillaElegida = 0;
let cantidadElegida = 0;
let subTotalActual = 0;
const estacion = "Primavera"
const semillasPrimavera = ["\n1. Chirivía - 20 oro -", "2. Kit de judías - 60 oro -","3. Coliflor - 80 oro -","4. Brote de patata - 50 oro -","5. Bulbo de tulipán - 20 oro-","6. Col rizada - 70 oro -","7. Ajo - 40 oro -"];
const inventario = [];

// FUNCIONES

function verCatalogo(estacion) {
    alert ("Catálogo de " + estacion + ":" + semillasPrimavera.join("\n"));
}

const subtotal = (precio, cantidad) => precio * cantidad;
const totalAPagar = (totalCompra, subtotal) => totalCompra + subtotal;

function menu (nombre) {
    let opcion = 0;
    while (opcion != 6) {
        opcion = Number (prompt (nombre + ", ¿qué deseas hacer? \nOpción 1: ver catálogo. \nOpción 2: comprar semillas. \nOpción 3: eliminar semillas. \nOpción 4: buscar en el inventario. \nOpción 5: ver inventario. \nOpción 6: salir."));
        switch (opcion) {
            case 1:
                verCatalogo (estacion);
                break;
            case 2:
                comprarSemillas ();
                break;
            case 3:
            case 4:
            case 5:
            case 6:
                break;
            default:
                alert ("Ingrese una opción válida del menú.");
        }
    }    
}

function comprarSemillas (semillaElegida) {
    semillaElegida = Number (prompt ("¿Qué semilla quieres comprar? Elige un número según su posición en el catálogo.\nEscribe 99 para volver al menú."));
    switch (semillaElegida) {
        case 1:
            alert ("Has elegido semillas de Chirivía por 20 de oro.");
            inventario.unshift("Chirivía");
            return 20;
        case 2:
            alert ("Has elegido Kit de judías por 60 de oro.");
            inventario.push("Kit de judías");
            return 60;
        case 3:
            alert ("Has elegido semillas de Coliflor por 80 de oro.");
            inventario.push("Coliflor");
            return 80;
        case 4:
            alert ("Has elegido semillas de Brotes de patata por 50 de oro.");
            inventario.unshift("Brotes de patata");
            return 50;
        case 5:
            alert ("Has elegido semillas de Bulbos de tulipán por 20 de oro.");
            inventario.unshift("Bulbos de tulipán");
            return 20;
        case 6:
            alert ("Has elegido semillas de Col rizada por 70 de oro.");
            inventario.unshift("Col rizada");
            return 70;
        case 7:
            alert ("Has elegido semillas de Ajo por 40 de oro.");
            inventario.unshift("Ajo");
            return 40;
        case 99:
            break;
        default: 
            alert ("Ingresa un número de semilla válido (1 a 7).");
    }
}

function calcularCantidadYSubtotal (precio) {
    let cantidad = 0;
    do {
        cantidad = Number (prompt ("Cuántas bolsas de semillas vas a comprar? (Máximo 20 bolsas."));
        if (cantidad <= 0 || cantidad > 20 || isNaN(cantidad)) {
            alert("Ingresa una cantidad válida (entre 1 y 20).");
        }
    } while (cantidad <= 0 || cantidad > 20 || isNaN(cantidad));
    return subtotal (precio, cantidad);
}

// STORYTELING ------------------------------------

alert( "Hola, bienvenidx a Pueblo Pelícano. \nMi nombre es Pierre y esta es mi tienda.");
const nombre = prompt("¿Cómo te llamas?");
console.log(nombre);
alert("Muy bien " + nombre + ", estas son las semillas de primavera disponibles actualmente.");
verCatalogo(estacion);
menu (nombre);


//Hacer un while que mientras la opcion de comprar sea verdadera se repitan las funciones de comprar smeillas y la cantidad

    
    precio = precioProducto (productoElegido);
    alert ("Has elegido la opción " + productoElegido + " por " + cantidadElegida + " paquetes de semillas.");
    subTotalActual = subtotal (precio, cantidadElegida);
    alert ("Tienes un subtotal de " + subTotalActual + " en oro.");
    totalCompra = totalAPagar (totalCompra, subTotalActual);
    let decision = menu (nombre);
    while (decision === 1) {
        verCatalogo(estacion);
        decision = menu (nombre);
    }
    if (decision === 3) {
        comprar = false;
    }


if (totalCompra > 0) {
    alert("¡Gracias por comprar en la tienda de Pierre, " + nombre + "! Total a pagar: " + totalCompra + " monedas de oro.");
    console.log("Compra finalizada. Total abonado: " + totalCompra + " oro.");
} else {
    alert("¡Hasta luego, " + nombre + "! Vuelve cuando necesites semillas.");
}

