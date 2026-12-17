const productos = [
  { nombre: "Origen Huila 500 g", precio: 42000 },
  { nombre: "Origen Narino 250 g", precio: 26000 },
  { nombre: "Origen Sierra 500 g", precio: 45000 },
  { nombre: "Prensa francesa", precio: 95000 },
  { nombre: "Molino manual", precio: 120000 },
];
const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];

function azar(max) {
  return Math.floor(Math.random() * max);
}

function generarVentas(n) {
  const ventas = [];
  const clientes = Math.max(1, Math.floor(n / 3));
  for (let i = 1; i <= n; i++) {
    const producto = productos[azar(productos.length)];
    ventas.push({
      id: i,
      fecha: "2026-09-" + String(azar(28) + 1).padStart(2, "0"),
      cliente: "C" + (azar(clientes) + 1),
      producto: producto.nombre,
      ciudad: ciudades[azar(ciudades.length)],
      cantidad: azar(5) + 1,
      precio: producto.precio,
    });
  }
  return ventas;
}

module.exports = { generarVentas };