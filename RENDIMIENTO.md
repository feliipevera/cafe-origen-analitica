# Rendimiento del motor de analitica Cafe Origen v0.2

n es la cantidad de ventas y k la cantidad de grupos distintos (4 ciudades o 5 productos)

## Clasificacion

| Funcion | Que hace | Tiempo | Espacio | Justificacion | Medido con 10000 |
|---|---|---|---|---|---|
| valorVenta | multiplica cantidad por precio | O(1) | O(1) | una sola multiplicacion sin ciclos | (ms) |
| totalVendido | suma el valor de todas las ventas | O(n) | O(1) | un ciclo y una variable acumuladora | (ms) |
| unidadesVendidas | suma las cantidades | O(n) | O(1) | un ciclo y una variable acumuladora | (ms) |
| ventaMayor | busca la venta de mayor valor | O(n) | O(1) | un ciclo y una referencia guardada | (ms) |
| ticketPromedio | promedio por venta valida | O(n) | O(1) | un ciclo y dos variables | (ms) |
| ventasPorCiudad | total de una ciudad | O(n) | O(1) | un ciclo con una condicion | (ms) |
| totalVendidoM | total con map y reduce | O(n) | O(n) | map crea un arreglo de n valores | (ms) |
| unidadesVendidasM | unidades con map y reduce | O(n) | O(n) | map crea un arreglo de n valores | (ms) |
| ventasPorCiudadM | ciudad con filter map y reduce | O(n) | O(n) | filter y map crean arreglos de hasta n | (ms) |
| totalPorCiudad | total de cada ciudad | O(n) | O(k) | un reduce y un objeto con una clave por ciudad | (ms) |
| unidadesPorProducto | unidades de cada producto | O(n) | O(k) | un reduce y un objeto con una clave por producto | (ms) |
| topProductosPorValor | los k productos de mas valor | O(n + k log k) | O(k) | un reduce sobre las ventas y un sort sobre los k productos | (ms) |
| ventasDelDia | resumen de un dia | O(n) | O(n) | filter crea un arreglo de hasta n ventas | (ms) |
| clientesRecurrentes | clientes que compraron mas de una vez | O(n^2) | O(n) | dos ciclos anidados que dan n por (n - 1) / 2 comparaciones y includes recorre el arreglo recurrentes | (ms) |
| totalCiudadCadena | total de una ciudad con cadena | O(n) | O(n) | 4 recorridos y 3 arreglos nuevos | (ms) |
| totalCiudadUnaPasada | total de una ciudad en un ciclo | O(n) | O(1) | 1 recorrido y ningun arreglo | (ms) |

## Proyeccion

Para 1000000 de ventas

- Funciones O(n): tiempo con 10000 por 100 porque n crece 100 veces
- clientesRecurrentes: tiempo con 16000 por 3906 porque (1000000 / 16000) al cuadrado es 3906

| Funcion | Tiempo medido | Estimado con 1000000 |
|---|---|---|
| totalVendido | (ms con 10000) | (ms por 100) |
| totalCiudadCadena | (ms con 10000) | (ms por 100) |
| clientesRecurrentes | (ms con 16000) | (ms por 3906 en minutos u horas) |

## Riesgos de mayor a menor

1. clientesRecurrentes
2. totalCiudadCadena
3. totalVendidoM unidadesVendidasM ventasPorCiudadM y ventasDelDia
4. totalPorCiudad unidadesPorProducto y topProductosPorValor
5. Funciones O(n) con espacio O(1) y valorVenta

Criterio: primero el crecimiento del tiempo porque O(n^2) se vuelve inutilizable con pocos datos mas y despues la memoria porque una funcion que crea arreglos de n elementos gasta mas en un servidor limitado

## Plan de optimizacion de clientesRecurrentes

- Trabajo que se repite: cada venta se compara con todas las siguientes para saber si su cliente ya aparecio y includes vuelve a recorrer la lista de recurrentes cada vez
- Informacion que se podria guardar: un objeto que cuente cuantas veces aparece cada cliente
- Idea: recorrer las ventas una sola vez sumando 1 al contador del cliente y al final tomar los clientes con contador mayor que 1 asi buscar un cliente cuesta lo mismo sin importar el tamano y el tiempo baja a O(n)
aun no se implementa