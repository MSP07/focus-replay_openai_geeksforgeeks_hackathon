# Focus Replay

Replay keyboard focus and identify newly obscured controls.

## Run

Open `index.html` locally in Chrome or Edge. Run `node --test` with Node 22 or newer. The demo requires no package installation.

## Try it

Choose a viewport, replay the baseline and candidate form, then select the repaired layout and replay. To check native navigation, focus Name inside either preview and press Tab twice. The visibility check samples nine points, so complex shapes and translucent overlays need human review. This demonstration compares the same three known controls in two local layouts. To run the exported Playwright test in your own test project, set DEMO_URL to your locally served demo URL.

## Workshop history

This is a new prototype. The main branch contains the starting scaffold. The open implementation PR contains the runnable app. The baseline test checks the scaffold, then behavior tests describe the new capability. See [architecture](docs/architecture.svg).


## Next.js interactive presentation

Run npm install, then npm run dev and open the local address printed by Next.js. The presentation links to the full workspace. Run npm run build to create a standalone static site for a web server.
