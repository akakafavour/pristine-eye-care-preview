# Pristine Eye Care — preview
Next.js multi-page preview. Build: npm run build (static export to out/). Netlify: build command npm run build, publish out.
Content flags: src/content/site.ts (IS_PREVIEW, confirmed flags).


## Images (binary — upload separately)
The 6 PNGs in `public/images/` are binary and cannot go through the GitHub connector snapshot push (UTF-8 text only). Upload them via GitHub web upload or unzip `pristine-eye-care-site.zip`:
footer-terrain.png, frames-stack.png, lens-prism.png, paper-lens-bg.png, store-wall.png, trial-lens.png
