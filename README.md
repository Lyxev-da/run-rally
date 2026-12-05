# Run & Rally — Clover Roll

**Clover Roll** is an incremental luck game: roll for rare clovers, upgrade your luck,
collect variants (shiny, crystal, cursed, glitched), brew potions, forge charms,
complete daily/weekly quests and rebirth for permanent gem upgrades.

The game lives in `src/clover/` and is mounted client-only from `src/routes/index.tsx`.

- `npm run dev` — play locally (dev builds include the tester/admin panel)
- `npm test` — game-logic tests (`src/clover/game/data.test.ts`)
- `npx tsc --noEmit` — type check

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4b9e3035-9024-420b-bc99-06815386a45c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
