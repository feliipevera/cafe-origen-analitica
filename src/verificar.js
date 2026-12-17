const { ventas } = require("./datos");
const a = require("./analitica");

function comparar(nombre, ciclo, metodo) {
  console.log(nombre, ciclo === metodo ? "OK" : "DIFERENTE");
}

comparar("total", a.totalVendido(ventas), a.totalVendidoM(ventas));
comparar("unidades", a.unidadesVendidas(ventas), a.unidadesVendidasM(ventas));
comparar("Medellin", a.ventasPorCiudad(ventas, "Medellín"), a.ventasPorCiudadM(ventas, "Medellín"));
comparar("Bogota", a.ventasPorCiudad(ventas, "Bogotá"), a.ventasPorCiudadM(ventas, "Bogotá"));

console.log(a.totalPorCiudad(ventas));
console.log(a.unidadesPorProducto(ventas));
console.log(a.topProductosPorValor(ventas, 3));
console.log("primer id:", ventas[0].id, "- ultimo id:", ventas[11].id);

console.log("--- Depuracion ---");
const prueba = [
  { id: 1, fecha: "2026-09-01", cliente: "C01", producto: "X", ciudad: "Bogotá", cantidad: 1, precio: 1000 },
  { id: 2, fecha: "2026-09-01", cliente: "C02", producto: "X", ciudad: "Bogotá ", cantidad: 1, precio: 1000 },
];
console.log("grupos:", a.totalPorCiudad(prueba));
console.log("ticket dia sin ventas:", a.ventasDelDia(ventas, "2026-09-07").ticket);
console.log("version mala (sin proteccion):", 0 / 0);


const { catalogo } = require("./catalogo");
console.log("--- Reto 10 ---");
for (const valor of [87000, 61000, 10000]) {
  console.log(valor, a.comboRegaloFuerzaBruta(catalogo, valor), a.comboRegalo(catalogo, valor));
}
console.log("catalogo vacio:", a.comboRegalo([], 87000));
console.log(a.productoEstrellaPorCiudad(ventas));
console.log("primer cliente unico:", a.primerClienteUnico(ventas));