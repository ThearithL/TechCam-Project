# TechCam

A small technology store website for cameras, laptops, monitors and accessories.
It is an academic demonstration: no real orders or payments are made.

## Features

- Home page with featured products
- Shop page with search and category filter
- Product details page
- Shopping cart with checkout message
- Wishlist
- Contact form check (nothing is sent)
- Responsive layout

## Technologies

HTML, CSS and JavaScript. No server or build step.

## How to run

1. Extract the ZIP file.
2. Open `html/index.html` in a web browser.

## Folder structure

```
TechCam/
├── html/          index, shop, product, cart, wishlist, about, contact
├── js/            products.js (data), common.js (shared) and page scripts
├── images/        logo, banner and product pictures
├── storage.json   sample data only; the website does not read it
└── README.md
```

## Data storage

The cart and wishlist are saved in the browser's localStorage.

| Key        | Example                     |
|------------|-----------------------------|
| `cart`     | `[{"id":4,"quantity":2}]`   |
| `wishlist` | `[1,4]`                     |

## Add a product

Add an item to the list in `js/products.js`, using the same fields as the others, with a new `id`.
