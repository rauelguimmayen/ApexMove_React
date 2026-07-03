# FitnessTracker (React + Tailwind)

This is a port of the original Vue 3 + Bootstrap FitnessTracker app to **React 19 + Tailwind CSS**, built with Vite.

## What changed

| Original (Vue) | Converted (React) |
|---|---|
| Vue 3 `<script setup>` SFCs | React function components (`.jsx`) |
| Vue Router | `react-router-dom` |
| Pinia store (`useGlobalStore`) | React Context (`src/context/GlobalContext.jsx`) |
| Bootstrap 5 + Bootstrap Icons | Tailwind CSS utility classes |
| `@lucide/vue` icons | `lucide-react` icons |
| `Teleport` (modals) | `createPortal` (modals) |
| `v-model` | controlled inputs (`value` + `onChange`) |
| `notyf` (toasts) | unchanged — framework-agnostic |
| `axios` API client (`src/api.js`) | unchanged, same interceptor logic |

All routes, API calls, business logic, and the original purple/pink gradient visual design were preserved 1:1. Vue props/emits became React props/callbacks (e.g. `@edit="handleEdit"` became `onEdit={handleEdit}`).

## Routes

- `/` — Home / landing page
- `/login` — Login
- `/register` — Register
- `/workouts` — Dashboard (protected — redirects to `/login` if no token)
- `*` — 404 Error page

## Setup

```bash
npm install
cp .env.example .env   # then set VITE_API_URL to your backend
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Notes

- Set `VITE_API_URL` in a `.env` file to point at your backend API (same as the original project — see `.env.example`).
- Auth token is still stored in `localStorage` under the `token` key, same as before.
