function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
  let total = 0;
  for (const venta of ventas) {
    total = total + valorVenta(venta);
  }
  return total;
}

function unidadesVendidas(ventas) {
  let unidades = 0;
  for (const venta of ventas) {
    unidades = unidades + venta.cantidad;
  }
  return unidades;
}

function ventaMayor(ventas) {
  let mayor = null;
  for (const venta of ventas) {
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}

function ticketPromedio(ventas) {
  let total = 0;
  let validas = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total = total + valorVenta(venta);
      validas = validas + 1;
    }
  }
  if (validas === 0) {
    return 0;
  }
  return total / validas;
}

function ventasPorCiudad(ventas, ciudad) {
  let total = 0;
  const buscada = ciudad.trim().toLowerCase();
  for (const venta of ventas) {
    const ciudadVenta = venta.ciudad.trim().toLowerCase();
    if (ciudadVenta === buscada) {
      total = total + valorVenta(venta);
    }
  }
  return total;
}

function totalVendidoM(ventas) {
  return ventas.map(valorVenta).reduce((suma, valor) => suma + valor, 0);
}

function unidadesVendidasM(ventas) {
  return ventas.map((v) => v.cantidad).reduce((suma, c) => suma + c, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  return ventas
    .filter((v) => v.ciudad.trim().toLowerCase() === buscada)
    .map(valorVenta)
    .reduce((suma, valor) => suma + valor, 0);
}

function totalPorCiudad(ventas) {
  return ventas.reduce((grupos, v) => {
    const limpia = v.ciudad.trim().toLowerCase();
    const clave = limpia.charAt(0).toUpperCase() + limpia.slice(1);
    grupos[clave] = (grupos[clave] || 0) + valorVenta(v);
    return grupos;
  }, {});
}

function unidadesPorProducto(ventas) {
  return ventas.reduce((grupos, v) => {
    grupos[v.producto] = (grupos[v.producto] || 0) + v.cantidad;
    return grupos;
  }, {});
}

function topProductosPorValor(ventas, k) {
  const valores = ventas.reduce((grupos, v) => {
    grupos[v.producto] = (grupos[v.producto] || 0) + valorVenta(v);
    return grupos;
  }, {});
  const lista = [...Object.entries(valores)];
  return lista
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([producto, valor]) => ({ producto, valor }));
}

function ventasDelDia(ventas, fecha) {
  const delDia = ventas.filter((v) => v.fecha === fecha);
  return {
    fecha: fecha,
    ventas: delDia.length,
    unidades: unidadesVendidas(delDia),
    total: totalVendido(delDia),
    ticket: ticketPromedio(delDia),
  };
}

function totalVendidoC(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    contador.operaciones++;
    total = total + valorVenta(venta);
  }
  return total;
}

function ventaMayorC(ventas, contador) {
  let mayor = null;
  for (const venta of ventas) {
    contador.operaciones++;
    contador.operaciones++;
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}

function totalPorCiudadC(ventas, contador) {
  const grupos = {};
  for (const venta of ventas) {
    contador.operaciones++;
    const ciudad = venta.ciudad.trim().toLowerCase();
    contador.operaciones++;
    if (grupos[ciudad] === undefined) {
      grupos[ciudad] = 0;
    }
    grupos[ciudad] = grupos[ciudad] + valorVenta(venta);
  }
  return grupos;
}

function primeraVenta(ventas, contador) {
  contador.operaciones++;
  return ventas[0];
}

function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (ventas[i].cliente === ventas[j].cliente &&
          !recurrentes.includes(ventas[i].cliente)) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

function totalCiudadCadena(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  return ventas
    .map((v) => ({ ...v, ciudad: v.ciudad.trim().toLowerCase() }))
    .filter((v) => v.ciudad === buscada)
    .map(valorVenta)
    .reduce((suma, valor) => suma + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    if (venta.ciudad.trim().toLowerCase() === buscada) {
      total = total + valorVenta(venta);
    }
  }
  return total;
}

function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();
  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }
  return [...recurrentes];
}

