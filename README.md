# IO / Laboratorio
Aplicación educativa de investigación de operaciones.
Integrantes: Emilio Ortiz Romo y Oscar Santiago Diaz Lopez.

## Ejecutar
Descomprime el ZIP y abre index.html en Chrome, Edge o Firefox. No necesita instalar paquetes, servidor ni conexión a internet. También puedes abrir la carpeta en VS Code y usar Live Server.

## Archivos
- index.html: estructura, encabezado y carga de scripts.
- style.css: estilo editorial minimalista, bordes cuadrados y diseño adaptable.
- app.js: navegación, formularios, validación, tablas y gráficos SVG.
- solver.js: funciones matemáticas sin dependencias. EPS controla errores de redondeo.
- tests.js: pruebas de algoritmos; ejecutar `node tests.js` si tienes Node.js.

## Algoritmos para explicar
- linearSolve: eliminación de Gauss-Jordan para encontrar intersecciones.
- vertices: combina restricciones y ejes, resuelve sistemas y verifica factibilidad.
- simplex: normaliza términos independientes, agrega holguras/excesos/artificiales; fase I encuentra factibilidad y fase II optimiza. La regla de Bland reduce riesgo de ciclos. Guarda tablas para la interfaz.
- minCostFlow: construye una red residual, busca caminos baratos mediante Bellman-Ford y aumenta flujo. Los arcos inversos permiten deshacer decisiones previas.
- networkRanges: fija el costo óptimo y usa simplex para hallar extremos del flujo de cada arco.

## Alcance y decisiones
MPL es un asistente de formulación manual; no interpreta automáticamente enunciados. El método gráfico usa dos variables y simplex auxiliar para detectar objetivo no acotado. Simplex admite 2–6 variables no negativas, 1–10 restricciones, maximización y minimización. Los problemas de red usan flujo de costo mínimo, no las tablas específicas de esquina noroeste, Vogel, MODI o método húngaro. Asignación cuadrada, minimización y costos no negativos. Transbordo requiere balances iguales y capacidades finitas. Transporte agrega un nodo ficticio si hay desequilibrio. Se muestran vértices factibles y el conjunto óptimo mediante restricciones y rangos; no se enumeran infinitos puntos ni todas las asignaciones alternativas. Para redes de más de 25 arcos no se calculan rangos. La gráfica multidimensional compara objetivos de vértices, no representa toda la geometría. Los gráficos de red muestran un flujo óptimo. Los límites son didácticos y se usa aritmética de punto flotante.

## Ejemplos
- Gráfico/simplex: ejemplo inicial, máximo Z=10 en (2,2).
- Óptimos alternativos: maximizar x1+x2, sujeto a x1+x2≤4; segmento entre (0,4) y (4,0).
- Transporte: ejemplo inicial, costo óptimo 150.
- Asignación: ejemplo inicial, costo óptimo 9.
- Transbordo: ejemplo inicial, costo óptimo 50.

Las pruebas automatizadas comprueban los algoritmos, no sustituyen pruebas manuales de interfaz en navegador.

## Manual de usuario integrado (v1.1)

La séptima opción del menú abre una guía con índice, instrucciones de cada formulario, ejemplos y resultados esperados. También se puede abrir desde cualquier método mediante el botón Manual de usuario. El contenido y la función `openManual()` están en `manual.js`. Los botones Ir al método abren el formulario con sus datos iniciales; no copian automáticamente el ejemplo del manual ni conservan el ejercicio anterior.
