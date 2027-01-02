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

function menu (nombre) {
    let opcion = 0;
    while (opcion != 6) {
        opcion = Number (prompt (nombre + ", ¿qué deseas hacer? \nOpción 1: ver catálogo. \nOpción 2: comprar semillas. \nOpción 3: eliminar semillas. \nOpción 4: buscar en el inventario. \nOpción 5: ver inventario. \nOpción 6: salir."));
        switch (opcion) {
            case 1:
                verCatalogo (estacion);
                break;
            case 2:
                precio = comprarSemillas ();
                if (precio > 0) {
                    cantidadElegida = pedirCantidad ();
                    subTotalActual = subtotal (precio, cantidadElegida);
                    alert ("Tienes un subtotal de " + subTotalActual + " en oro.");
                    totalCompra = totalAPagar (totalCompra, subTotalActual);
                }
                break;
            case 3:
                eliminarSemillas();
                break;
            case 4:
            case 5:
                verInventario ();
                break;
            case 6:
                break;
            default:
                alert ("Ingrese una opción válida del menú.");
        }
    }    
}

function comprarSemillas () {
    let semillaElegida = Number (prompt ("¿Qué semilla quieres comprar? Eligela según su posición en el catálogo.\nEscribe 99 para volver al menú.\n" + semillasPrimavera.join("\n")));
    switch (semillaElegida) {
        case 1:
            alert ("Has elegido semillas de chirivía por 20 de oro.");
            inventario.unshift("chirivia");
            return 20;
        case 2:
            alert ("Has elegido Kit de judias por 60 de oro.");
            inventario.push("kit de judias");
            return 60;
        case 3:
            alert ("Has elegido semillas de coliflor por 80 de oro.");
            inventario.push("coliflor");
            return 80;
        case 4:
            alert ("Has elegido semillas de Brotes de patata por 50 de oro.");
            inventario.unshift("brotes de patata");
            return 50;
        case 5:
            alert ("Has elegido semillas de Bulbos de tulipan por 20 de oro.");
            inventario.unshift("bulbos de tulipan");
            return 20;
        case 6:
            alert ("Has elegido semillas de Col rizada por 70 de oro.");
            inventario.unshift("col rizada");
            return 70;
        case 7:
            alert ("Has elegido semillas de ajo por 40 de oro.");
            inventario.unshift("ajo");
            return 40;
        case 99:
            return 0;
        default: 
            alert ("Ingresa un número de semilla válido (1 a 7).");
            return 0;
    }
}

function pedirCantidad () {
    let cantidad = 0;
    do {
        cantidad = Number(prompt("¿Cuántas semillas quieres comprar? (Máximo 20 bolsas)."));
        if (cantidad <= 0 || cantidad > 20 || isNaN(cantidad)) {
            alert("Ingresa una cantidad mayor a 0 y menor o igual a 20.");
        }
    } while (cantidad <= 0 || cantidad > 20 || isNaN(cantidad));
    return cantidad;
}

const subtotal = (precio, cantidad) => precio * cantidad;
const totalAPagar = (totalCompra, subtotal) => totalCompra + subtotal;

function eliminarSemillas () {
    if (inventario.length === 0) {
        alert ("Tu inventario está vacío, no tienes nada para eliminar.")
        return 0;
    }
    let semillaABorrar = prompt ("¿Qué semilla quieres eliminar del inventario?\n" + inventario.join("\n")).toLowerCase();
    let indice = inventario.indexOf(semillaABorrar);
    if (indice !== -1) {
        let semillaEliminada = inventario.splice (indice, 1);
        alert ("Has eliminado: " + semillaEliminada);
    } else {
        alert ("Esa semilla no está en tu inventario.")
    }
}

function verInventario () {
    if (inventario.length === 0) {
        alert ("Tu inventario está vacío.")
        return 0;
    }
    let lista = "Inventario: \n";
    for (const elemento of inventario) {
        lista += "-" + elemento + "\n";
    }
    alert (lista);
}

// STORYTELING ------------------------------------

alert( "Hola, bienvenidx a Pueblo Pelícano. \nMi nombre es Pierre y esta es mi tienda.");
const nombre = prompt("¿Cómo te llamas?");
console.log(nombre);
alert("Muy bien " + nombre + ", estas son las semillas de primavera disponibles actualmente.");
verCatalogo(estacion);
menu (nombre);

if (totalCompra > 0) {
    alert("¡Gracias por comprar en la tienda de Pierre, " + nombre + "! Total a pagar: " + totalCompra + " monedas de oro.");
    console.log("Compra finalizada. Total abonado: " + totalCompra + " oro.");
} else {
    alert("¡Hasta luego, " + nombre + "! Vuelve cuando necesites semillas.");
}

