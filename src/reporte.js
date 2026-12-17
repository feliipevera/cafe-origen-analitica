const { ventas } = require("./datos");
const a = require("./analitica");

function pesos(n) {
  return "$" + Math.round(n).toLocaleString("es-CO");
}

function mostrarDia(fecha) {
  const d = a.ventasDelDia(ventas, fecha);
  if (d.ventas === 0) {
    console.log(`${fecha}: sin ventas este dia (todo en 0)`);
  } else {
    console.log(`${fecha}: ${d.ventas} ventas, ${d.unidades} unidades, total ${pesos(d.total)}, ticket ${pesos(d.ticket)}`);
  }
}

console.log("===== REPORTE CAFE ORIGEN v0.1 =====");

console.log("\n--- Resumen general ---");
const mayor = a.ventaMayor(ventas);
console.log(`Total vendido:     ${pesos(a.totalVendido(ventas))}`);
console.log(`Unidades vendidas: ${a.unidadesVendidas(ventas)}`);
console.log(`Ticket promedio:   ${pesos(a.ticketPromedio(ventas))}`);
console.log(`Venta mayor:       ${pesos(a.valorVenta(mayor))} (id ${mayor.id}, ${mayor.producto})`);

console.log("\n--- Ventas por ciudad ---");
for (const [ciudad, total] of Object.entries(a.totalPorCiudad(ventas))) {
  console.log(`${ciudad.padEnd(12)} ${pesos(total)}`);
}

console.log("\n--- Unidades por producto ---");
for (const [producto, unidades] of Object.entries(a.unidadesPorProducto(ventas))) {
  console.log(`${producto.padEnd(22)} ${unidades}`);
}

console.log("\n--- Top 3 productos por valor ---");
console.table(a.topProductosPorValor(ventas, 3));

console.log("\n--- Resumen por dia ---");
mostrarDia("2026-09-01");
mostrarDia("2026-09-07");