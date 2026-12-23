# FitBook – Fitness Class Booking SPA

A React + TypeScript single-page application for browsing fitness classes, booking sessions and managing a class schedule. This project is a coursework starter implementation for the **Fitness Class Booking** domain.

## Requirements

- Node.js 20 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

Run the test suite with:

```bash
npm test
```

## Demo accounts

There is no password or real authentication service. On the login page, enter any valid email address and choose a demo role:

- **Member** – browse classes, book sessions and cancel your bookings.
- **Administrator** – manage classes using the create, update and delete form.

Use a separate email address if you want to test bookings for another member. The demo role selector is intentionally visible for coursework demonstration; it is not secure access control.

## Features implemented

- React functional components and TypeScript interfaces.
- React Router with home, class list, dynamic class details, login, bookings, admin and not-found routes.
- `HashRouter` for compatibility with static GitHub Pages hosting.
- Class data fetched from `public/data/classes.json` through a service module.
- Loading, error and empty states.
- Search by class/instructor, category filtering and experience-level filtering.
- Class booking and cancellation, with seat counts updated in the interface.
- Class CRUD management for the demo administrator.
- Controlled forms with validation and inline messages.
- Zustand for shared class, booking and authentication state; local component state for filters and form controls.
- Protected member and administrator routes.
- Responsive layout designed for mobile and laptop widths.
- Five component tests using Vitest and React Testing Library.
- GitHub Actions workflow for GitHub Pages deployment.

## Project structure

```text
fitbook/
├── .github/workflows/deploy.yml
├── public/data/classes.json
├── src/
│   ├── components/       # Navigation, layout, cards, shared UI and route guard
│   ├── pages/            # Home, classes, details, login, bookings and admin pages
│   ├── services/         # JSON fetch and simulated async service functions
│   ├── store/            # Zustand application store
│   ├── test/             # Vitest setup and component tests
│   ├── types/            # TypeScript interfaces
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
├── tsconfig*.json
└── vite.config.ts
```

## JSON data structure

The file `public/data/classes.json` contains 12 class records. Each record includes an ID, title, category, instructor, date, time, duration, experience level, capacity, booked-seat count, price, description and image URL. The frontend requests this file using `fetch()` through `src/services/classService.ts`.

## State and persistence limitations

The class JSON file is static server-provided data. Class CRUD changes and seat-count changes are held in client-side Zustand state and can be lost on refresh. Demo bookings and the demo login identity/token are stored in browser `localStorage` so they survive a refresh in the same browser. This is a teaching simulation, not a production booking system.

Authentication is simulated entirely in the browser. The role selector is not a secure identity check, and a client-side token or protected route can be inspected or changed by a user. Storing tokens in `localStorage` also exposes them to JavaScript running on the page, including scripts introduced through an XSS vulnerability. A production system should use a trusted backend, server-side authorisation, secure session handling and appropriate protections against XSS and CSRF.

## GitHub Pages deployment

1. Create a GitHub repository for this project and push the source to the `main` branch.
2. Update the `base` value in `vite.config.ts` from `/fitbook/` to `/<your-repository-name>/` if your repository is not named `fitbook`.
3. In the repository settings, open **Pages** and select **GitHub Actions** as the build and deployment source.
4. Push to `main`. The included workflow installs dependencies, builds the app and deploys `dist/`.
5. Check the Actions run and open the Pages URL shown by GitHub.

The live URL will be `https://<your-github-username>.github.io/<your-repository-name>/`.

## Responsive and accessibility notes

The layout includes a mobile navigation toggle, responsive card grids, labelled form controls, semantic page landmarks, descriptive image alternative text, visible focus styling and native keyboard-operable links and buttons. Before submission, test at approximately 375px and 1280px and run Lighthouse accessibility audits on the home page and class list page.

## Tests

The current test suite covers class card content, remaining seat calculation, section headings, empty-state messaging and class-card navigation links. Run `npm test` to execute the tests.

## Screenshots and coursework evidence

Add your own screenshots after running the application. The coursework evidence PDF must include written explanations and captioned screenshots for each required section. Capture your own folder structure, CRUD actions, validation states, protected routes, responsive views, Lighthouse reports, passing test output, GitHub commit history and deployed application. Do not submit screenshots from this README as evidence of completed deployment.

## Reflection

Write your own 250–400 word reflection after you have tested and understood the implementation. Discuss the work you completed, challenges, what you learned, improvements you would make, AI assistance and token-storage security. Reuse the same reflection in the README and evidence PDF if appropriate.

## AI-use declaration

ChatGPT was used to generate an initial project scaffold, propose the component structure and assist with example React/TypeScript code, styling and test setup. The student must review, test, adapt and understand all code before submission. The proportion of submitted code influenced by AI must be estimated honestly by the student after making their own changes.
