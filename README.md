# Student Registration

A responsive React student registration app for managing a campus roster. Built with Create React App.

## Features

- Register students with roll number, full name, email, branch/department, and mobile number.
- Validate required fields, email and phone formats, roll number format, and duplicate roll numbers.
- View registered students in a searchable roster and remove entries when needed.
- Persist the roster in browser local storage so it remains available after refresh.
- Responsive layout with accessible form labels, inline validation messages, and empty states.

## Getting started

Requirements: Node.js and npm.

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to use the app.

## Scripts

- `npm start` — run the development server.
- `npm test` — run tests in watch mode.
- `npm run build` — create a production build.

Student data is stored locally in the browser and is not sent to a server.
