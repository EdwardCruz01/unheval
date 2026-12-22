# unheval

Intranet UNHEVAL · Prototipo local

Abre `index.html` en el navegador. No necesita instalación ni base de datos. Para probar mediante un servidor local, ejecuta en esta carpeta `python -m http.server 8080 --bind 127.0.0.1` y visita http://localhost:8080.

Usuario de prueba: `2025150006`  
Contraseña de prueba: `Armando01.`

Incluye inicio, datos personales, historial de notas, detalle de notas, avance curricular, horario del día, inscripciones, verano, subsanación, pagos y pantalla inicial de deudas. Las demás entradas del menú están preparadas para incorporar próximas capturas. El estilo claro es una adaptación; la referencia principal es el oscuro.

Los datos personales editados y la foto se guardan únicamente en el navegador. La sesión se conserva en la pestaña. Los pagos agregados son temporales. No se realizan conexiones con la universidad ni servicios externos. Las credenciales están en JavaScript porque es una demostración sin servidor de autenticación.

El fondo izquierdo del login y el escudo se muestran a partir de las capturas proporcionadas en `assets`; no necesitan internet. HTML, CSS e interacciones son editables.

Las notas parciales de los cinco cursos de 2026-II y sus pesos se transcribieron de las capturas, al igual que las fechas visibles de asistencia y los porcentajes de inasistencia. Los intervalos no capturados no se inventan, y los porcentajes se conservan del original, no se recalculan sobre el listado incompleto. Se mantienen las fechas repetidas de Diseño de Base de Datos tal como se ven en la captura. La pantalla de horario reutiliza exclusivamente el lunes mostrado en Inicio.

Los promedios finales y los periodos 2025-I, 2025-II, 2026-I y 2026-II proceden del PDF `historial de notas 2026.pdf` suministrado. También se completaron los cursos 1103 y 1104 del plan 2026. Los códigos de cursos antiguos se mantienen dentro de su periodo; no se mezclan con los códigos actuales del plan 2026. El avance se calcula sobre las asignaturas aprobadas del plan actual para evitar duplicar convalidaciones e intentos anteriores.

Los finales 2026-II son 14, 11, 12, 14 y 18. Las notas parciales de las capturas no siempre producen esos finales; se muestran como datos independientes, sin modificarlas. Los promedios de periodo 14.76, 12.39, 14.35 y 14.06 son los que figuran en el PDF. El promedio acumulado del Inicio se calcula ponderando por créditos las últimas notas registradas en el plan actual.

El botón «Descargar» entrega `assets/reports/historial-2025150006.pdf`, copia binariamente idéntica al documento proporcionado, con ambas páginas y sus marcas de agua intactas. La selección de periodo filtra la tabla en pantalla; la descarga contiene el historial completo, como el original. El PDF fuente no fue editado ni regenerado.

`compact.css` reduce el tamaño de letras, menú, botones, espacios, filas y ventanas sin modificar el zoom del navegador. En móvil se conserva el menú desplegable y las tablas tienen desplazamiento horizontal.

Archivos: `index.html` (entrada), `styles.css` y `compact.css` (estilos), `data.js` (datos de prueba), `app.js` (vistas e interacciones).