function comprasPorCliente(ventas) {
  const compras = new Map();
  for (const venta of ventas) {
    compras.set(venta.cliente, (compras.get(venta.cliente) || 0) + 1);
  }
  return compras;
}

function clientesRecurrentesMap(ventas) {
  const recurrentes = [];
  for (const [cliente, cantidad] of comprasPorCliente(ventas)) {
    if (cantidad > 1) {
      recurrentes.push(cliente);
    }
  }
  return recurrentes;
}

function comboRegaloFuerzaBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i].nombre, catalogo[j].nombre];
      }
    }
  }
  return null;
}

function comboRegalo(catalogo, valor) {
  const vistos = new Map();
  for (const producto of catalogo) {
    const complemento = valor - producto.precio;
    if (vistos.has(complemento)) {
      return [vistos.get(complemento), producto.nombre];
    }
    vistos.set(producto.precio, producto.nombre);
  }
  return null;
}

function productoEstrellaPorCiudad(ventas) {
  const porCiudad = new Map();
  for (const venta of ventas) {
    const limpia = venta.ciudad.trim().toLowerCase();
    const ciudad = limpia.charAt(0).toUpperCase() + limpia.slice(1);
    if (!porCiudad.has(ciudad)) {
      porCiudad.set(ciudad, new Map());
    }
    const conteo = porCiudad.get(ciudad);
    conteo.set(venta.producto, (conteo.get(venta.producto) || 0) + 1);
  }
  const estrellas = {};
  for (const [ciudad, conteo] of porCiudad) {
    let mejor = null;
    let max = 0;
    for (const [producto, veces] of conteo) {
      if (veces > max) {
        max = veces;
        mejor = producto;
      }
    }
    estrellas[ciudad] = mejor;
  }
  return estrellas;
}

function primerClienteUnico(ventas) {
  const conteo = new Map();
  for (const venta of ventas) {
    conteo.set(venta.cliente, (conteo.get(venta.cliente) || 0) + 1);
  }
  for (const venta of ventas) {
    if (conteo.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }
  return null;
}

function mejorSemanaBruta(dias, k) {
  if (k <= 0 || k > dias.length) {
    return null;
  }
  let mejorTotal = 0;
  let inicio = 0;
  for (let i = 0; i <= dias.length - k; i++) {
    let suma = 0;
    for (let j = i; j < i + k; j++) {
      suma = suma + dias[j];
    }
    if (i === 0 || suma > mejorTotal) {
      mejorTotal = suma;
      inicio = i + 1;
    }
  }
  return { total: mejorTotal, inicio: inicio };
}

function mejorSemana(dias, k) {
  if (k <= 0 || k > dias.length) {
    return null;
  }
  let suma = 0;
  for (let i = 0; i < k; i++) {
    suma = suma + dias[i];
  }
  let mejorTotal = suma;
  let inicio = 1;
  for (let i = k; i < dias.length; i++) {
    suma = suma + dias[i] - dias[i - k];
    if (suma > mejorTotal) {
      mejorTotal = suma;
      inicio = i - k + 2;
    }
  }
  return { total: mejorTotal, inicio: inicio };
}

function parMasCercano(catalogo, presupuesto) {
  const ordenado = [...catalogo].sort((a, b) => a.precio - b.precio);
  let izq = 0;
  let der = ordenado.length - 1;
  let mejor = null;
  let mejorSuma = 0;
  while (izq < der) {
    const suma = ordenado[izq].precio + ordenado[der].precio;
    if (suma > presupuesto) {
      der--;
    } else {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejor = [ordenado[izq].nombre, ordenado[der].nombre];
      }
      izq++;
    }
  }
  return mejor;
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  totalVendidoC,
  ventaMayorC,
  totalPorCiudadC,
  primeraVenta,
  clientesRecurrentes,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  clientesRecurrentesSet,
  comprasPorCliente,
  clientesRecurrentesMap,
  comboRegaloFuerzaBruta,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano,
};
