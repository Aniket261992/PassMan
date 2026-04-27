# PassMan

PassMan is a React-based password manager UI built with Vite and Tailwind CSS. It lets you save website credentials in the browser, view them in a table, copy field values quickly, and edit or delete existing entries.

This project is currently using `localStorage` for persistence, so it is best treated as a learning project or local demo rather than a production-ready password manager.

## Features

- Add password entries with `site`, `username`, and `password`
- Persist saved entries in browser `localStorage`
- Copy website, username, or password values to clipboard
- Toggle password visibility while typing
- Edit existing entries
- Delete entries with confirmation
- Toast notifications for save, copy, and delete actions
- Responsive layout tuned for desktop and mobile screens

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- React Toastify
- UUID

## Project Structure

```text
30-PassMan/
├─ public/
├─ src/
│  ├─ components/
│  │  ├─ Footer.jsx
│  │  ├─ Manager.jsx
│  │  └─ Navbar.jsx
│  ├─ App.jsx
│  ├─ App.css
│  ├─ index.css
│  └─ main.jsx
├─ index.html
├─ package.json
└─ vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 18+ recommended
- npm

### Installation

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Vite will print a local URL such as:

```text
http://localhost:5173/
```

### View on Mobile

Start Vite with host exposure enabled:

```bash
npm run dev -- --host
```

Then open the `Network` URL shown in the terminal on a phone connected to the same Wi-Fi network.

## Available Scripts

```bash
npm run dev
```

Starts the Vite development server.

```bash
npm run build
```

Builds the app for production.

```bash
npm run preview
```

Serves the production build locally for preview.

```bash
npm run lint
```

Runs ESLint on the project.

## How It Works

The main logic lives in [`src/components/Manager.jsx`](./src/components/Manager.jsx).

- Form state is stored in React state with `useState`
- Saved entries are loaded from `localStorage` with `useEffect`
- New items are given an `id` using `uuid`
- Copy actions use the Clipboard API
- Feedback is shown with `react-toastify`

## Notes

- Data is stored only in the current browser.
- Clearing browser storage will remove saved passwords.
- The current implementation does not encrypt stored data.
- This project is suitable for practice and UI learning, not for storing real sensitive credentials.

## Future Improvements

- Encrypt saved passwords before storing them
- Add validation for empty or invalid fields
- Prevent duplicate entries
- Add search and filtering
- Add hide/show support for saved passwords in the table
- Add export/import support
- Add a backend and authentication

## License

This project is for educational and personal use unless you choose to add your own license.
