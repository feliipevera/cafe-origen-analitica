const { ventas } = require("./datos");
const a = require("./analitica");

const uno = [ventas[0]];
const vacio = [];

console.log("--- COMPLETO ---");
console.log("total:", a.totalVendido(ventas));
console.log("unidades:", a.unidadesVendidas(ventas));
console.log("mayor:", a.ventaMayor(ventas));
console.log("ticket:", a.ticketPromedio(ventas));
console.log("medellin:", a.ventasPorCiudad(ventas, "Medellín"));

console.log("--- UNO ---");
console.log("total:", a.totalVendido(uno));
console.log("unidades:", a.unidadesVendidas(uno));
console.log("mayor:", a.ventaMayor(uno));
console.log("ticket:", a.ticketPromedio(uno));
console.log("medellin:", a.ventasPorCiudad(uno, "Medellín"));

console.log("--- VACIO ---");
console.log("total:", a.totalVendido(vacio));
console.log("unidades:", a.unidadesVendidas(vacio));
console.log("mayor:", a.ventaMayor(vacio));
console.log("ticket:", a.ticketPromedio(vacio));
console.log("medellin:", a.ventasPorCiudad(vacio, "Medellín"));