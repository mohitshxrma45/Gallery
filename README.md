# Curated Gallery

A modern React + Vite photo gallery application built with Tailwind CSS, Framer Motion, and live image data from the Picsum API.

## Project Description

This app displays a curated gallery of photos fetched from `https://picsum.photos/v2/list?limit=30`.

Key features:
- Responsive photo grid with polished glassmorphic design
- Search photos by author name in real time
- Pagination for easy browsing of large image sets
- Favourite toggle per photo, persisted to `localStorage`
- Animated UI interactions using `framer-motion`
- Built with React 19, Vite, Tailwind CSS, and a clean hook-based architecture

## What the app does

1. Loads a set of photos from the Picsum API when the page opens.
2. Displays loading and error states while the fetch is in progress.
3. Lets users search images by author name.
4. Shows only the current page of results with previous/next pagination controls.
5. Allows users to like or unlike photos, storing favourites locally so they remain after refresh.

## Run locally

From the `Gallery` folder containing this `package.json`:

```bash
cd Gallery
npm install
npm run dev
```

Then open the application at:

```bash
http://localhost:5173
```

## Other useful commands

- `npm run build` — create an optimized production build
- `npm run preview` — serve the production build locally
- `npm run lint` — run ESLint checks across the project

## Folder structure

- `src/App.jsx` — root component
- `src/components/Gallery.jsx` — main gallery UI and state logic
- `src/components/PhotoCard.jsx` — photo card presentation
- `src/components/SearchBar.jsx` — search input component placeholder
- `src/Hooks/useFetchPhotos.jsx` — custom hook for fetching photos
- `src/reducers/Favouritesreducer.jsx` — favourites state reducer

## Notes

The default Vite development server runs on port `5173` unless configured otherwise.
