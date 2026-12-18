# Devsfood — Food Ordering Front-End

A food ordering interface built with React, Redux and Styled Components. This portfolio project explores a restaurant catalog, third-party API integration, product customization, and a shopping cart with delivery information and checkout-style totals.

## Features

- Product catalog powered by the B7Web Devsfood example API.
- Category filters, pagination and debounced keyword search.
- Product detail modal with ingredient information and quantity selection.
- Redux-powered cart with quantity adjustment and total calculations.
- Browser-side state persistence using Redux Persist.
- Brazilian postal-code lookup through ViaCEP to populate delivery address fields.
- Demonstration delivery fee and coupon-based discount calculation.
- Client-side navigation and preliminary profile/order routes.

The interface is primarily in Brazilian Portuguese. The application is a front-end demonstration, not an operational ordering or payment service.

## Tech stack

| Technology | Purpose |
| --- | --- |
| React 16 | Component-based interface |
| JavaScript | Application and interaction logic |
| Redux & React Redux | Global state and cart actions |
| Redux Persist | Browser-side state persistence |
| React Router 5 | Client-side navigation |
| Styled Components | Component-based styling |
| Fetch API | Catalog and postal-code requests |
| Create React App | Original build tooling |

## Getting started

Use a Node.js and npm environment compatible with the original Create React App 3 toolchain. Then run:

```bash
git clone https://github.com/Tavares-Patrick/Devsfood.git
cd Devsfood
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). The original toolchain may require compatibility adjustments on newer Node.js releases. Catalog and address lookup features also depend on the availability of external APIs.

### Available scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the development server |
| `npm run build` | Build the production bundle |
| `npm test` | Start the configured test runner |

## Architecture

```text
src/
├── App.js
├── api.js
├── store.js
├── reducers/
├── pages/
│   └── HomeScreen/
└── components/
    ├── Cart/
    ├── Address/
    ├── CategoryItem/
    ├── ProductItem/
    └── ModalProduct/
```

The catalog uses a dedicated API module and page-level state to manage filters and pagination. Redux handles shared cart and user state, while component-level styles organize the UI. The cart combines quantity-based subtotals with illustrative discount and delivery rules.

## Current limitations and future improvements

- External catalog and address API availability must be verified before using the application.
- Delivery fees and coupon values are demonstration rules, not a real pricing service.
- Profile, authentication and order submission are not complete production flows.
- Modernize the legacy dependencies and build tooling, and improve error handling and accessibility.
- Add automated tests, verified screenshots and a public demo.

## Author

**Patrick Tavares** — Front-End Developer

[GitHub](https://github.com/Tavares-Patrick) · [LinkedIn](https://www.linkedin.com/in/patrick-tavares-62046a160/) · [Portfolio / TwoT](https://twot.com.br/)
