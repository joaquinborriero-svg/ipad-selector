# Briefing para la sesión en la PC

## Quién soy
Fundador de Final Stone: accesorios funcionales (billeteras magnéticas/modulares/RFID, soportes, fundas que se transforman en escritorio portátil, productos personalizables con grabado láser). Concepto: "diseño que funciona". Estética minimalista tipo Apple, premium. Público: hombres que quieren llevar menos cosas y organizarse; mujeres que compran regalos personalizados con valor emocional.
Contenido: reels que vendan sin parecer publicidad, hooks fuertes, lenguaje simple, nada de relleno ni clichés. Vendemos productos físicos (Shopify).

## Qué quiero
Mejorar cómo editamos videos usando IA, basándome en el video de @millee.md ("Claude x Remotion"). El video muestra:
1. Carpeta "AI Video Editor" con subcarpetas: raw footage, references, cuts. Claude Code corre parado en esa carpeta.
2. Herramientas a instalar y probar una por una:
   - Remotion: github.com/remotion-dev/remotion
   - HyperFrames: github.com/heygen-com/hyperframes
   - FFmpeg: github.com/FFmpeg/FFmpeg
   - Whisper: github.com/ggml-org/whisper.cpp
   - yt-dlp: github.com/yt-dlp/yt-dlp
3. Encontrar el estilo: le paso 3 links de reels de Instagram, los baja a references/, estudia fuentes/colores/subtítulos, cortes/zooms/ritmo, motion graphics/música/sonido, y arma un brand-sheet.md propio (no copia). Yo lo apruebo y lo sigue en cada edición.
4. Filmar y editar: Claude corta (silencios, muletillas), pone subtítulos y motion graphics.

## Guía del autor (archivo de habilidades)
https://milleemd.com/guides/claude-x-remotion/
Descargala, leela y usala para mejorar este editor.

## Ya hecho
Rama `claude/video-editing-improvement-mpsw8y`, carpeta `video-editor/`: CLAUDE.md con flujo de edición y reglas de estilo, package.json (Remotion, HyperFrames), scripts check-tools.sh / setup-whisper.mjs / transcribe.mjs. Whisper quedó sin instalar (GitHub estaba bloqueado en la sesión remota).

## Qué tenés que hacer
1. Bajar la guía y mejorar `video-editor/CLAUDE.md` con lo que diga.
2. Instalar y probar FFmpeg, yt-dlp, Whisper (`npm run setup:whisper`), Remotion, HyperFrames. Correr `scripts/check-tools.sh`.
3. Pedirme 3 reels de referencia; bajarlos (si Instagram pide login: `yt-dlp --cookies-from-browser chrome`) y armar `brand-sheet.md` para que lo apruebe.
4. Mostrarme el hook y el cierre antes de cada render final.

## Cómo trabajar conmigo
Pensá como socio, no como asistente. Ideas accionables, sin teoría ni relleno. Priorizá conversión. Si algo está mal planteado, decímelo y mejoralo. Si ves oportunidades en cómo uso la IA, proponelas sin que te lo pida.
