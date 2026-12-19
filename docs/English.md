# Nika Vector

[Русский](../README.md) · **English** · [简体中文](Chinese.md) · [Support the project](../SUPPORT.md)

**[Download 0.6.1](https://github.com/aborovetsgpt-crypto/nika-vector/releases/download/v0.6.1/Nika_Vector.html) · [Release notes](https://github.com/aborovetsgpt-crypto/nika-vector/releases/tag/v0.6.1)** · [Original builds](../versions/) · [SHA-256](../SHA256SUMS)

**Nika Vector** traces PNG, JPEG and WebP images into editable SVG paths. Refine logos, ornaments and line art in Adobe Illustrator, CorelDRAW, Inkscape, Affinity Designer, Figma or other editors that import SVG. A single HTML file runs offline in your browser. Your images stay on your computer. The interface is in Russian, with built-in help in three languages.

![Generated stripe test](../examples/waves.svg)

## First SVG

1. Download **Nika_Vector.html** using the link above and open the file in a modern browser.
2. Drop an image into the window. Set **Ширина** (width in mm). Height follows the original proportions. Click **Векторизовать** (Trace).
3. Use the comparison slider to inspect counters and shared edges. **Контуры** shows outlines and **Узлы** shows nodes. Click a swatch to recolour a fill.
4. Run Trace again after changing settings. Click **Скачать SVG** (Download SVG) and edit the curves in your vector editor.

## Choose a preset

Dense monochrome stripes are detected automatically. Other images start in **Знак**, a six-colour logo preset. A manual choice stays active until you turn detection back on. Try **Иллюстрация** for flat artwork, **Орнамент** for silhouettes, **Градиенты** for colour transitions and **Полосы и штрихи** for stripes. If letters merge, try a minimum area of 0–3 px² and tolerance of 0.35 px. Check the resulting node count.

## Milestones

[0.4](../versions/Nika_Vector_0.4.html) introduced colour regions and shared edges. [0.5](../versions/Nika_Vector_0.5.html) added curve fitting improvements, repeated shapes and gradients. [0.5.1](../versions/Nika_Vector_0.5.1.html) added local thresholding for stripes. [0.6](../versions/Nika_Vector_0.6.html) introduced separate vector shading, complexity metrics and an optional CorelDRAW macro. [0.6.1](../versions/Nika_Vector_0.6.1.html) added automatic stripe detection. The main download includes a trilingual guide alongside the original 0.6.1 engine.

## Check before production

Fine lines may merge. Images are reduced to at most 6 megapixels and 5,000 pixels per side. SVG colours are RGB. For cutting, turn off **Слой светотени**, set **Нахлёст** to zero and check the background, intersections, closure and dimensions. Four 0.4 exports were tested in CorelDRAW 2026. Transparency import in this build remains unverified.

The BAS button downloads an optional VBA module. Review it before importing. Run **CheckNikaSVG06** on a test SVG or a folder of test files. It uses temporary documents and writes a report next to the inputs.

The example above has 22 closed subpaths and 618 segments. Run `node examples/check.cjs` from the project root with Node.js 22+ to reproduce it. On one 578 × 960 stripe test, unshaded paths dropped from 2,892 segments in 0.5.1 to 2,276 in 0.6. Manual cleanup time is still unmeasured. No open-source licence has been selected for this snapshot.

<details>
<summary>GitHub topics</summary>

**Tracing** · [vectorization](https://github.com/topics/vectorization) · [vectorizer](https://github.com/topics/vectorizer) · [raster-to-vector](https://github.com/topics/raster-to-vector) · [image-tracing](https://github.com/topics/image-tracing) · [png-to-svg](https://github.com/topics/png-to-svg) · [jpg-to-svg](https://github.com/topics/jpg-to-svg) · [webp-to-svg](https://github.com/topics/webp-to-svg)

**Graphics** · [svg](https://github.com/topics/svg) · [vector-graphics](https://github.com/topics/vector-graphics) · [bezier-curves](https://github.com/topics/bezier-curves) · [logo-design](https://github.com/topics/logo-design) · [graphic-design](https://github.com/topics/graphic-design)

**Editors** · [adobe-illustrator](https://github.com/topics/adobe-illustrator) · [coreldraw](https://github.com/topics/coreldraw) · [inkscape](https://github.com/topics/inkscape) · [affinity-designer](https://github.com/topics/affinity-designer) · [figma](https://github.com/topics/figma)

**Technology** · [javascript](https://github.com/topics/javascript) · [html5](https://github.com/topics/html5) · [offline](https://github.com/topics/offline)

</details>
