# Turbopack HMR and a self-accepted module with a re-export

This App Router example uses Next.js 16.6.0-canary.24 with the default Turbopack development settings. The client component holds on to the first module namespace and runs a new dynamic import on each click.

1. Run `npm ci` and `npm run dev`.
2. Open [localhost:3000](http://localhost:3000) and click **Import again**.
3. In [lib/self-accepted.js](lib/self-accepted.js), change the string returned by `read()` from `local-v1` to `local-v2` and save.
4. Wait for Fast Refresh to finish and click **Import again**. The counter increments on every completed import.
5. Reload the page and click once more.

| When | First namespace | Fresh import | Re-export from source.js |
| --- | --- | --- | --- |
| Initially | local-v1 | local-v1 | forwarded-v1 |
| After HMR | local-v1 | local-v1 | forwarded-v1 |
| After a manual reload | local-v2 | local-v2 | forwarded-v1 |

The fresh import should return `local-v2` after the edit. The forwarded value stays constant throughout. The module handles its own update with `import.meta.turbopackHot.accept()`.
