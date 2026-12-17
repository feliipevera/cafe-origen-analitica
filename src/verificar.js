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


console.log("--- Reto 11 ---");
const ventasDiarias = [320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
710, 380, 360, 440, 500, 590, 650, 720, 400, 370];
console.log(a.mejorSemanaBruta(ventasDiarias, 7), a.mejorSemana(ventasDiarias, 7));
console.log("k mayor que dias:", a.mejorSemana(ventasDiarias, 40));

const dias = [];
for (let i = 0; i < 100000; i++) {
  dias.push(Math.floor(Math.random() * 1000));
}
for (const k of [7, 1000]) {
  console.time("bruta k=" + k);
  const r1 = a.mejorSemanaBruta(dias, k);
  console.timeEnd("bruta k=" + k);
  console.time("ventana k=" + k);
  const r2 = a.mejorSemana(dias, k);
  console.timeEnd("ventana k=" + k);
  console.log(r1.total === r2.total && r1.inicio === r2.inicio ? "OK" : "DIFERENTE");
}

for (const p of [100000, 140000, 40000]) {
  console.log(p, a.parMasCercano(catalogo, p));
}