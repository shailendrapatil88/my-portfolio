# My portfolio

Shailendra Patil's portfolio site: Flutter, Riverpod, Jetpack Compose, Compose Multiplatform, coroutines, clean architecture and Material Design.

Built with [Astro](https://astro.build) as a static site, with a scroll-driven 3D phone in [three.js](https://threejs.org) (`src/components/Showcase.astro` and `scene.ts`). Visitors who ask for reduced motion, or whose browser has no WebGL, get the same content with still screens.

## Run it

```sh
npm install
npm run dev      # local server
npm run build    # type check, then build to dist/
```

## Change the content

Everything on the page comes from `src/data/profile.ts`. Contact links with an empty value are left off the page. To add a portrait, put it in `public/` and set `photo`.

## Change the phone screens

The films on the phone are made with [Remotion](https://remotion.dev) in `film/`, and the rendered files are in `public/film/`.

```sh
cd film && npm install
npm run studio              # preview and edit
npm run render              # render them all
npm run render -- consent   # render one
```

They are illustrations, not the real app screens.

## Publish it

1. In the repository settings, open Pages and set the source to GitHub Actions.
2. Run the "Deploy to GitHub Pages" workflow from the Actions tab.
