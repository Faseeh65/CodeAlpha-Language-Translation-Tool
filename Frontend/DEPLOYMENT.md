# Deployment Notes

Transly is a static React/Vite app and does not require backend environment variables for the MyMemory Translation API.

## Build

```bash
npm install
npm run build
```

The production output is generated in `dist/`.

## Vercel

The included `vercel.json` adds SPA route rewrites and basic security headers.

## Netlify

The included `public/_redirects` supports direct refreshes on React Router pages. The included `public/_headers` adds basic static security headers.
