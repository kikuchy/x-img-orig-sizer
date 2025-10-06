# Firefox Extension Development Notes

1. Prepare `manifest.json` describing metadata, permissions, and script entry points.
2. Use a content script for DOM manipulation on `https://x.com/*`.
3. Load the extension for development via `about:debugging#/runtime/this-firefox` and the "Load Temporary Add-on" action.
4. While developing, adjust files locally and reload the temporary add-on to test changes.
5. Provide square PNG icons (48px/96px) under `icons/` so Firefox can show them in menus.
