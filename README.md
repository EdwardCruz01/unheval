# unheval

Intranet UNHEVAL · Prototipo local

Abre `index.html` en el navegador. No necesita instalación ni base de datos. Para probar mediante un servidor local, ejecuta en esta carpeta `python -m http.server 8080 --bind 127.0.0.1` y visita http://localhost:8080.

Usuario de prueba: `2025150006`  
Contraseña de prueba: `Armando01.`

Incluye inicio, datos personales, historial de notas, detalle de notas, avance curricular, horario del día, inscripciones, verano, subsanación, pagos y pantalla inicial de deudas. Las demás entradas del menú están preparadas para incorporar próximas capturas. El estilo claro es una adaptación; la referencia principal es el oscuro.

Los datos personales editados y la foto se guardan únicamente en el navegador. La sesión se conserva en la pestaña. Los pagos agregados son temporales. No se realizan conexiones con la universidad ni servicios externos. Las credenciales están en JavaScript porque es una demostración sin servidor de autenticación.

El fondo izquierdo del login se muestra a partir de la captura proporcionada en `assets`; no necesita internet. El logo suministrado en `assets/unheval-logo.png` se utiliza como favicon, icono para dispositivos Apple y escudo de las cabeceras. HTML, CSS e interacciones son editables.

Los pesos de las notas de 2026-II, las fechas visibles de asistencia y los porcentajes de inasistencia proceden de las capturas. Por petición del usuario, se ajustaron las parciales de la simulación para obtener los finales 14, 11, 12, 14 y 18 mediante el promedio ponderado real. Los intervalos de asistencia no capturados no se inventan, y los porcentajes se conservan del original, no se recalculan sobre el listado incompleto. Se mantienen las fechas repetidas de Diseño de Base de Datos tal como se ven en la captura. La pantalla de horario reutiliza exclusivamente el lunes mostrado en Inicio.

Los promedios finales y los periodos 2025-I, 2025-II, 2026-I y 2026-II proceden del PDF `historial de notas 2026.pdf` suministrado. También se completaron los cursos 1103 y 1104 del plan 2026. Los códigos de cursos antiguos se mantienen dentro de su periodo; no se mezclan con los códigos actuales del plan 2026. El avance se calcula sobre las asignaturas aprobadas del plan actual para evitar duplicar convalidaciones e intentos anteriores.

Las parciales iniciales son: Estadística 15/13/16/12 (pesos 1/1/1/1), Campos 8/11/8/14 (1/2/3/4), Redes 11/6/16/13 (1/1/1/3), Sistemas Operativos 14/12/14/15 (1/1/1/2) y Base de Datos 14/18/20/18 (1/1/2/3). PDU-I de Base de Datos se cambió expresamente de 11 a 14.

En «Ver notas» puedes editar cada evaluación de 0 a 20: se muestra al instante `suma(nota × peso) / suma(pesos)`, con dos decimales. «Guardar notas» actualiza el historial, el avance curricular, el promedio del semestre, el promedio acumulado y los créditos aprobados, y persiste las notas en este navegador. Cerrar la ventana sin guardar descarta el borrador. Se conserva la configuración inicial si los datos guardados son inválidos. Para restaurar las notas iniciales, elimina la clave `aac-evaluations-v1` del almacenamiento local del navegador.

Los promedios de periodos anteriores 14.76, 12.39 y 14.35 se conservan del PDF; 2026-II se calcula desde sus asignaturas y comienza en 14.06. El promedio acumulado del Inicio se calcula ponderando por créditos las últimas notas registradas en el plan actual.

El botón «Descargar» entrega `assets/reports/historial-2025150006.pdf`, copia binariamente idéntica al documento proporcionado, con ambas páginas y sus marcas de agua intactas. La selección de periodo filtra la tabla en pantalla; la descarga contiene el historial completo, como el original. El PDF fuente no fue editado ni regenerado.

`compact.css` reduce el tamaño de letras, menú, botones, espacios, filas y ventanas sin modificar el zoom del navegador. En móvil se conserva el menú desplegable y las tablas tienen desplazamiento horizontal.

Archivos: `index.html` (entrada), `styles.css` y `compact.css` (estilos), `data.js` (datos de prueba), `app.js` (vistas e interacciones).

Pruebas del cálculo, validación y persistencia: `node --test tests/academic.test.cjs`.
