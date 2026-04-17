# AI Collective — Canada Edition

Three demo surfaces for the Canadian chapters of the AI Collective:

- **Chapter Operations** — member dashboard for chapter stewards
- **Events Calendar** — salons, demo nights, roundtables, hackathons across Toronto, Montréal, Vancouver, Ottawa
- **Builders Gallery** — what AICC members have actually shipped

## Local development

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

## Stack

Vite · React 18 · React Router. Each demo is a single self-contained component; see `src/pages/`.
