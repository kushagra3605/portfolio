# Kushagra Gautam — Portfolio

A responsive personal portfolio introducing my background, skills, projects, and learning journey. Built as a single-page React application with animated sections and links to project repositories and contact profiles.

## Features

- Single-page layout with Home, About, Skills, Projects, Journey, and Contact sections
- Responsive navigation with active-section highlighting and a mobile menu
- Animated hero, section reveals, and interactive project cards
- Project details, technology tags, and direct GitHub links
- Contact links for GitHub, LinkedIn, and email
- Resume download link

## Tech stack

- React 19
- Vite 8
- CSS
- Framer Motion
- Lucide React and React Icons
- ESLint

## Run locally

**Prerequisites:** Node.js and npm.

From the project directory, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Projects

The portfolio currently features:

1. [AgentPay](https://github.com/17NitinRaj06/AgentPay) — frontend dashboard contribution to a first-prize Google Cloud hackathon project at SGSU, Bhopal.
2. [AI Crop Advisory System](https://github.com/kushagra3605/crop-advisory-system) — AI-assisted soil classification and crop guidance.
3. [AI Spend Ledger](https://github.com/kushagra3605/ai-spend-ledeger) — private browser-based tracker for AI subscriptions and recurring costs.
4. [CertFlow](https://github.com/kushagra3605/CertFlow) — personalized certificate generation, bulk export, and email delivery.
5. [QR Attendance & Verification System](https://github.com/kushagra3605/QR-Based-Student-Attendance-Verification-System) — browser-based QR attendance and verification.
6. [Memory Lane](https://github.com/kushagra3605/memory-lane) — digital scrapbook for creating and browsing personal memories.

## Customize

- **Portfolio content:** Update personal details, skills, project cards, and journey entries in `src/data/portfolioData.js`.
- **Page sections:** Edit the React components in `src/components/`.
- **Styles and animations:** Edit `src/styles/index.css` and `src/styles/animations.css`.
- **Images and icons:** Replace or update the assets in `src/assets/` and `public/`.
- **Resume:** The hero links to `/resume.pdf`. Add the PDF at `public/resume.pdf` for the download link to work.

## Production

Build the site with:

```bash
npm run build
```

Deploy the generated `dist/` directory to a static hosting provider. To test the production build locally, run `npm run preview`.
