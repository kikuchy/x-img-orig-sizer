# Navigation Handling Notes

- Image modal navigation relies on `history.pushState` updates when entering URLs like `/status/{id}/photo/{index}`.
- Hook `history.pushState` (and call original) to trigger DOM adjustments when photo viewer opens.
- Also listen for `popstate` to cover back navigation while viewer is open.
- On each navigation event, re-scan `div[data-testid="swipe-to-dismiss"] img[src^="https://pbs.twimg.com/media/"]` for updates.
