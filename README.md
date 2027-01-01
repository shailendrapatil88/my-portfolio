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

Everything on the page comes from `src/data/profile.ts`. Contact links with an empty value are left off the page. The photos are in `public/photo/`: `me.webp` is the portrait cut out of its background, and `range.webp` and `sky.webp` are the mountains behind it and behind the contact section.

## Change the look

Colours, type and spacing are the variables at the top of `src/styles/global.css`. Each part of the page is a component in `src/components/`.

This branch is a second design, kept apart from the Liquid Glass one on `portfolio-site`.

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
