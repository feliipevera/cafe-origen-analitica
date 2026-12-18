# Cafe Origen: Motor de analitica v1.0

## Descripcion
Motor en JavaScript que analiza el historial de ventas de Cafe Origen y muestra un reporte completo por consola

## interesados: puedes ejecutarlo 
1 Instalar Node.js
2 Clonar el repositorio y entrar a la carpeta

git clone https://github.com/feliipevera/cafe-origen-analitica.git
cd cafe-origen-analitica

3 Ejecutar el reporte con los datos reales

node src/reporte.js

4 O ejecutarlo con una cantidad de ventas generadas al azar

node src/reporte.js 100000

## Preguntas que responde
- Cuanto se vendio en total y cuantas unidades salieron
- Cual fue la venta mayor y el ticket promedio
- Cuanto se vendio en cada ciudad
- Cuantas unidades salieron de cada producto
- Cuales son los 3 productos que mas dinero generaron
- Como fueron las ventas de un dia
- Que clientes compraron mas de una vez
- Cual es el producto estrella de cada ciudad
- Que dos productos suman el valor de una tarjeta de regalo
- A que cliente enviarle un cupon porque compro una sola vez
- Cual fue la mejor semana de ventas

## Estructura del proyecto
- src/datos.js: las 12 ventas reales
- src/catalogo.js: productos y precios
- src/analitica.js: todas las funciones de analisis
- src/generador.js: genera ventas al azar del tamano que se pida
- src/reporte.js: el reporte final
- src/explorar.js: muestra los datos
- src/verificar.js: pruebas de las funciones
- src/medir.js y src/medir10k.js: mediciones de rendimiento
- src/optimizar.js: compara las versiones de clientes recurrentes
- RENDIMIENTO.md: complejidades proyeccion y comparacion v0.1 contra v1.0
- bitacora.md: registro del trabajo de cada reto
