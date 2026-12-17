const { ventas } = require("./datos");
const { generarVentas } = require("./generador");
const { clientesRecurrentes } = require("./analitica");

console.log("Dia 1:", clientesRecurrentes(ventas));

for (const n of [1000, 2000, 4000, 8000, 16000]) {
  const datos = generarVentas(n);
  console.time("n=" + n);
  clientesRecurrentes(datos);
  console.timeEnd("n=" + n);
}