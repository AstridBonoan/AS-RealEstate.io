# AS-RealEstate.io

Luxury real estate marketing site built with **Next.js** (App Router), **Tailwind CSS**, and **Framer Motion**. Static export is configured for **GitHub Pages** under the repository path `/AS-RealEstate.io`.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
```

For the same asset paths GitHub Pages uses:

```bash
npm run build:pages
```

(`NEXT_PUBLIC_BASE_PATH=/AS-RealEstate.io`)

## GitHub Pages (deploy from branch)

1. Push `main` to [github.com/AstridBonoan/AS-RealEstate.io](https://github.com/AstridBonoan/AS-RealEstate.io).
2. GitHub Actions (`.github/workflows/deploy-pages.yml`) builds the site and pushes the `out/` folder to the **`gh-pages`** branch.
3. In the repository: **Settings → Pages → Build and deployment**, set **Source** to **Deploy from a branch**, choose branch **`gh-pages`**, folder **`/` (root)**.
4. After the first workflow run, the site is available at  
   `https://astridbonoan.github.io/AS-RealEstate.io/`
