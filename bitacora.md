# bitacora cafe origen dia 1 punto 5 dicionario

| Propiedad | Tipo | Significado |

* id | number | Identificador único de la venta 
* fecha | string | Fecha de la venta es texto no objeto esta entre ""
* cliente | string | Código del cliente (C01, C02...). Un mismo cliente puede aparecer en varias ventas 
* producto | string | Nombre del producto vendido 
* ciudad | string | Ciudad donde se hizo la venta 
* cantidad | number | Unidades vendidas en esa venta 
* precio | number | Precio en pesos colombianos

# Casos borde detectados 3 problemas de calidad

1. Ciudad con mayúsculas inconsistentes =id 5: "medellín" vs "Medellín"
   Si agrupo por ciudad, se contaría como dos ciudades distintas
   Decisión: normalizar la ciudad primera letra en mayúscula antes de agrupar

2. Cantidad igual a 0 =id 8
   Una venta de 0 unidades no genera ingreso y podría distorsionar promedios y conteos
   Decisión: excluir los registros con cantidad 0 de los cálculos de ventas

3. Clientes repetidos =C01 aparece 3 veces; C02 y C03, 2 veces
   Contar registros no es lo mismo que contar clientes
   Decisión: para - número de clientes: contaré códigos únicos no filas


## Reto 2: Los numeros del dia

### Plan en pseudocodigo

valorVenta: devuelve cantidad * precio

totalVendido:
- recorro todas las ventas
- sin condicion
- acumulo el valorVenta de cada una
- inicio en 0

unidadesVendidas:
- recorro todas las ventas
- sin condicion
- acumulo la cantidad de cada una
- inicio en 0

ventaMayor:
- recorro todas las ventas
- si es la primera o su valor es mayor que el de la mayor guardada, la guardo
- guardo el registro completo
- inicio en null (todavia no hay ninguna)

ticketPromedio:
- recorro todas las ventas
- solo cuento las que tienen cantidad mayor que 0
- acumulo el valor y cuento cuantas son validas
- inicio en 0 y 0, al final divido total entre validas

ventasPorCiudad:
- recorro todas las ventas
- si la ciudad de la venta (sin espacios y en minuscula) es igual a la ciudad buscada (igual limpiada)
- acumulo el valorVenta
- inicio en 0


### Que devuelve cada funcion con arreglo vacio

| Funcion | Devuelve | Por que |
|
| totalVendido([]) | 0 | no se sumo nada |
| unidadesVendidas([]) | 0 | no se sumo nada |
| ventaMayor([]) | null | no hay ningun registro para devolver |
| ticketPromedio([]) | 0 | si no hay ventas validas no se puede dividir, asi evito NaN |
| ventasPorCiudad([], "Medellin") | 0 | no hay ventas en esa ciudad |

### Decisiones de casos borde

- La venta id 8 (cantidad 0) no cuenta como venta valida en el ticket promedio, pero suma 0 en el total.
- La ciudad "medellin" se compara limpiada con trim y toLowerCase, asi cuenta como Medellin.

### Traza 1: totalVendido con la muestra completa

| id | valorVenta | total acumulado |
|---|---|---|
| inicio | | 0 |
| 1 | 84000 | 84000 |
| 2 | 26000 | 110000 |
| 3 | 95000 | 205000 |
| 4 | 42000 | 247000 |
| 5 | 135000 | 382000 |
| 6 | 52000 | 434000 |
| 7 | 120000 | 554000 |
| 8 | 0 | 554000 |
| 9 | 90000 | 644000 |
| 10 | 168000 | 812000 |
| 11 | 95000 | 907000 |
| 12 | 78000 | 985000 |

Resultado a mano: 985000. El programa tambien da 985000. Coinciden

### Traza 2: ventasPorCiudad(ventas, "Medellin")

| id | ciudad limpiada | coincide | total acumulado |
|---|---|---|---|
| inicio | | | 0 |
| 1 | medellin | si | 84000 |
| 2 | bogota | no | 84000 |
| 3 | cali | no | 84000 |
| 4 | medellin | si | 126000 |
| 5 | medellin | si | 261000 |
| 6 | bogota | no | 261000 |
| 7 | bogota | no | 261000 |
| 8 | cali | no | 261000 |
| 9 | cali | no | 261000 |
| 10 | pereira | no | 261000 |
| 11 | medellin | si | 356000 |
| 12 | bogota | no | 356000 |

Resultado a mano: 356000. El programa tambien da 356000. Coinciden


## Reto 3: Del ciclo al metodo

