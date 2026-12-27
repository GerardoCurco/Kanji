# Nihongo Atlas — Alpha 0.1

Primera base ejecutable del proyecto de aprendizaje japonés.

## Ejecutar
- Descomprime el ZIP.
- Abre una terminal en esta carpeta.
- Ejecuta `python -m http.server 8000`.
- Abre `http://localhost:8000` en el navegador.

También puede publicarse como sitio estático HTTPS. El service worker requiere localhost o HTTPS.

## Funciones implementadas en esta alpha
- Interfaz responsive.
- Idioma de interfaz español / inglés.
- Tabla de kana: hiragana y katakana básicos, dakuten/handakuten y combinaciones yōon.
- Selección de kana para práctica.
- Lienzo táctil/ratón para dibujar y limpiar.
- Guardado local de marcas de práctica.
- Muestra de diez kanji N5 con lecturas y significados breves.
- Repaso de los 46 hiragana básicos con intervalos locales sencillos.
- Estadísticas locales y racha diaria.
- PWA básica con caché offline.

## Limitaciones conocidas — no confundir con funciones terminadas
- No hay cuentas ni sincronización en la nube.
- La evaluación automática de escritura NO está implementada.
- No se incluyen todavía las animaciones reales de trazos ni las direcciones vectoriales.
- La lista de kanji es una muestra de 10, no cobertura JLPT completa.
- No hay audio TTS ni grabaciones nativas.
- El algoritmo de repaso es una primera aproximación local, no FSRS ni un SRS validado.
- No se ha realizado auditoría lingüística por docentes nativos.
- No está preparada para publicación en tiendas.

## Próximas fases
1. Modelo de datos y trazos de kana/kanji con licencias y atribución.
2. Motor de animación SVG por trazo.
3. Evaluación de orden, dirección, geometría y tolerancia de escritura.
4. Base de datos y autenticación con sincronización.
5. Contenido revisado por especialistas y rutas JLPT.
6. Pruebas automatizadas, accesibilidad, seguridad y rendimiento.

## Datos y licencias
Antes de integrar datos externos de trazos, revisar y registrar licencia, atribución, versión y transformaciones. KanjiVG está publicado bajo CC BY-SA 3.0; las adaptaciones cubiertas deben respetar sus condiciones.
