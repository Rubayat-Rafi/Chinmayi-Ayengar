# Gallery images

Drop photos in this folder and they show up on the site automatically — no code
changes needed. While the folder is empty, the site renders styled placeholder
tiles instead.

## Naming

```
[order]-[category]-[caption words].jpg
```

| Filename                          | Category  | Caption          |
| --------------------------------- | --------- | ---------------- |
| `01-fashion-rooftop-mumbai.jpg`   | Fashion   | Rooftop mumbai   |
| `02-beauty-lip-combo.webp`        | Beauty    | Lip combo        |
| `03-travel-sea-to-sky.jpg`        | Travel    | Sea to sky       |
| `party-night.jpg`                 | Lifestyle | Party night      |

- The leading number is optional and only controls order.
- Valid categories: `fashion`, `beauty`, `swimwear`, `lifestyle`, `travel`,
  `fitness` (anything else falls back to Lifestyle). Edit the list in
  [`src/data/site.js`](../../data/site.js) to change them.
- Supported formats: `.jpg` `.jpeg` `.png` `.webp` `.avif`

## Sizing

Export at roughly **1200×1500px** (4:5) and compress before adding — Vite
fingerprints these files but doesn't resize them. WebP at ~80% quality keeps
each frame well under 200 KB.

## Hero portrait

Save the main hero photo as `src/assets/portrait.jpg` (or `.webp`/`.png`).
It's picked up automatically; without it the hero shows a gradient placeholder.