| Funcion | Que recorro | Que filtro | Que transformo | Que acumulo | Como agrupo |
|
| totalVendidoM | todas las ventas | nada | cada venta a su valor (map) | suma de valores (reduce) | no agrupo |
| unidadesVendidasM | todas las ventas | nada | cada venta a su cantidad (map) | suma de cantidades (reduce) | no agrupo |
| ventasPorCiudadM | todas las ventas | las de la ciudad buscada (filter) | cada venta a su valor (map) | suma de valores (reduce) | no agrupo |
| totalPorCiudad | todas las ventas | nada | ciudad limpiada y valor | total de cada ciudad | por ciudad, con objeto diccionario |
| unidadesPorProducto | todas las ventas | nada | nada | unidades de cada producto | por producto, con objeto diccionario |
| topProductosPorValor | todas las ventas | nada (slice toma los k primeros) | pares producto-valor a objetos | valor de cada producto | por producto, luego ordeno de mayor a menor |

### Decisiones
- Ordeno una copia con [...] para no cambiar el arreglo ventas
- Con verificar.js comprobe que ciclo y metodo dan lo mismo: todo OK


## Reto 4: Depuracion

### Error 1: Bogota aparecia dos veces
- Sintoma: en ventas por ciudad salian dos grupos de Bogota
- Entrada que lo produce: ciudad "Bogota" y ciudad "Bogota " (con espacio al final).
- Hipotesis: el programa usa el texto tal cual como clave y JavaScript los ve como dos textos distintos.
- Prueba: ejecute totalPorCiudad con dos ventas de prueba, una con espacio y otra sin espacio.
- Causa: la version preliminar no limpiaba el nombre antes de agrupar.
- Correccion: mi version usa trim y toLowerCase antes de crear la clave. La prueba da un solo grupo Bogota con 2000, asi que el error ya no existe.

### Error 2: ticket promedio daba NaN
- Sintoma: al filtrar un dia sin ventas el ticket salia NaN.
- Entrada que lo produce: arreglo vacio, por ejemplo la fecha 2026-09-07.
- Hipotesis: se divide el total entre la cantidad de ventas validas y ahi hay 0 / 0.
- Prueba: console.log(0 / 0) da NaN. Luego ejecute ventasDelDia con 2026-09-07.
- Causa: la version preliminar dividia sin revisar si habia ventas validas.
- Correccion: ticketPromedio tiene if (validas === 0) return 0. La prueba muestra ticket 0, asi que el error ya no existe.


## Reto 5: Cuanto cuesta cada reporte

### Prediccion antes de medir
- totalVendido: si n se multiplica por 10 las operaciones se multiplican por 10
- ventaMayor: se multiplican por 10
- totalPorCiudad: se multiplican por 10
- primeraVenta: no cambian


### Resultados

| n | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|
| 100 | 100 | 200 | 200 | 1 |
| 1000 | 1000 | 2000 | 2000 | 1 |
| 10000 | 10000 | 20000 | 20000 | 1 |
| 100000 | 100000 | 200000 | 200000 | 1 |

### Comparacion con mi prediccion
Acerte en las cuatro funciones: cada vez que n se multiplico por 10 las tres funciones con ciclo tambien se multiplicaron por 10 y primeraVenta se quedo en 1

### Clasificacion Big O
- totalVendido es O(n) porque tiene un solo ciclo que visita cada venta una vez y los numeros crecen 10 veces cuando n crece 10 veces
- ventaMayor es O(n) porque tiene un solo ciclo con una comparacion por venta y da 2n que crece igual de lineal (las constantes no cambian la clasificacion)
- totalPorCiudad es O(n) porque recorre las ventas una sola vez y buscar una ciudad en el objeto cuesta lo mismo sin importar el tamano
- primeraVenta es O(1) porque solo mira la posicion 0 y no depende de n


## Reto 6: El reporte que se volvio lento

### Verificacion
Con los 12 datos del Dia 1 devuelve C01 C02 y C03

### Traza con 5 ventas
Clientes en orden: C01 C02 C01 C03 C02

| i | j que compara | comparaciones |
|
| 0 | 1 2 3 4 | 4 |
| 1 | 2 3 4 | 3 |
| 2 | 3 4 | 2 |
| 3 | 4 | 1 |
| total | | 10 |

Con n ventas hace n por (n - 1) dividido 2 comparaciones que es casi n al cuadrado dividido 2

### Tiempos medidos

| n | tiempo en ms |
|
| 1000 | (tu tiempo) |
| 2000 | (tu tiempo) |
| 4000 | (tu tiempo) |
| 8000 | (tu tiempo) |
| 16000 | (tu tiempo) |

