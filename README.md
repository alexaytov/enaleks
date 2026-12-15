# ЕНАлекс

Website of ЕНАлекс, a café and pastry shop in Благоевград: https://enaleks.bg

A one-page Jekyll site, published by GitHub Pages from `master`.

## Run locally

```sh
jekyll serve
```

## Editing content

- **Pastries:** `_pastries/*.markdown`. Each file holds a pastry's `title`, a short `tagline`, the full `description`, its `ingredients` and `order` (its position on the page).
- **Cakes:** `_cakes/*.markdown`. Each file holds a cake's `img`, `alt` and `caption`.
- **Contact details, address and opening hours:** `_config.yml`.

The `img` field holds the file name without its extension. Every photo exists in two widths:

- pastries: `img/portfolio/<name>-640.webp` and `<name>-1280.webp`
- cakes: `img/cakes/<name>-720.webp` and `<name>-1440.webp`

To add a photo:

```sh
cwebp -q 78 -resize 640 0 photo.jpg -o img/portfolio/name-640.webp
cwebp -q 78 -resize 1280 0 photo.jpg -o img/portfolio/name-1280.webp
```

Ingredients listed in `_includes/pastries.html` (`flagged`) are highlighted on the page so visitors who avoid nuts or gelatin can spot them.

## Rights

© ЕНАлекс. All rights reserved. The photos, texts and logo belong to ЕНАлекс and may not be reused without permission.
