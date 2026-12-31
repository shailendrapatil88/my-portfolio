# My portfolio

Shailendra Patil's portfolio site: a mobile technical lead working in Android and Flutter.

Built with [Astro](https://astro.build) as a static site. There is no framework at run time: the page is HTML and CSS, with one small script (`src/scripts/site.ts`) for the motion. Visitors who ask for reduced motion get the same page, still.

## Run it

```sh
npm install
npm run dev      # local server
npm run build    # type check, then build to dist/
```

## Change the content

Everything on the page comes from `src/data/profile.ts`. Contact links with an empty value are left off the page. The photo behind the opening, and the mountains behind the later sections, are in `public/scene/`. Each has a sharp copy and a blurred one.

## Change the look

Colours, type and spacing are the variables at the top of `src/styles/global.css`, once for the dark theme and once for the light one. Each part of the page is a component in `src/components/`.

The glass tiles don't blur anything live. `site.ts` lines up the blurred copy of the photo inside each tile, so scrolling stays smooth on phones. If you replace a photo, make its blurred copy too and update its shape in `ratio` in `site.ts`.

## Change the phone screens

The screens inside the phones are short films made with [Remotion](https://remotion.dev) in `film/`, and the rendered files are in `public/film/`.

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
