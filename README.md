# ✨ Animated ASCII Portrait

Turn any photo into a **living portrait made of glowing ASCII characters**: it breathes,
blinks, follows your cursor with its eyes, and its hair blows in the wind, strand by strand.

Plain HTML, CSS and JavaScript on a `<canvas>`, with no build step. Face detection happens
in the browser using [MediaPipe Face Landmarker](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker?tab=Web).
The browser downloads the detector and model over the internet and processes the photo locally.

Follow [@pranjal.samaiya](https://www.instagram.com/pranjal.samaiya/) on Instagram for more builds like this.
Original project by [@aiwithaarzoo](https://github.com/aiwithaarzoo/animated-ASCII-portrait).

---

## Open the portrait

Open **`hello.html`** on the published site. The page automatically finds both eyes and the
chin. Blinking and cursor tracking start as soon as detection finishes. The original workspace
also supports opening `hello.html` directly, with help from the files in `.local-preview/`.

## Use your own photo

1. Save your photo as a JPEG and replace **`images/portrait.jpg`**.
2. Reload the page after the new JPEG is published.

For a local preview after changing the photo, open `.local-preview/Open Portrait.cmd` on
Windows, or run `node .local-preview/embed-photo.js` and then open `hello.html`. Both use
[Node.js](https://nodejs.org) to refresh the local copy of the image.

## Fine-tune it (optional)

Optional effects settings live in `portrait.js`. Positions are fractions of
the photo: `x` 0 = left edge → 1 = right edge, `y` 0 = top → 1 = bottom.

| Setting | What it does | Example |
|---|---|---|
| `wind` | Direction the hair blows: `x: 1` right, `x: -1` left, `y: -0.2` slightly up | `{ x: 1, y: -0.2 }` |
| `body` | Dark clothing areas, so they breathe instead of blowing like hair | `[[[0.05,0.88],[0.2,0.87],[0.25,1],[0.05,1]]]` |
| `hand` | Outline of a visible hand (polygon) | `[[0.23,0.55],[0.28,0.45],…]` |
| `fingers` | Each finger as a line from knuckle to fingertip | `[[[0.23,0.55],[0.26,0.49],[0.29,0.46]], …]` |

To find coordinates for `body`, `hand` and `fingers`: open your photo in any image viewer that
shows the cursor position, and divide by the photo's width/height.
Leave them as `[]` if you don't need them.

In `animated-ascii.js` you can also change:

| Constant | Default | Effect |
|---|---|---|
| `CHAR_SIZE` | `9.5` | Character height in px. Lower = more detail, higher = chunkier |
| `RAMP` | `" .:-~=+*?!7%8@0"` | Characters from lightest to densest |
| `REVEAL_SECONDS` | `3.4` | Length of the opening reveal |

## Tips for the best result

- **Background:** a plain white/light backdrop or a cut-out PNG with transparency works best.
  The background is removed automatically, and loose flyaway hairs over it are kept as faint strokes.
- **Lighting:** an evenly lit face with a clear contrast against the hair.
- **Framing:** head and shoulders, with both eyes and the chin visible. Landscape or portrait both work.
- **Size:** around 700–1200 px wide is plenty.

## Controls

| Do this | What happens |
|---|---|
| Move the mouse | Gentle ripples and a soft spotlight follow the cursor; the eyes follow you |
| Click / tap | A ripple spreads through the portrait |
| `T` | Switch between dark (colour on black) and paper (colour ink on white) |
| `S` | Save the current frame as a PNG |

## What's alive

- **Cinematic, borderless scene**: fills the window, fades in from black, starts close on the
  eyes and pulls back; the portrait's edges feather into a drifting ASCII backdrop with a beam
  of light, vignette, film grain and a soft glow
- **Decoding reveal**: characters scramble, then settle, from the face outwards
- **Breathing**: the lower body rises, widens slightly and sways
- **Hair in the wind**: only some strands catch the wind (plus loose flyaways), pushed in the
  `wind` direction and settling back, like real hair
- **Flyaway hairs**: thin strands over the background drawn as faint `- / | \ ~` strokes
- **Blinking** and **eyes that follow** your cursor
- **Fingers**: each finger gets a bright core, a dark gap from its neighbour and a glint
- **Shimmer**, dust, cursor ripples and click ripples; respects "reduce motion"

## Share your portrait

- **Privately:** zip the workspace with the updated `.local-preview/` folder. The receiver
  double-clicks `hello.html`.
- **As a public web page (GitHub Pages):** publish the project with `images/portrait.jpg` when
  you're happy for the photo to be public. Git skips the `.local-preview/` folder.

## Files

| File | What it is |
|---|---|
| `hello.html` | The page |
| `style.css` | Layout and status messages |
| `animated-ascii.js` | Everything else: photo → characters, animation, interaction (commented) |
| `face-landmarks.js` | Finds both eyes and the chin |
| `portrait.js` | Optional effects settings |
| `images/portrait.jpg` | The fixed photo |

## How it works

1. The photo is drawn onto a tiny hidden canvas, one pixel per character.
2. Each pixel's brightness (with a local-contrast boost) picks a bold character from
   ` .:-~=+*?!7%8@0`: hair becomes light strokes, skin becomes solid `8 @ 0`. Each character
   takes the photo's own colour, and a blurred copy on top makes it glow.
3. The background (transparent, or white connected to the photo's edge) is removed, and the
   characters near the edge fade out over ~60px so there's no visible border.
4. Every frame, each character gets small offsets for breathing, hair, cursor and ripples; eye
   characters are swapped to move the pupils and close the lids.

## License

[MIT](LICENSE): free to use, change and share.
