const { generarVentas } = require("./generador");
const f = require("./analitica");

function contar(funcion, ventas) {
  const contador = { operaciones: 0 };
  funcion(ventas, contador);
  return contador.operaciones;
}

const filas = [];
for (const n of [100, 1000, 10000, 100000]) {
  const ventas = generarVentas(n);
  filas.push({
    n: n,
    totalVendido: contar(f.totalVendidoC, ventas),
    ventaMayor: contar(f.ventaMayorC, ventas),
    totalPorCiudad: contar(f.totalPorCiudadC, ventas),
    primeraVenta: contar(f.primeraVenta, ventas),
  });
}
console.table(filas);