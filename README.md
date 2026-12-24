# Kavan — Developer Portfolio

A responsive dark-premium developer portfolio built with React, Vite, Tailwind CSS, Node.js and Express.

## Features
- Responsive single-page portfolio with About, Skills, Projects, Education and Contact sections.
- Four project cards: CivicFix, SkillBridge, FindIt and QuickDelivery.
- Each project has independent Live Demo and GitHub URL settings.
- Contact form backed by Express, validation and rate limiting. SMTP is optional but required to actually deliver email.
- Helmet security headers and environment-based configuration.

## Requirements
- Node.js 20 or newer (LTS recommended)
- npm

## Run locally on Windows
1. Extract the ZIP.
2. Open the `kavan-portfolio` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm install` to install the root development helper.
5. Run `npm run install:all` to install frontend and backend packages.
6. Copy `server/.env.example` to `server/.env` (PowerShell: `Copy-Item server/.env.example server/.env`).
7. Run `npm run dev` from the project root.
8. Open `http://localhost:5173` in your browser. Backend health check: `http://localhost:5000/api/health`.

The portfolio itself works without SMTP. The contact form returns a clear configuration message until SMTP is configured.

## Configure your projects' real Live Demo links
1. Deploy each actual project first (frontend and backend, plus its database if required).
2. Open `client/src/data/projects.js`.
3. Set the `liveDemo` value for each project to its real public HTTPS URL, for example `liveDemo: 'https://your-real-deployed-app.example'`.
4. Set `github` to the actual public repository URL when available.
5. Save and rebuild/redeploy the portfolio.

Do not paste a local URL such as `http://127.0.0.1:5000` into a public portfolio. It only works on your own computer. Empty URLs deliberately show a disabled “Demo coming soon” state rather than a fake link.

## Configure the contact form (optional)
- Create a Google App Password for the mailbox you control (do not use your normal account password).
- Fill `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_TO` in `server/.env`.
- Never commit `server/.env` to GitHub. `.gitignore` already excludes it.
- Restart the backend after changing environment variables.

## Production build
From the project root:
```bash
npm run build
npm start
```
The Express server serves the built frontend from `client/dist` and the API from `/api`.

## Deployment (single Node web service)
1. Push this project to a GitHub repository. Keep `server/.env` out of GitHub.
2. Create a Node web service on a host that supports Node.js (for example Render) and connect the repository.
3. Set the root directory to the repository root.
4. Build command: `npm install && npm run install:all && npm run build`
5. Start command: `npm start`
6. Add the SMTP environment variables in the host dashboard if you want contact emails delivered.
7. Add `CLIENT_ORIGIN` as the deployed site origin if using a separate frontend origin. If serving frontend and API from the same Express service, the same-origin setup is simplest.
8. Update the project URLs in `client/src/data/projects.js` with the actual deployed URLs and redeploy.

If you deploy the frontend separately (for example Vercel) and the API separately (Render), set `VITE_API_URL` to the backend's public HTTPS origin in the frontend build environment and set `CLIENT_ORIGIN` to the frontend's public origin on the backend.

## Before publishing
- Replace the contact email placeholder in `client/src/App.jsx`.
- Add your own LinkedIn profile URL.
- Check all project GitHub URLs and add real deployed demo URLs only.
- Add your own profile photo if desired; the current hero uses a typographic K monogram.
- Review project descriptions and technology tags for accuracy.
