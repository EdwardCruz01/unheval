# unheval

Intranet Estudiante | UNHEVAL

Web en HTML, CSS y JavaScript. Abre `index.html` o ejecuta `python -m http.server 8080 --bind 127.0.0.1` y visita http://localhost:8080.

Usuario: `2025150006`
Contraseña: `Armando01.`

Incluye inicio, datos personales, historial de notas, detalle de evaluaciones, avance curricular, horario, inscripciones, verano, subsanación, pagos y deudas.

El inicio adapta el saludo y el estado de las clases a la hora de Huánuco (America/Lima). Las clases terminadas se muestran en gris; después del horario aparece «No quedan más clases hoy». El indicador circular usa el porcentaje de avance calculado.

Las notas de «Ver notas» son de solo lectura. Las evaluaciones y sus pesos se configuran en `DEFAULT_NOTE_DETAILS`, dentro de `data.js`. El cálculo ponderado se ejecuta al cargar la página y actualiza el historial, el avance curricular, el promedio del semestre y el acumulado. No se leen ni guardan notas en el almacenamiento del navegador.

Las parciales de Base de Datos son 14, 18, 20 y 18, con pesos 1, 1, 2 y 3: el promedio es 18.00. Los finales de 2026-II son 14, 11, 12, 14 y 18.

Las inasistencias de Estadística Descriptiva y Sistemas Operativos están configuradas en 23%. Se conservan los demás porcentajes y las fechas de las listas.

Los datos personales editados y la foto se guardan en el navegador. Las fotos admiten PNG, JPEG y WebP, hasta 2 MB. La sesión se conserva en la pestaña y los pagos agregados son temporales.

El botón «Descargar» entrega el historial completo de dos páginas suministrado, con sus marcas de agua intactas. El PDF fuente no se modifica al cambiar la configuración de la página.

El logo de `assets/unheval-logo.png` se utiliza como favicon y escudo de las cabeceras. La escala de la interfaz se configura en `compact.css`.

La adaptación móvil está en `mobile.css`: resumen de inicio en dos columnas, encabezado compacto, navegación lateral con cierre al tocar fuera o pulsar Escape, historial en fichas por curso y tablas amplias con desplazamiento interno. El contenido utiliza el desplazamiento natural de la página y contempla las áreas seguras del teléfono.

`security.js` valida los datos del perfil, restringe los formatos de fotos, escapa el contenido de texto y protege las celdas CSV frente a fórmulas. La página incluye una política CSP y una política de referencia.

Pruebas: `node --test tests/*.test.cjs`.
