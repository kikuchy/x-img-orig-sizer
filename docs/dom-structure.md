# x.com Image Viewer DOM Notes

- Full-size modal uses a wrapper `div[data-testid="swipe-to-dismiss"]`.
- Target images reside under that wrapper with URLs of the form `https://pbs.twimg.com/media/...`.
- Selector covering all preview images: `div[data-testid="swipe-to-dismiss"] img[src^="https://pbs.twimg.com/media/"]`.
- Each match corresponds to a tweet photo currently shown in the modal carousel.
