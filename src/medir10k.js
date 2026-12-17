const { generarVentas } = require("./generador");
const a = require("./analitica");

const ventas = generarVentas(10000);
const pruebas = {
  valorVenta: () => a.valorVenta(ventas[0]),
  totalVendido: () => a.totalVendido(ventas),
  unidadesVendidas: () => a.unidadesVendidas(ventas),
  ventaMayor: () => a.ventaMayor(ventas),
  ticketPromedio: () => a.ticketPromedio(ventas),
  ventasPorCiudad: () => a.ventasPorCiudad(ventas, "Cali"),
  totalVendidoM: () => a.totalVendidoM(ventas),
  unidadesVendidasM: () => a.unidadesVendidasM(ventas),
  ventasPorCiudadM: () => a.ventasPorCiudadM(ventas, "Cali"),
  totalPorCiudad: () => a.totalPorCiudad(ventas),
  unidadesPorProducto: () => a.unidadesPorProducto(ventas),
  topProductosPorValor: () => a.topProductosPorValor(ventas, 3),
  ventasDelDia: () => a.ventasDelDia(ventas, "2026-09-01"),
  clientesRecurrentes: () => a.clientesRecurrentes(ventas),
  totalCiudadCadena: () => a.totalCiudadCadena(ventas, "Cali"),
  totalCiudadUnaPasada: () => a.totalCiudadUnaPasada(ventas, "Cali"),
};

const filas = [];
for (const nombre in pruebas) {
  const inicio = performance.now();
  pruebas[nombre]();
  filas.push({ funcion: nombre, ms: (performance.now() - inicio).toFixed(3) });
}
console.table(filas);