### Analisis
Cada vez que n se duplica el tiempo se multiplica aproximadamente por 4 (poner tus numeros de ejemplo) eso es lo que se espera de O(n al cuadrado) porque 2 al cuadrado es 4

### Estimaciones
- 100000 ventas: (tiempo de 16000) por 39 igual a (tu resultado)
- 1000000 ventas: (tiempo de 16000) por 3906 igual a (tu resultado convertido a minutos u horas)

### Costo oculto de includes
includes recorre el arreglo recurrentes hasta encontrar el cliente y ese arreglo puede crecer hasta cerca de n dividido 2 clientes
Esto suma trabajo extra dentro del ciclo anidado pero incluso en el peor caso el total sigue siendo del orden de n al cuadrado asi que no cambia la clasificacion O(n al cuadrado) pero si hace la funcion mas lenta

### Conclusion para la gerente
El reporte compara cada venta con todas las demas ventas para encontrar clientes que se repiten
Si se tienen el doble de ventas el trabajo se multiplica por cuatro y si se tienen mil veces mas el trabajo se multiplica por un millon
Por eso con pocas ventas funciona rapido y con el historial anual tarda minutos
Se puede arreglar para que revise cada venta una sola vez


## Reto 7: Tiempo memoria y cadenas de metodos

### Comparacion de las dos versiones

| Version | Recorridos completos | Arreglos nuevos | Tiempo | Espacio |
|
| totalCiudadCadena | 4 (map filter map reduce) | 3 (map filter map) | O(n) | O(n) |
| totalCiudadUnaPasada | 1 | 0 | O(n) | O(1) |

Con 10000 ventas ambas dieron el mismo valor

### Por que ambas son O(n) en tiempo
La cadena hace 4n operaciones y la otra hace n
En Big O se eliminan las constantes porque al crecer n lo que importa es la forma del crecimiento y no el numero que multiplica
Por eso O(4n) se simplifica a O(n)
Si n se multiplica por 10 el trabajo de las dos se multiplica por 10

### Complejidad espacial del motor

| Funcion | Espacio | Por que |

| valorVenta | O(1) | solo devuelve un numero |
| totalVendido | O(1) | una variable acumuladora |
| unidadesVendidas | O(1) | una variable acumuladora |
| ventaMayor | O(1) | guarda una sola referencia |
| ticketPromedio | O(1) | dos variables |
| ventasPorCiudad | O(1) | una variable acumuladora |
| totalVendidoM | O(n) | map crea un arreglo de n valores |
| unidadesVendidasM | O(n) | map crea un arreglo de n valores |
| ventasPorCiudadM | O(n) | filter y map crean arreglos |
| totalPorCiudad | O(k) | un objeto con una clave por ciudad distinta |
| unidadesPorProducto | O(k) | un objeto con una clave por producto distinto |
| topProductosPorValor | O(k) | objeto y copia de la lista con un elemento por producto distinto |
| ventasDelDia | O(n) | filter crea un arreglo que en el peor caso tiene todas las ventas |
| clientesRecurrentes | O(n) | el arreglo recurrentes puede crecer con los clientes distintos |
| totalCiudadCadena | O(n) | crea 3 arreglos |
| totalCiudadUnaPasada | O(1) | no crea arreglos |
| totalVendidoC ventaMayorC primeraVenta | O(1) | solo variables |
| totalPorCiudadC | O(k) | un objeto con una clave por ciudad distinta |

k es la cantidad de grupos distintos (ciudades o productos)
En totalPorCiudad k es 4 ciudades aunque n crezca asi que en la practica casi no crece
En topProductosPorValor k son 5 productos
En el peor caso si cada venta tuviera un grupo distinto k seria n

### Decision
Dejo totalCiudadUnaPasada en el motor
- Recursos: no crea arreglos y gasta memoria constante O(1) mientras la cadena crea 3 arreglos de hasta n elementos y el servidor tiene memoria limitada
- Legibilidad: la cadena se lee un poco mejor pero el ciclo tambien es corto y facil de entender
- Como el tiempo es O(n) en las dos gana la que usa menos memoria


## Reto 8: Informe de rendimiento v0.2

### Revision del companero
- Companero: cristian 
-  Observacion: clientesRecurrentes estaba medida con 16000 y las demas con 10000 y no se podian comparar
- Mi respuesta: la medi tambien con 10000 y ahora toda la columna usa el mismo tamano



## Reto 9: Clientes recurrentes en tiempo lineal

### Metodo de resolucion

1 Entender
- Entrada: arreglo de ventas
- Salida: lista de clientes que compraron mas de una vez sin repetidos
- Restriccion: con 100000 ventas debe responder en menos de un segundo

