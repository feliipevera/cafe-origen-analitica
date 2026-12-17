const { generarVentas } = require("./generador");
const a = require("./analitica");

const ventas = generarVentas(10000);
const cadena = a.totalCiudadCadena(ventas, "Medellín");
const pasada = a.totalCiudadUnaPasada(ventas, "Medellín");

console.log("cadena:", cadena);
console.log("una pasada:", pasada);
console.log(cadena === pasada ? "OK" : "DIFERENTE");