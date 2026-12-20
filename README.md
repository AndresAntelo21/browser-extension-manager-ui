# Browser extension manager

[Live demo](https://browser-extension-manager-ui-pi-one.vercel.app) · [Frontend Mentor challenge](https://www.frontendmentor.io/challenges/browser-extension-manager-ui-yNZnOfsMAp)

Filter 12 sample extensions by status, switch them on or off, and remove cards from the list. This interface uses local JSON data. It does not access extensions installed in your browser.

![Desktop view of the extension manager with filters and twelve extension cards](docs/extensions.png)

## Features

- The grid adapts from one column on phones to three on desktop.
- The theme follows the system preference until you choose a theme. If browser storage is unavailable, the choice still works for the current session.
- Reloading restores the original extension list.
- Keyboard focus follows the next available control when a card disappears. A live region announces the action, filter and result count.

## Built with

React, TypeScript, Tailwind CSS and Vite.

## Run locally

With Node.js 22.12+ and npm installed, run these commands from the project root.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run lint` to check the code and `npm run build` to type-check and build for production.

## What I learned

Deriving the visible cards from one list kept the filters in sync after every toggle. It also exposed a keyboard issue. When I disabled a card under Active, the switch disappeared along with the card. Keeping its position until React updates the list lets me focus the next switch, the previous one at the end, or the selected filter when the list is empty.
