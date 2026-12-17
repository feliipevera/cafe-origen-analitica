const { ventas } = require("./datos");
const { generarVentas } = require("./generador");
const a = require("./analitica");

function ordenado(lista) {
  return JSON.stringify([...lista].sort());
}

function iguales(datos) {
  const o = ordenado(a.clientesRecurrentes(datos));
  const s = ordenado(a.clientesRecurrentesSet(datos));
  const m = ordenado(a.clientesRecurrentesMap(datos));
  return o === s && s === m;
}

console.log("Dia 1 iguales:", iguales(ventas));
console.log("5000 iguales:", iguales(generarVentas(5000)));

function tiempo(funcion, datos) {
  const inicio = performance.now();
  funcion(datos);
  return (performance.now() - inicio).toFixed(2);
}

const filas = [];
for (const n of [1000, 10000, 100000]) {
  const datos = generarVentas(n);
  filas.push({
    n: n,
    original: n <= 10000 ? tiempo(a.clientesRecurrentes, datos) : "no medida",
    set: tiempo(a.clientesRecurrentesSet, datos),
    map: tiempo(a.clientesRecurrentesMap, datos),
  });
}
console.table(filas);