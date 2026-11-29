---
name: invitation-motion
description: Recreate a reference wedding-invitation video (Instagram reel, TikTok, a vendor's live card) as one of Dawat's web invitation designs. Use when the owner shares a reel or link and says "make ours like this", "recreate this card", or asks for a new design with an opening animation, curtains, gatefold, ribbon, wax seal, scratch-to-reveal, falling petals or scroll motion.
---

# Recreating a reference invitation as a Dawat design

The owner sells digital wedding invitations. When they share someone else's card, the job is to
match its **choreography, structure, palette and feel** in our own code and artwork. Never lift the
reference's images, video, music, logo or copy: they belong to another vendor and our cards are sold.

## 1. Read the reference frame by frame

Instagram and most reel pages play the video through a same-origin `blob:` source, so a canvas can
read its frames without downloading anything. In the built-in browser (desktop viewport):

1. Open the post, close the sign-up dialog, then run `scripts/frames.js` with `javascript_tool`.
   It pauses the video and defines `__sheet(times, cols, width, crop?)`.
2. `await __sheet([0,0.15,0.3,...], 5, 134)` draws a contact sheet and pins it over the page as an
   `<img>` (a pinned canvas does not show in screenshots; the image does). Take a screenshot.
3. Sweep coarse first (20 frames across the whole duration), then dense (every 0.15 s) through each
   transition, then two frames at 330 px wide to read type and layout. For a phone-in-hand recording
   pass a crop box in video pixels, e.g. `[300,400,1100,1900]`.

Write the result as a storyboard before coding: for every beat, time range, what moves, how
(rotate / slide / fade / clip / scrub), easing feel, and what the guest does (tap, scroll, rub).

## 2. Map each beat to a primitive

| Reference beat | Dawat primitive | Where |
| --- | --- | --- |
| Envelope flaps open, light breaks from the seal | `envelope` cover | `scene.tsx` `SceneCover` |
| Gatefold doors, ribbon unties, wax seal | `gatefold` cover | `scene-covers.tsx` |
| Doors slide apart, pleated curtain parts into swags | `curtain` cover | `scene-covers.tsx` |
| Valance / hills slide off to reveal a scene | part of `gatefold` | `scene-covers.tsx` |
| Arched doors swing in, camera walks through | `doors` cover | `scene-covers.tsx` |
| Painting drifts and zooms while scrolling | `--p` camera | `SceneBackdrop` |
| Petals, stars, embers in the air | `PetalRainLayer`, `data-air` | `invitation-motion-art.tsx` |
| Birds or doves crossing | `SkyFlightLayer` | `invitation-motion-art.tsx` |
| Heading writes in left to right | `inkIn` on `[data-reveal] h2` | `jamdani.module.css` |
| Section unrolls like a scroll | `[data-scrub]` + `--r` | `invitation-sections.tsx` |
| Rub to reveal the date | `ScratchDate` | `scratch-reveal.tsx` |

Each design picks its cover in `coverOf()` (`src/features/invitation/scene-art.ts`); that file also holds `openingMs()`.
Add a new primitive only when no row fits; keep it data-driven so other designs can reuse it.

**Match the reference's own layout, not only its colours.** When the owner asks for a reel to be
recreated, the design gets its own page in `web/src/components/bespoke/` with the reel's scene order
and placement (see `RoseStory`: sticky full-screen scenes advanced by scrolling; `SagePage`: one long
centred page). Route it in `guest-invitation.tsx` (`bespoke`), pass `overlay` to `SceneCover` so the
cover lies over that page, and keep the reply (`reply`) and the music credit (`credit`) on it.
Shared artwork lives in `bespoke/ornaments.tsx` (column, doves, fountain, vine frame, garden).

## 3. Rules every design follows

- **Opening is one tap.** The seal button keeps `aria-label={words[locale].open}`; "open without
  animation" stays available; `guest-invitation.tsx` waits `openingMs(id)` before `phase='open'`.
- **Reduced motion and the pause button** (`data-motion='quiet'`) must leave a complete, readable
  invitation with nothing hidden behind an animation.
- **Phone first.** Check at 360×740 and 375×812: no sideways scroll, text never over a busy part of
  the painting without a scrim, tap targets ≥ 44 px.
- **Transforms and opacity only** in loops; no layout properties in keyframes; at most ~20 drifting
  pieces; pause loops when the cover is off screen.
- **Bangla and English** both fit: Bangla names use `Dawat Wedding Bangla`, Latin names
  `Dawat Wedding Script`.
- **Artwork** is ours: SVG drawn in code, files already in `public/artwork` with a licence note in
  `public/licenses`, or public-domain sources recorded there. A changed file gets a new name
  (30-day CDN cache).
- **Template ids** are constrained in the database. Reuse a stored id (`storedTemplateIds` in
  `catalog.ts`) or add a migration; the price for that id must match
  `supabase/migrations/20261028120000_access_simplify.sql` (`catalog-price.test.ts` checks this).

## 4. Verify

Preview with `/demo/?template=<id>` (`dawat-local-dev`), open the seal, screenshot each beat at
375×812, scroll every section, toggle reduced motion. Then `npm --prefix web run typecheck`,
`npx --prefix web vitest run`, and stop the preview before `npm --prefix web run qa:build`.
