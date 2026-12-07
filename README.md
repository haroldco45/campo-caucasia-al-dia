# Campo Caucasia al Día

App ciudadana (PWA) de **Vibras Positivas HM**: seguimiento al proyecto «Fortalecimiento de unidades productivas agroindustriales» para la población víctima del conflicto en Caucasia, Antioquia (Alcaldía de Caucasia, LINTEC y Empresa Generadora de Desarrollo Nacional). Socialización: 9 de diciembre de 2026, Teatro Municipal.

- **Hoy**: noticias del día, búsqueda en vivo al abrir y botón Actualizar.
- **El proyecto**: el afiche oficial, cuenta regresiva y promesas por verificar.
- **Lo que encontramos**: quiénes son EGDN y LINTEC y sus contratos, con fuente.
- **SECOP**: el robot revisa los datos abiertos de SECOP II (datos.gov.co) y marca primero lo que mencione Caucasia.
- **Encuesta** con conteo general (Netlify Functions + Netlify Blobs, `/api/encuesta`).
- **Preguntas** para la socialización, que se marcan y se comparten por WhatsApp.
- **Derecho de petición** a la Alcaldía, la Personería, la Unidad para las Víctimas, la Contraloría y la Procuraduría, en un solo envío.
- Español e inglés.
- **Robot** de GitHub Actions cada 30 minutos (noticias, SECOP, fotos y videos reales). Sus commits llevan `[skip netlify]` y la app lee sus datos directo de raw.githubusercontent.com, con respaldo a la copia local.

Datos a mano: `data/campo.json` (promesas, hallazgos, línea de tiempo, preguntas).

Publicación: https://campo-caucasia-al-dia.netlify.app/

Caucasia, Antioquia · WhatsApp 311 770 0431
