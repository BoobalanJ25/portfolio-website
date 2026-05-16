# Portfolio Hosting Guide

## Local development

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Backend:

```bash
cd backend
npm install
npm start
```

## Production build

Build the frontend first:

```bash
cd frontend
npm run build
```

Then start the backend:

```bash
cd backend
npm start
```

The backend serves the built frontend from `frontend/dist` and exposes the contact API at `/api/contact`.

## Environment variables

Set these in production:

```bash
PORT=5000
MONGO_URI=your-mongodb-connection-string
FRONTEND_URL=https://your-frontend-domain.com
```

If you host everything from the backend, point your domain to the backend service after running the frontend build.