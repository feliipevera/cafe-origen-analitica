const { generarVentas } = require("./generador");
const a = require("./analitica");
const { catalogo } = require("./catalogo");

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
  clientesRecurrentesSet: () => a.clientesRecurrentesSet(ventas),
  comprasPorCliente: () => a.comprasPorCliente(ventas),
  clientesRecurrentesMap: () => a.clientesRecurrentesMap(ventas),
  comboRegaloFuerzaBruta: () => a.comboRegaloFuerzaBruta(catalogo, 87000),
  comboRegalo: () => a.comboRegalo(catalogo, 87000),
  productoEstrellaPorCiudad: () => a.productoEstrellaPorCiudad(ventas),
  primerClienteUnico: () => a.primerClienteUnico(ventas),
  mejorSemanaBruta: () => a.mejorSemanaBruta(ventas.map((v) => a.valorVenta(v)), 7),
  mejorSemana: () => a.mejorSemana(ventas.map((v) => a.valorVenta(v)), 7),
  parMasCercano: () => a.parMasCercano(catalogo, 100000),
};

const filas = [];
for (const nombre in pruebas) {
  const inicio = performance.now();
  pruebas[nombre]();
  filas.push({ funcion: nombre, ms: (performance.now() - inicio).toFixed(3) });
}
console.table(filas);