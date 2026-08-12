# Profile Website

An interactive, self-editable profile & portfolio website. Press **`E`** to unlock edit mode and every text field becomes editable, every section and card becomes draggable — changes are saved automatically to your browser. No backend, no database.

## Features

- **Inline editing** — click any text / any card to edit it directly (name, bio, skills, jobs, projects, social links, contact info, stats…)
- **Drag & drop layout** — reorder whole sections with the `≡` grip, reorder cards inside every list
- **Add / remove content** — add skills, roles, projects, links and stats; delete anything with one click
- **Hide sections** — show/hide any section with the eye toggles in the edit toolbar
- **Auto-save** — everything persists in `localStorage`, no server needed
- **Contact form** — composes an email to your (editable) address via `mailto:`
- **Avatar** — click your avatar in edit mode to set an image URL
- **Dark futuristic UI** — aurora background, glassmorphism cards, neon gradients, cursor glow, scroll-reveal animations

## Tech Stack

- [Vite](https://vitejs.dev/) + [React](https://react.dev/) 19
- Plain CSS (no UI framework) with custom native HTML5 drag & drop
- `localStorage` for persistence

## Getting Started

```bash
npm install
npm run dev       # start dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
npm run lint      # run oxlint
```

## How to Edit

1. Press **`E`** (or click the **Edit** button in the header).
2. Click any text to type — fields show a dashed outline when editable.
3. Drag elements to reorder:
   - **Sections** (Hero, About, Skills…) via the `≡` grip in each section header
   - **Cards** (projects, jobs, skills, stats, links) by dragging the card itself
4. Use `+ Add …` buttons, the trash icons, and the eye toggles in the floating toolbar.
5. Click **Done editing** or press again **`E`** / **`Esc`** to exit.

All changes are saved automatically. Use **Reset** in the edit toolbar to restore the original placeholder content.

## Project Structure

```
src/
├── App.jsx                  # state, localStorage, section drag & drop
├── context.js               # global store (data + edit mode)
├── sections.js              # section registry (order, labels, components)
├── data/defaults.js         # default placeholder content + helpers
├── components/
│   ├── Editable.jsx         # inline click-to-edit text (input / textarea)
│   ├── SortableList.jsx     # generic drag & drop list
│   ├── SectionFrame.jsx     # section wrapper (grip, numbering, hidden stub)
│   ├── Header.jsx / EditBar.jsx / Background.jsx
│   └── sections/            # Hero, About, Skills, Experience, Education,
│                            # Projects, Social, Contact
└── index.css                # all styles (dark futuristic theme)
```

## Demo

```bash
git clone <your-repo-url>
cd profile-website
npm install
npm run dev
```

## License

[MIT](LICENSE)