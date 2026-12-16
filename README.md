# Arfion Rizki Diotama, QA Automation Engineer

Single-page portfolio. Live: https://my-portofolio-9pj5.vercel.app

## Stack

React 18, Vite 5, Tailwind CSS 3, react-router-dom (redirects old URLs to sections), lucide-react icons.
All copy lives in `src/content.js`. Sections are in `src/components/site/`.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run lint
```

Deployed on Vercel from `master`; `vercel.json` serves `index.html` for client-side routes.
