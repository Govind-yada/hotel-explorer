# Wanderstay 🏨

A hotel discovery app built for the final frontend assignment — browse, search,
filter, and save hotels across India using the [Demo Hotels API](https://demohotelsapi.pythonanywhere.com/).

## Features

- Live data from `GET /hotels/` (500 hotels across India)
- Search by hotel name or city
- Filter by city and minimum star rating
- Sort by price (asc/desc) or rating
- Postcard-style hotel cards with a rating "stamp"
- Detail modal with a photo carousel, description, and pricing
- Save favorites (persisted in `localStorage`)
- "Show more" pagination so the initial load stays fast
- Loading skeletons, empty states, and error states with retry
- Fully responsive, keyboard-accessible (Escape closes the modal, cards are
  focusable and operable via keyboard)

## Tech stack

- React 18 + Vite
- Tailwind CSS for styling
- Plain `fetch` for API calls (no extra HTTP library needed)

## Project structure

```
hotel-explorer/
├── src/
│   ├── api/
│   │   └── hotelApi.js       # fetch + normalize data from the API
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── SearchFilterBar.jsx
│   │   ├── HotelCard.jsx
│   │   ├── HotelGrid.jsx
│   │   ├── HotelModal.jsx
│   │   ├── LoadingSkeleton.jsx
│   │   └── EmptyState.jsx    # empty + error states
│   ├── hooks/
│   │   ├── useHotels.js      # data fetching, search/filter/sort/pagination
│   │   └── useFavorites.js   # localStorage-backed favorites
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build to /dist
npm run preview    # preview the production build locally
```

## API

This project consumes the read-only demo API at
`https://demohotelsapi.pythonanywhere.com/hotels/`, which returns the full
hotel list in a single response. All search, filtering, sorting, and
pagination happen client-side in `useHotels.js`.

## Notes

- Favorites are stored per-browser in `localStorage` — there's no backend for
  persistence, since the API itself is read-only.
- Design direction: hotel cards are styled like postcards/ticket stubs
  (perforated top edge, circular rating "stamp") to fit the travel-discovery
  theme rather than a generic dashboard look.
