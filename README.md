# TAQAT Hosting — React + Vite Sample

A polished TAQAT-branded single-page dashboard demonstrating React + Vite on TAQAT Academy Hosting.

## Stack
- **React 18** + **Vite** (SPA, static output)
- Nixpacks build, deployed on Dokku at `react-sample.apps.taqat.academy`

## Local Development
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Production Build
```bash
npm run build
# dist/ is the static output
```

## Deployed on TAQAT Hosting
1. Connect your GitHub repo in the TAQAT Academy dashboard
2. Nixpacks detects `package.json` + `vite` and builds `dist/`
3. A zero-dep static server serves `dist/` with SPA fallback
4. Live at https://react-sample.apps.taqat.academy

## Links
- [TAQAT Academy](https://taqat.academy)
- [SSO Login](https://sso.taqat.work)
- [Bright Gaza](https://brightgaza.com)
