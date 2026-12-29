# Jakub Borowy: portfolio

[jakubborowy.com](https://jakubborowy.com): my projects, use cases of the big ones and a small pixel art game. Every project is drawn with one line, like the signature on the home page, and in every use case that line leads through the whole story while you scroll.

Next.js 16, React 19, Tailwind CSS 4 and TypeScript. Every page is static.

## Adding a project

Everything is in `src/constants/projects.ts`.

- A use case goes to `projects` and gets a page. Its row in the list, the story, the share picture, the sitemap entry and the structured data follow from the same object.
- A step of the story is one sentence and one drawing. The drawings are in `src/lib/wires.ts`: each is a single line that comes from the left at `0 100` and leaves at `100 100`. `npm test` checks that the pen is never lifted.
- `updated` is the day the text really changed. It goes to the sitemap.
- Work projects are use cases: no company, no numbers about it, no internal names, no screenshots.

`public/borka.html` is the built game, copied from its own project.

## Development

Node.js 22.18 or newer, because the tests read TypeScript directly.

```bash
npm install
npm run dev
npm test
npm run lint
npm run build
```

`PREVIEW=1 npm run build` makes a copy that search engines must not keep. Use it for every address other than the real one.

## Licence

MIT © Jakub Borowy. The fonts are under the SIL Open Font License: those in `assets/fonts` with their licences next to them, Jersey 15 and Figtree inside the game.
