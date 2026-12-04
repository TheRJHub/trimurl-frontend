# TrimURL: Frontend

**A React + Vite single-page app for shortening long URLs and seeing their click counts.**

Backend: [trimurl-backend](https://github.com/TheRJHub/trimurl-backend)

## Screenshot

<!-- Add a screenshot of the landing page here, e.g. docs/screenshot.png -->
_Screenshot coming soon._

## Features

- Paste a long URL and get a short link back from the Spring Boot API
- One-click copy of the short link
- "Recent activity" list of the last 5 links with their click counts
- Clear error message when the backend or MySQL is not running
- Responsive landing page with a features section and the upcoming roadmap

## Tech stack

React 19 · Vite · JavaScript · CSS · ESLint

## Setup

**Prerequisites:** Node.js 20+ and the [backend](https://github.com/TheRJHub/trimurl-backend) running on `http://localhost:8080`.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually **http://localhost:5173**).

Other scripts:

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build
npm run lint      # ESLint
```

The API base URL is set in `src/App.jsx` (`API_BASE_URL`).

## Roadmap

- [ ] Read the API URL from `VITE_API_BASE_URL` instead of hard-coding it
- [ ] Login / sign-up screens once the backend has auth
- [ ] Per-link analytics page with a clicks chart
- [ ] QR code for every short link
- [ ] Deploy on Vercel
- [ ] Merge with the backend into a single `trimurl` repo
