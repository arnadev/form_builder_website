# Form Builder

A dynamic form builder application with React and Redux. Create forms with custom fields, validation, and calculations.

## Features

- Dynamic field types (text, number, select, radio, checkbox, date, textarea)
- Field validation (required, length, email, password)
- Derived fields with automatic calculations
- Form preview and testing
- localStorage persistence
- Field reordering and management

## Tech Stack

- React 18 + Vite
- Redux Toolkit
- React Router
- Tailwind CSS v4
- localStorage

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Routes

- `/` - My Forms (view saved forms)
- `/create` - Form Builder
- `/preview` - Form Preview
- `/preview/:id` - Preview specific form

## License

MIT+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
