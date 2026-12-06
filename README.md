# Zorly Docs

The public documentation and help center for [Zorly](https://zorly.dpdns.org).

## Deploy with Cloudflare Pages

This is a static HTML, CSS, and JavaScript site. No framework, package installation, or build command is required.

1. In Cloudflare, open **Workers & Pages** and create a Pages project.
2. Connect this GitHub repository: `christy395/Zorly-docs`.
3. Select the `main` production branch.
4. Leave the build command empty.
5. Set the build output directory to `/`.
6. Deploy.

The site entry point is `index.html`.

## Local preview

Open `index.html` in a browser, or serve the repository directory with any static file server.

## Project structure

- `index.html` — documentation content and navigation
- `styles.css` — responsive dark-purple Zorly theme
- `script.js` — section navigation, mobile menu, and documentation search
- `_headers` — basic security and caching headers for Cloudflare Pages

## Content note

Documentation describes currently documented Zorly functionality. Features still under development are identified as such rather than presented as available.


## Latest documented update

The help center now includes release notes for message reactions, editing and deleting community messages, channel-local message filtering, and free profile customisation. The message search guide is intentionally described as a filter over the currently loaded channel history, not a global search feature.


## New guides

Added documentation for channel categories, text and voice channel creation, joining audio-only peer-to-peer voice rooms, microphone permissions, and known TURN/network limitations.
