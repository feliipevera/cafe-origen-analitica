const { ventas: ventasDia1 } = require("./datos");
const { generarVentas } = require("./generador");
const { catalogo } = require("./catalogo");
const a = require("./analitica");

const n = Number(process.argv[2]);
const ventas = n > 0 ? generarVentas(n) : ventasDia1;
const versionVieja = process.argv[3] === "v01";

function pesos(valor) {
  return "$" + Math.round(valor).toLocaleString("es-CO");
}

function mostrarDia(fecha) {
  const d = a.ventasDelDia(ventas, fecha);
  if (d.ventas === 0) {
    console.log(`${fecha}: sin ventas este dia (todo en 0)`);
  } else {
    console.log(`${fecha}: ${d.ventas} ventas, ${d.unidades} unidades, total ${pesos(d.total)}, ticket ${pesos(d.ticket)}`);
  }
}

function totalesPorDia(lista) {
  const porDia = new Map();
  for (const v of lista) {
    porDia.set(v.fecha, (porDia.get(v.fecha) || 0) + a.valorVenta(v));
  }
  const fechas = [...porDia.keys()].sort();
  return { fechas: fechas, totales: fechas.map((f) => porDia.get(f)) };
}

const t0 = performance.now();

console.log(versionVieja ? "===== REPORTE CAFE ORIGEN v0.1 =====" : "===== REPORTE CAFE ORIGEN v1.0 =====");
console.log(`Datos: ${ventas.length} ventas ${n > 0 ? "generadas" : "reales del Dia 1"}`);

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
mostrarDia("2026-10-01");

console.log("\n--- Clientes recurrentes ---");
const recurrentes = versionVieja ? a.clientesRecurrentes(ventas) : a.clientesRecurrentesSet(ventas);
console.log(`Cantidad: ${recurrentes.length}`);
console.log(`Primeros: ${recurrentes.slice(0, 5).join(", ")}`);

console.log("\n--- Producto estrella por ciudad ---");
for (const [ciudad, producto] of Object.entries(a.productoEstrellaPorCiudad(ventas))) {
  console.log(`${ciudad.padEnd(12)} ${producto}`);
}

console.log("\n--- Combo de regalo ---");
const combo = a.comboRegalo(catalogo, 87000);
console.log(combo ? `Tarjeta de ${pesos(87000)}: ${combo[0]} + ${combo[1]}` : "Sin combinacion posible");

console.log("\n--- Cliente para cupon ---");
const cupon = a.primerClienteUnico(ventas);
console.log(cupon ? `Primer cliente que compro una sola vez: ${cupon}` : "Ningun cliente compro una sola vez");

console.log("\n--- Mejor semana ---");
const dias = totalesPorDia(ventas);
const k = Math.min(7, dias.totales.length);
const semana = a.mejorSemana(dias.totales, k);
if (semana) {
  console.log(`Mejor racha de ${k} dias: desde ${dias.fechas[semana.inicio - 1]} con ${pesos(semana.total)}`);
} else {
  console.log("No hay dias para calcular la racha");
}

console.log(`\nTiempo total del reporte: ${(performance.now() - t0).toFixed(0)} ms`);