2 Ejemplos y casos borde
- Dia 1 devuelve C01 C02 y C03
- Arreglo vacio devuelve lista vacia
- Un cliente con una sola compra no aparece
- Un cliente con 3 compras aparece una sola vez

3 Fuerza bruta
- Compara cada venta con todas las siguientes con dos ciclos anidados
- Complejidad O(n al cuadrado) en tiempo

4 Idea de optimizacion
- El trabajo repetido es volver a buscar al cliente en todas las ventas
- Guardar lo que ya vi para consultarlo en tiempo constante con Set y Map

5 Implementacion
- clientesRecurrentesSet usa un Set de vistos y otro de recurrentes
- comprasPorCliente usa un Map que cuenta las compras y clientesRecurrentesMap toma los que tienen mas de 1

6 Pruebas
- Las tres versiones dieron los mismos clientes ordenados con el Dia 1 y con 5000 ventas

### Tabla de tiempos en ms
┌─────────┬────────┬─────────────┬─────────┬────────┐
│ (index) │ n      │ original    │ set     │ map    │
├─────────┼────────┼─────────────┼─────────┼────────┤
│ 0       │ 1000   │ '3.32'      │ '0.15'  │ '0.08' │
│ 1       │ 10000  │ '443.10'    │ '1.07'  │ '1.15' │
│ 2       │ 100000 │ 'no medida' │ '16.50' │ '5.22' │
└─────────┴────────┴─────────────┴─────────┴────────┘

La original crece cerca de 100 veces al pasar de 1000 a 10000 (cuadratico) y Set y Map crecen cerca de 10 veces (lineal)
Con 100000 ventas Set y Map tardan menos de un segundo

### Intercambio entre tiempo y memoria
- Se gana tiempo: de O(n al cuadrado) a O(n)
- Se paga memoria: los Set y el Map guardan un elemento por cada cliente distinto asi que usan O(n) de espacio en el peor caso
- La original solo guardaba los recurrentes pero igual era O(n) en el peor caso
- Vale la pena porque con 100000 ventas pasa de minutos a milisegundos y la memoria extra es pequena


## Reto 10: Combos de regalo y frecuencias

### comboRegalo
- Fuerza bruta: dos ciclos anidados que prueban todos los pares y es O(n al cuadrado) en tiempo y O(1) en espacio
- Optimizada: un Map guarda los precios ya vistos y para cada producto pregunta si ya aparecio su complemento (valor menos precio) y es O(n) en tiempo y O(n) en espacio
- Pruebas: 87000 da Huila 500 g y Sierra 500 g / 61000 da Nariño 250 g y Taza de ceramica / 10000 da null
- Casos borde: sin solucion devuelve null y catalogo vacio devuelve null

### Traza de la version optimizada con 87000

| producto | precio | complemento | esta en el Map | accion |
|
| Origen Nariño 250 g | 26000 | 61000 | no | guardo 26000 |
| Origen Huila 500 g | 42000 | 45000 | no | guardo 42000 |
| Origen Sierra 500 g | 45000 | 42000 | si | devuelvo Huila 500 g y Sierra 500 g |

### productoEstrellaPorCiudad
- Cuenta cuantas veces aparece cada producto en las ventas de cada ciudad (cada venta cuenta una vez sin importar la cantidad)
- Regla de desempate: gana el producto que aparecio primero en las ventas (en Cali hay empate de tres con 1 cada uno y gana Prensa francesa)
- Arreglo vacio devuelve un objeto vacio
- El nombre de la ciudad se limpia con trim y toLowerCase para que medellin cuente como Medellin

### primerClienteUnico
- Primer recorrido cuenta las compras de cada cliente y segundo recorrido busca el primero con una sola compra
- Con los datos del Dia 1 devuelve C04
- Si todos los clientes se repiten o el arreglo esta vacio devuelve null

### Complejidad

| Funcion | Tiempo | Espacio | Justificacion |
|
| comboRegalo | O(n) | O(n) | un solo recorrido del catalogo y has y set del Map son de tiempo constante y el Map guarda hasta n precios |
| productoEstrellaPorCiudad | O(n) | O(n) | un recorrido de las ventas para contar y despues un recorrido de los conteos que son como mucho n |
| primerClienteUnico | O(n) | O(n) | dos recorridos seguidos que dan 2n y se simplifica a n y el Map guarda hasta n clientes |


## Reto 11: La mejor racha y el presupuesto exacto

