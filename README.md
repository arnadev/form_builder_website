A dynamic form builder application with React and Redux. Create forms with custom fields, validation, and calculations.


Deployed Project link: https://form-builder-website-eight.vercel.app/


>Features

- Dynamic field types (text, number, select, radio, checkbox, date, textarea)
- Field validation (required, length, email, password)
- Derived fields with automatic calculations
- Form preview and testing
- localStorage persistence
- Field reordering and management

>Tech Stack

- React 18 + Vite
- Redux Toolkit
- React Router
- Tailwind CSS v4
- localStorage

>Setup

```bash
npm install
npm run dev
```

>Build

```bash
npm run build
```

>Routes

- `/` - My Forms (view saved forms)
- `/create` - Form Builder
- `/preview` - Form Preview
- `/preview/:id` - Preview specific form

