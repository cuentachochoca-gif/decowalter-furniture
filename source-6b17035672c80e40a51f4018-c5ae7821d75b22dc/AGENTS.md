# Decowalter

Decowalter is a Spanish-language furniture catalog for Peru. The site runs on TanStack Start and React, deployed through the Netlify Vite adapter.

- `src/routes/index.tsx` contains the storefront and client-side filters, search, and inquiry selection. The selection is temporary and stays in React state until a full page reload.
- `src/routes/__root.tsx` sets the global styles and page/social metadata; the platform supplies the social preview image.
- `src/data/catalogo.ts` holds categories, featured products, and the WhatsApp link. The public store on Tiendada is linked separately; the site does not sync inventory or take payments.
- `src/styles.css` owns the shared responsive design, including visible focus, empty states, and reduced motion.
- `public/img/` contains WebP assets. Use `imageSource` for responsive production sizing through Netlify Image CDN. The hero image is illustrative; the category images come from the existing Decowalter storefront.

Use TypeScript, descriptive names, accessible HTML interactions, Spanish copy, and Peruvian soles. Keep product availability and unconfirmed prices out of purchase claims. Direct requests to the business on WhatsApp; the visitor must explicitly send the message. Do not edit the generated TanStack route tree by hand.
