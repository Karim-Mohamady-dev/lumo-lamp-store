# LUMO — The Lamp Store That Turns Day Into Night

An **original rebuild** from the SmartDuke Technologies Facebook reel
"Claude can't do this." (reel 11 in the SmartDuke catalog, 54k views):
a lamp store ("Lumo") where the room goes day → night.
Source: https://www.facebook.com/reel/1152954770824195 — the reel WAS
watched in the Facebook reel viewer (a bright living room, a light
switch, the line "Morning light asks for nothing"). No source code,
assets, or branding from SmartDuke were copied — all code, copy, and
visuals here are original.

## What it is

Warm, editorial demo lamp store (cream + amber + stone, Fraunces
display type + Manrope): a living-room scene drawn entirely in SVG/CSS
— sofa, rug, window, side table, coffee table, and six lamps — above a
product grid of the same six lamps ($89–$349, demo prices).

## Key interactions (all working)

- **Day → night switch** — the big light-switch toggle flips the whole
  room: day = bright morning sky, sun and clouds in the window, soft
  daylight; night = dark window with moon and twinkling stars, the room
  dims, and lamps glow warm amber with visible halos. Flipping to night
  with no lamps on switches the floor, pendant, and table lamps on so
  the effect is visible immediately. All changes transition smoothly.
- **Tap a lamp in the room** — all six lamps in the SVG room (floor,
  table, pendant, desk, arc, wall sconce) are clickable and toggle
  on/off; each glow appears/disappears and the room's ambient darkness
  lightens as more lamps come on (night overlay opacity =
  0.58 − 0.09 × lamps on). A chip row under the room mirrors every
  lamp's on/off state and toggles them too.
- **Product grid** — 6 lamps (Halo Floor $249, Ember Table $129, Orbit
  Pendant $189, Focus Desk $89, Arc Over $349, Glow Wall Sconce $99),
  with category chips (All / Floor / Table / Pendant / Desk / Arc /
  Wall) and a live search box in the header.
- **Detail view** — click any lamp: finish selector (brass, matte
  black, walnut, cream, copper, sage) recolors the SVG lamp live,
  quantity stepper, and a room on/off toggle for that lamp.
- **Cart drawer** — quantities, remove, subtotal, shipping (free over
  $200, otherwise $12), validated demo checkout (name / email /
  address / city) with a demo order number and confirmation. No payment
  is taken. Cart persists in `localStorage`.
- **Bilingual EN/AR** — full RTL for Arabic, language preference saved
  to `localStorage` under `lumo-lang`, 98 locale keys with exact EN/AR
  parity (verified by script).
- **Header** — language switcher EN/عربي, cart badge with pop animation
  on every add, working search.
- All visuals are CSS/SVG only — no external photos.

## Run

```sh
npm run build   # tsc + vite build
npm run dev     # local preview
```

`node_modules` is symlinked from the sibling `hangar-shopify-rail`
project (no `npm install` needed); the build was verified locally.

## Caveat

The reel was watched in the reel viewer, so the room layout, lamp
names, and prices are interpretations of what the video shows, not a
pixel copy of the paid Lumo template. The free-shipping progress line
in the cart ("$X to go" / "متبقية") is rendered with a small inline
language conditional rather than a locale key.
