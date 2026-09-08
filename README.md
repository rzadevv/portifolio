# Portfolio

An interactive desk scene that opens into my portfolio. The landing view is an
illustrated late-night desk; clicking the browser icon on the monitor opens a
fake browser window with the actual site rendered inside it.

## Running locally

```bash
npm install
npm run dev
```

## Building

```bash
npm run build
npm run preview
```

## How it fits together

- The scene is layered inline SVG authored in a 1600×1000 coordinate space, one
  component per prop, so the mug, lamp, plant and note animate independently.
- The stage is locked to the same 16:10 ratio as that coordinate space, which
  lets real DOM be positioned over the monitor's screen recess by percentage and
  land exactly on it. No iframe — the OS desktop, the browser chrome and the site
  are just conditionally rendered components, so state and theming stay in one tree.
- Opening the browser pushes the camera in until the screen fills the viewport.
  The content is laid out at that zoomed size from the start and scaled down to
  fit the recess, so zooming is a pure transform and the site gets a real desktop
  viewport to lay out in rather than a magnified small one. Closing reverses it.
- The scene avoids blur filters: they get re-rasterised on every frame of that
  transform. The monitor's halo is radial gradients, and the room's idle loops
  rest while it is off screen.
- Steam, the plant's sway and the monitor's flicker run as idle loops from load.
  Clicking a prop layers on top of that rather than replacing it.
- The desk lamp and the site's own light/dark toggle are two handles on one piece
  of state, so flipping either one moves both.
- Screens under 768px skip the scene entirely and render the site on its own.

## Stack

React, TypeScript, Vite, Tailwind CSS, Framer Motion.
