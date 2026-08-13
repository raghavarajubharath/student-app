# Roster — Student Management Application

A React app built with React Router DOM, the Fetch API, and a custom hook.

## Requirements covered

- **Pages:** Home, Students, Student Details, About, 404 (Page Not Found)
- **React Router DOM:** `BrowserRouter`, `Routes`, `Route`, `Link` / `NavLink`,
  dynamic routing (`/students/:id`), `useParams()`, `useSearchParams()`, and a
  wildcard `*` route for 404
- **Fetch API:** data comes from `https://jsonplaceholder.typicode.com/users`,
  fetched with `fetch()` / `response.json()` and `.then()` / `.catch()`
  error handling — nothing is hardcoded
- **Loading & error states:** "Loading students..." while in flight,
  "Unable to fetch student data." on failure
- **Custom Hook:** `src/hooks/useFetch.js` owns the request, loading state,
  error state, and returned data. `Students.jsx` and `StudentDetails.jsx`
  both use it instead of writing fetch logic inline
- **Search via URL:** the Students page reads/writes a `name` query param
  with `useSearchParams()` (`/students?name=Kumar`), survives a refresh, and
  falls back to "No students found." when nothing matches
- **Dynamic details page:** `View Details` navigates to `/students/:id`;
  the details page combines `useParams()` with the same `useFetch` hook

## Project structure

```
src/
  hooks/
    useFetch.js          # the custom hook
  components/
    Navbar.jsx
    StudentCard.jsx
    Loading.jsx
    ErrorMessage.jsx
  pages/
    Home.jsx
    Students.jsx
    StudentDetails.jsx
    About.jsx
    NotFound.jsx
  App.jsx                # route definitions
  main.jsx                # BrowserRouter + app entry
  index.css
```

## Run it locally

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```
