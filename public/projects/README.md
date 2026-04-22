# Featured project screenshots

Everything uses a single naming convention: `01`, `02`, `03`, … inside each project folder. The first image is always the hero; the rest are thumbnails shown below it.

## Folders

### `quipu/` — web
`01.png` (hero · Ventas), `02.png`, `03.png`, `04.png`.

### `pm-mates/` — web
`01.png` (hero · Dashboard), `02.png` … `05.png`.

### `cambiaya/` — mobile
`01.svg`, `02.svg`, `03.svg` — placeholders for now. Replace with PNG phone screenshots (rename to `01.png`, etc.) and update the extensions in `src/data/projects.ts`.

## Adding or replacing a screenshot

1. Drop the file into the project folder using the next number: `06.png`, `07.png`, etc.
2. In `src/data/projects.ts`, add or update the `thumbnails` array inside that project's `showcase` block.
3. The page hot-reloads.

## Display format (applied automatically)

- **Web hero and thumbnails** render inside a `16:10` container with `object-contain` and a `bg-neutral-900` backdrop — no cropping, no layout shifts, consistent frame regardless of source resolution.
- **Mobile screens** render inside a phone frame at ~`9:19` aspect; the center screen is emphasized.

Source images can be any resolution — for best quality, export at `1600×1000` (web) or `390×844` (mobile), and keep file size under ~300 KB using PNG or WebP.
