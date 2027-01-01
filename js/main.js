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

// function precioProducto (semillaElegida) {
//     switch (semillaElegida) {
//     case 1:
//         return 20;
//     case 2:
//         return 60;
//     case 3:
//         return 80;
//     case 4:
//         return 50;
//     case 5:
//         return 20;
//     case 6:
//         return 70;
//     case 7:
//         return 40;
//     default:
//         alert ("Ingresa un número de semilla disponible en el catálogo.");
//     }
// }

const subtotal = (precio, cantidad) => precio * cantidad;
const totalAPagar = (totalCompra, subtotal) => totalCompra + subtotal;

function menu (nombre) {
    let opcion = 0;
    while (opcion != 5) {
        opcion = Number (prompt (nombre + ", ¿qué deseas hacer? \nOpción 1: ver catálogo. \nOpción 2: comprar semillas. \nOpción 3: eliminar semillas. \nOpción 4: buscar en el inventario. \nOpción 5: salir."));
        switch (opcion) {
            case 1:
                verCatalogo (estacion);
                break;
            case 2:
                comprarSemillas (productoElegido);
            default:
                alert ("Ingrese una opción válida del menú.");
        }
    }


    
    // do {
        
    //     if (opcion != 1 && opcion != 2 && opcion != 3) {
            
    //     }
    // } while (opcion !== 1 && opcion !== 2 && opcion !== 3);
    // return opcion;       
}

function comprarSemillas (semillaElegida) {
    semillaElegida = Number (prompt ("¿Qué semilla quieres comprar? Elige un número según su posición en el catálogo.\nEscribe 99 para volver al menú."));
    switch (semillaElegida) {
        case 1:
            alert ("Has elegido semillas de Chirivía por 20 de oro.");
            inventario.unshift("Chirivía");
            inventario.sort();
            return 20;
        case 2:
            alert ("Has elegido Kit de judías por 60 de oro.");
            inventario.push("Kit de judías");
            inventario.sort();
            return 60;
        case 3:
            alert ("Has elegido semillas de Coliflor por 80 de oro.");
            inventario.push("Coliflor");
            inventario.sort();
            return 80;
        case 4:
            alert ("Has elegido semillas de Brotes de patata por 50 de oro.");
            inventario.unshift("Brotes de patata");
            inventario.sort();
            return 50;
        case 5:
            alert ("Has elegido semillas de Bulbos de tulipán por 20 de oro.");
            inventario.unshift("Bulbos de tulipán");
            inventario.sort();
            return 20;
        case 6:
            alert ("Has elegido semillas de Col rizada por 70 de oro.");
            inventario.unshift("Col rizada");
            inventario.sort();
            return 70;
        case 7:
            alert ("Has elegido semillas de Ajo por 40 de oro.");
            inventario.unshift("Ajo");
            inventario.sort();
            return 40;
        case 99:
            menu ();
        default: 
            alert ("Ingresa un número de semilla válido (1 a 7).");
    }
}

// STORYTELING ------------------------------------

alert( "Hola, bienvenidx a Pueblo Pelícano. \nMi nombre es Pierre y esta es mi tienda.");
const nombre = prompt("¿Cómo te llamas?");
console.log(nombre);
alert("Muy bien " + nombre + ", estas son las semillas de primavera disponibles actualmente.");
verCatalogo(estacion);
menu (nombre);


//Hacer un while que mientras la opcion de comprar sea verdadera se repitan las funciones de comprar smeillas y la cantidad

// while (comprar === true) {
//     do {
//     productoElegido = Number (prompt ("Indica el número de la semilla del catálogo a comprar."));
//     if (productoElegido < 1 || productoElegido > 7 || productoElegido === 0 || isNaN (productoElegido)) {
//             alert ("Ingresa un número de semilla válido (1 a 7).");
//         }
//     } while (productoElegido < 1 || productoElegido > 7 || productoElegido === 0 || isNaN (productoElegido));
    
//     do {
//         cantidadElegida = Number (prompt ("Indica la cantidad de semillas que quieres comprar. \nTen en cuenta que mi stock para cada semilla es de 20 bolsas."));
//         if(cantidadElegida <= 0 || cantidadElegida > 20 || isNaN (cantidadElegida)) {
//             alert ("Ingresa una cantidad mayor a 0 y menor o igual a 20.");
//         } 
//     } while (cantidadElegida <= 0 || cantidadElegida > 20 || isNaN(cantidadElegida));    
    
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
}

if (totalCompra > 0) {
    alert("¡Gracias por comprar en la tienda de Pierre, " + nombre + "! Total a pagar: " + totalCompra + " monedas de oro.");
    console.log("Compra finalizada. Total abonado: " + totalCompra + " oro.");
} else {
    alert("¡Hasta luego, " + nombre + "! Vuelve cuando necesites semillas.");
}

