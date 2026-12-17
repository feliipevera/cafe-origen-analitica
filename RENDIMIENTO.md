# Rendimiento del motor de analitica Cafe Origen v0.2

n es la cantidad de ventas y k la cantidad de grupos distintos (4 ciudades o 5 productos)

## Clasificacion

## Clasificacion

n es la cantidad de ventas y k la cantidad de grupos distintos (4 ciudades o 5 productos)

| Funcion | Que hace | Tiempo | Espacio | Justificacion | Medido con 10000 |
|
| valorVenta | multiplica cantidad por precio | O(1) | O(1) | una sola multiplicacion sin ciclos | 0.036 ms |
| totalVendido | suma el valor de todas las ventas | O(n) | O(1) | un ciclo y una variable acumuladora | 1.075 ms |
| unidadesVendidas | suma las cantidades | O(n) | O(1) | un ciclo y una variable acumuladora | 0.350 ms |
| ventaMayor | busca la venta de mayor valor | O(n) | O(1) | un ciclo y una referencia guardada | 0.448 ms |
| ticketPromedio | promedio por venta valida | O(n) | O(1) | un ciclo y dos variables | 1.264 ms |
| ventasPorCiudad | total de una ciudad | O(n) | O(1) | un ciclo con una condicion | 0.748 ms |
| totalVendidoM | total con map y reduce | O(n) | O(n) | map crea un arreglo de n valores | 0.223 ms |
| unidadesVendidasM | unidades con map y reduce | O(n) | O(n) | map crea un arreglo de n valores | 0.228 ms |
| ventasPorCiudadM | ciudad con filter map y reduce | O(n) | O(n) | filter y map crean arreglos de hasta n | 0.462 ms |
| totalPorCiudad | total de cada ciudad | O(n) | O(k) | un reduce y un objeto con una clave por ciudad | 1.147 ms |
| unidadesPorProducto | unidades de cada producto | O(n) | O(k) | un reduce y un objeto con una clave por producto | 0.353 ms |
| topProductosPorValor | los k productos de mas valor | O(n + k log k) | O(k) | un reduce sobre las ventas y un sort sobre los k productos | 0.399 ms |
| ventasDelDia | resumen de un dia | O(n) | O(n) | filter crea un arreglo de hasta n ventas | 0.239 ms |
| clientesRecurrentes | clientes que compraron mas de una vez | O(n al cuadrado) | O(n) | dos ciclos anidados que dan n por (n - 1) / 2 comparaciones y includes recorre el arreglo recurrentes | 414.409 ms |
| totalCiudadCadena | total de una ciudad con cadena | O(n) | O(n) | 4 recorridos y 3 arreglos nuevos | 0.939 ms |
| totalCiudadUnaPasada | total de una ciudad en un ciclo | O(n) | O(1) | 1 recorrido y ningun arreglo | 0.801 ms |
| clientesRecurrentesSet | clientes que compraron mas de una vez con Set | O(n) | O(n) | un recorrido y has y add de tiempo constante y dos Set de hasta n clientes | 2.148 ms |
| comprasPorCliente | cuenta las compras de cada cliente | O(n) | O(n) | un recorrido y un Map con un cliente por clave | 0.877 ms |
| clientesRecurrentesMap | recurrentes a partir del Map | O(n) | O(n) | recorre las ventas una vez y luego recorre el Map | 1.441 ms |
| comboRegaloFuerzaBruta | par de productos que suma el valor | O(n al cuadrado) | O(1) | dos ciclos anidados que prueban todos los pares | 0.057 ms con 8 productos |
| comboRegalo | par de productos que suma el valor | O(n) | O(n) | un recorrido del catalogo y un Map con los precios vistos | 0.039 ms con 8 productos |
| productoEstrellaPorCiudad | producto mas frecuente de cada ciudad | O(n) | O(n) | un recorrido para contar y otro sobre los conteos | 2.126 ms |
| primerClienteUnico | primer cliente con una sola compra | O(n) | O(n) | dos recorridos seguidos y un Map de conteos | 0.990 ms |
| mejorSemanaBruta | mejor bloque de k dias | O(n por k) | O(1) | para cada bloque suma k dias desde cero | 3.271 ms |
| mejorSemana | mejor bloque de k dias | O(n) | O(1) | ventana deslizante que suma uno y resta otro por paso | 0.550 ms |
| parMasCercano | par mas cercano al presupuesto | O(n log n) | O(n) | el ordenamiento domina y los punteros recorren una vez | 0.054 ms con 8 productos |

## Proyeccion

## Proyeccion

Para 1000000 de ventas

- Funciones O(n): tiempo con 10000 por 100 porque n crece 100 veces
- clientesRecurrentes: tiempo con 10000 por 10000 porque (1000000 / 10000) al cuadrado es 10000

| Funcion | Medido con 10000 | Estimado con 1000000 |
|---|---|---|
| totalVendido | 1.075 ms | 107.5 ms |
| totalCiudadCadena | 0.939 ms | 93.9 ms |
| clientesRecurrentesSet | 2.148 ms | 214.8 ms |
| clientesRecurrentes | 414.409 ms | 4144090 ms que son cerca de 69 minutos |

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


## Comparacion v0.1 vs v1.0

Tiempo total del reporte en ms

| n | v0.1 | v1.0 | mejora |
|---|---|---|---|
| 10000 | 443 | 37 | 12 veces mas rapida |
| 100000 | 69595 | 108 | 644 veces mas rapida |

La diferencia esta en clientes recurrentes: v0.1 usa dos ciclos anidados O(n al cuadrado) y v1.0 usa un Set O(n)
Con 100000 ventas la v0.1 tarda mas de un minuto y la v1.0 menos de un segundo