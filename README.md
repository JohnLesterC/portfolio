# John Lester Camit | Portfolio

Personal portfolio for an AI-assisted full-stack developer and systems & automation specialist based in the Philippines. The site presents selected business systems, workflow automation, web development services, and contact details.

**Live site:** https://johnlesterc.github.io/portfolio/

## Screenshot

<!-- Screenshot placeholder: add a current homepage image at docs/portfolio-screenshot.png. -->

## Features

- Responsive portfolio with light and dark themes
- Services, selected case studies, development process, skills, and contact sections
- Case studies identify problem, build, tools, and result
- Email and LinkedIn contact links that work on static hosting
- Search metadata, Open Graph tags, structured data, sitemap, and robots rules

## Tech Stack

- React 19 and Vite for the static frontend
- Vanilla CSS
- GitHub Pages for frontend hosting
- Optional Express 5, MongoDB/Mongoose, and Resend backend in `server/`

The contact form posts to the Express API set by `VITE_API_URL` in `client/.env.production`. The form only sends messages while that API is running. The email address and Calendly links work without the backend.

## Run Locally

Prerequisites: Node.js and npm.

```bash
cd client
npm install
npm run dev
```

Vite prints the local URL after startup. To create and inspect a production build:

```bash
npm run build
npm run preview
```

Run lint checks from `client/` with `npm run lint`.

## Optional Backend

The static site builds and deploys without the API, but the contact form needs it. To run it locally, install dependencies in `server/`, configure `server/.env` (see `server/.env.example`), then start it with `node index.js`. With `VITE_API_URL` unset, the Vite dev server proxies `/api` to `localhost:5000`.

- `RESEND_API_KEY` is required for the contact endpoint to send email.
- `CLIENT_URL` is a comma-separated list of exact frontend origins allowed to call the API, with no trailing slash. The default is `https://johnlesterc.github.io,http://localhost:5173`.
- `MONGO_URI` is optional. Without it, messages are emailed but not saved.
- The endpoint rejects submissions that fill the hidden `website` honeypot field, and it limits each IP to 5 submissions per 15 minutes.

Never commit `.env` files or secret values.

## Repository Details

Suggested GitHub description: `Portfolio of John Lester Camit, an AI-assisted full-stack developer building business systems, automations, and websites for small businesses.`

Suggested website URL: https://johnlesterc.github.io/portfolio/

Suggested topics: `react`, `mern`, `portfolio`, `freelance`, `automation`.
