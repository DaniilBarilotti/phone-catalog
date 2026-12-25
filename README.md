# Phone Catalog

A React and TypeScript storefront frontend for phones, tablets and accessories.

[Live demo](https://daniilbarilotti.github.io/phone-catalog/) · [Portfolio](https://daniilbarilotti.github.io/Portfolio/)

## What to try

1. Open a category and change sorting and page size.
2. Open a product, inspect its capacity and colour variants.
3. Add products to the cart and favourites, then reload the page.

## Features

- Product categories and detail pages with variant selection.
- Sorting, page size and page number live in the URL (`#/phones?sort=cheapest&perPage=8&page=3`), so a view can be shared, reloaded and reached with the back button. Invalid values fall back to defaults.
- Cart quantities and favourites persisted in localStorage; damaged saved data is ignored.
- Usable by keyboard: native selects, labelled icon buttons, colour and capacity variants as links.
- Reusable product cards and responsive SCSS layouts.

## Stack and structure

React · TypeScript · Redux Toolkit · React Router · SCSS · Create React App.

| Directory | Responsibility |
| --- | --- |
| `src/pages/` | Category, product detail, cart and favourites screens |
| `src/components/` | Reusable presentation components |
| `src/features/` | Redux slices for products, cart and favourites |
| `src/services/` | Product-data requests and helper functions |
| `public/api/` | Static JSON product catalogue |

## Run locally

```bash
git clone https://github.com/DaniilBarilotti/phone-catalog.git
cd phone-catalog
npm ci
npm start
```

`npm run build` creates the production build, `npm test` runs the tests. The project uses the older Create React App toolchain; the build was last checked with Node 22.

## Scope

Learning / portfolio frontend, not a live shop. Product data comes from static JSON; there is no payment processing, authentication, order fulfilment or custom backend. Browser storage is device-specific.

## Engineering discussion

Cart and favourites reducers are pure: a store subscription writes changes to localStorage, and saved data is validated when it is loaded. The URL is the only source of sorting and pagination state. The product data ships with the app, so the demo does not depend on another site. Jest tests cover the cart, saved data and URL parameters (`npm test`). A useful next step is moving from Create React App to Vite.