### Mejor semana de septiembre
- Empieza el dia 24 y termina el dia 30 con un total de 3670 (miles de pesos)
- Fuerza bruta y ventana deslizante dieron el mismo resultado con septiembre y con 100000 dias al azar

### Las tres primeras posiciones de la ventana

| Ventana | Dias | Calculo | Total |
|
| 1 | 1 a 7 | 320 + 410 + 280 + 390 + 510 + 620 + 700 | 3230 |
| 2 | 2 a 8 | 3230 - 320 (sale) + 300 (entra) | 3210 |
| 3 | 3 a 9 | 3210 - 410 (sale) + 290 (entra) | 3090 |

### Comparacion de tiempos en ms con 100000 dias

| k | bruta | ventana |
|
| 7 | (tu tiempo) | (tu tiempo) |
| 1000 | (tu tiempo) | (tu tiempo) |

La bruta crece con k porque suma k dias en cada ventana y la ventana casi no cambia

### Traza de parMasCercano con presupuesto 100000
Precios ordenados: 18000 26000 35000 42000 45000 79000 95000 120000

| izq | der | suma | que hago |
|
| 18000 | 120000 | 138000 | se pasa asi que bajo der porque 120000 no sirve con nadie mas |
| 18000 | 95000 | 113000 | se pasa asi que bajo der |
| 18000 | 79000 | 97000 | cabe y es la mejor hasta ahora asi que la guardo y subo izq para buscar una suma mayor |
| 26000 | 79000 | 105000 | se pasa asi que bajo der |
| 26000 | 45000 | 71000 | cabe pero no mejora asi que subo izq |
| 35000 | 45000 | 80000 | cabe pero no mejora asi que subo izq |
| 42000 | 45000 | 87000 | cabe pero no mejora asi que subo izq |
| 45000 | 45000 | | los punteros se juntan y termina |

Resultado: Filtros de papel x100 y Origen Huila 1 kg con 97000

### Otras pruebas
- 140000 da Origen Sierra 500 g y Prensa francesa con 140000 exactos
- 40000 da null porque los dos productos mas baratos suman 44000
- k mayor que los dias da null

### Complejidad

| Funcion | Tiempo | Espacio | Justificacion |
|
| mejorSemanaBruta | O(n por k) | O(1) | un ciclo de ventanas y dentro otro que suma k dias |
| mejorSemana | O(n) | O(1) | un ciclo que suma k dias una vez y otro que recorre el resto sumando uno y restando otro por paso |
| parMasCercano | O(n log n) | O(n) | ordenar cuesta O(n log n) y los punteros recorren el arreglo una sola vez en O(n) y como n log n es mayor domina el ordenamiento y la copia del catalogo usa O(n) de espacio |


## Reto 12: Cierre de la semana

### Lo que construi en cada MiniReto
1 Primer tueste: repositorio datos.js con las 12 ventas diccionario de datos y casos borde
2 Los numeros del dia: indicadores con ciclos total unidades venta mayor ticket promedio y ventas por ciudad
3 Del ciclo al metodo: versiones con map filter y reduce agrupaciones por ciudad y producto y ranking top 3
4 Analitica v0.1: reporte por consola y depuracion de los dos errores
5 Cuanto cuesta cada reporte: generador de ventas y contador de operaciones
6 El reporte que se volvio lento: clientesRecurrentes medido con tiempos reales y diagnosticado como O(n al cuadrado)
7 Tiempo memoria y cadenas: comparacion de cadena de metodos contra una pasada y complejidad espacial
8 Analitica v0.2: RENDIMIENTO.md con clasificacion proyeccion riesgos y plan de optimizacion
9 Clientes recurrentes en tiempo lineal: versiones con Set y Map
10 Combos de regalo y frecuencias: comboRegalo productoEstrellaPorCiudad y primerClienteUnico
11 La mejor racha y el presupuesto exacto: mejorSemana y parMasCercano
12 Analitica v1.0: reporte final integrado comparacion v0.1 contra v1.0 y documentacion

### Estrategia de resolucion de cada optimizacion
- Reto 7: reducir recorridos y arreglos intermedios cambiando la cadena de cuatro metodos por un solo ciclo y asi el espacio pasa de O(n) a O(1)
- Reto 9: guardar lo ya visto en un Set y un Map para consultarlo en tiempo constante en vez de buscarlo otra vez y asi el tiempo pasa de O(n al cuadrado) a O(n)
- Reto 10: guardar en un Map los precios ya vistos para buscar el complemento (valor menos precio) y contar frecuencias con un Map
- Reto 11: ventana deslizante que suma el dia que entra y resta el que sale y dos punteros sobre un arreglo ordenado