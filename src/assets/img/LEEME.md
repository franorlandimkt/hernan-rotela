# Fotos, renders y planos de la web

Subí cada archivo a esta carpeta **con el nombre exacto** de la tabla (`.jpg`, `.png` o `.webp`) y aparece solo en
la web: no hay que tocar código ni copy. Mientras un archivo no está, esa parte se ve sin la foto (nunca rota).

Solo material propio de Hernán: fotos de él, renders, planos y obras donde él es el profesional. Nada de stock ni de
trabajos de terceros. Si hay duda, no se sube.

| Archivo | Dónde aparece | Cómo tiene que ser |
|---|---|---|
| `hernan.jpg` | "Quién soy" (celda de la foto) | Vertical (4:5), él con los planos de fondo, luz natural. Mínimo 800 px de ancho. |
| `hernan-llamada.jpg` | (Fuera de la home desde v2.0) | Horizontal (16:10). |
| `hernan-avatar.jpg` | La videollamada (debajo del hero): la foto de perfil de sus redes | Cuadrada, la cara (la misma de TikTok / Instagram). Mínimo 300 px. **Cargada** (2026-11-30, recortada de la foto que pasó Franco). La agenda del formulario usa una copia chica en `public/img/hernan-avatar.jpg`: si cambia la foto, cambiar las dos. |
| `giselle.jpg` | Testimonio (foto de la persona) | Cuadrada. Con su autorización. |
| `testimonio-giselle.jpg` | Testimonio (captura del chat o del audio de WhatsApp) | Captura tal cual, con el número tapado. |
| `proyecto-escobar-1.jpg`, `-2.jpg`, … | Carrusel del proyecto de Escobar | Renders o planos de ESE proyecto, horizontales 4:3 (mínimo 1200 px de ancho). Los que haya: mientras falten, el carrusel muestra 5 lugares vacíos con la grilla de plano. |
| `proyecto-santa-clara-1.jpg`, … | Carrusel de Santa Clara (Casa Jeremy) | Ídem. **Cargadas** (Drive de Hernán; actualizadas el 2026-12-01 con los renders "Showroom" que subió Hernán y sin los dos que borró): 11 renders (3, 5, 6, 7 y 8 son los interiores nuevos) + planta baja (12) + vista de frente (13) sin el rótulo + plano municipal (14) con el rótulo tapado (titular, DNI, domicilios, calle, catastro). |
| `proyecto-san-sebastian-1.jpg`, … | Ficha de San Sebastián | Ídem. |
| `proyecto-sourdeaux-1.jpg`, … | Carrusel de Ingeniero Sourdeaux (Casa Sergio, multifamiliar) | Ídem. **Cargadas** (Drive de Hernán, 2026-11-30): 8 renders + el plano municipal (9) con el rótulo, la calle y la partida tapados. |
| `croquis-santa-clara-pb.jpg` / `-pa.jpg` + `planta-santa-clara-pb.jpg` / `-pa.jpg` | "De tu croquis a la planta profesional" (comparador deslizable, debajo de Proyectos) | Cuadradas, 1200 × 1200, el croquis y la planta del mismo piso con el mismo encuadre. **Cargadas** (2026-12-01): el croquis es la foto que mandó Hernán, limpiada como un escaneo (recta, papel blanco; no se redibujó); las plantas salen de los PDF del anteproyecto sin el rótulo. Para otro proyecto, mismo formato y se cambia el nombre en `03b-Sketch.astro`. |
| `aprobado-1.jpg`, `aprobado-2.jpg`, … | (Fuera de la home desde v2.0) | Carátula del plano aprobado, con datos personales del cliente tapados. |

Para otro testimonio: se agrega en `src/content/landing.ts → testimonial.items` con una `key` (ej. `sergio`) y las
fotos van como `sergio.jpg` y `testimonio-sergio.jpg`.

Para otro proyecto: se agrega en `landing.ts → projects.items` con una `key` y las imágenes van como
`proyecto-<key>-1.jpg`, `proyecto-<key>-2.jpg`…

El audio de WhatsApp de Giselle va en `public/audio/giselle.mp3` (nombre en `landing.ts → testimonial.items[].audio`): con el archivo ahí aparece el botón para escucharlo.
El video del hero va en `public/video/` (ver `public/video/LEEME.txt`).

En `npm run dev` los lugares donde falta una foto se ven marcados con el nombre del archivo a subir.

## Planos (PDF) → imagen
Los planos se publican como imagen recortada, **nunca con datos personales**: el rótulo con el nombre del cliente,
CUIT, domicilios, calle y número del lote, partida y nomenclatura se recortan o se tapan con un bloque gris.
Ejemplo (ImageMagick + poppler):

```bash
pdftoppm -r 100 -png plano.pdf plano
convert plano-1.png -fill '#232221' -draw "rectangle X1,Y1 X2,Y2" -resize 2000x -strip -quality 88 proyecto-<key>-N.jpg
```

## Lo que está en el Drive y todavía no está en la web
- `Hernán/Testimonios/`: videos de Jeremy, Lucas, Sergio y Giselle (.mov / .mp4, 39 a 205 MB). Para la web van
  comprimidos (ver `public/video/LEEME.txt`).
- `Casa Jeremy/Anteproyecto`: planta alta, cortes, vistas laterales y techos (PDF). Se pueden sumar con el mismo
  recorte.
- `Casa Sergio`: planta, estructura, desagües y memoria descriptiva (PDF).
