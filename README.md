# TechCam

A small technology store website for cameras, laptops, monitors, headphones and accessories.
It is an academic demonstration: no real orders or payments are made.

## How to run

1. Download the ZIP from GitHub and extract it, or clone the repository.
2. Open `html/index.html` in a web browser.

## Folder structure

```
TechCam/
├── html/          index, shop, product, cart, wishlist, about, contact (CSS is inside each page)
├── js/            products.js (data), common.js (shared) and page scripts
├── images/        logo, favicon, banner and product pictures
├── storage.json   sample data only; the website does not read it
├── vercel.json    redirects / to the home page on Vercel
└── README.md
```

## Add a product

1. Put its picture in `images/products/`.
2. Add an item to `js/products.js` with a new `id` and the same fields as the others.
   Set `image` to `../images/products/your-file.jpg`. Add `oldPrice` only for sale items.
3. For a new category, also add an `<option>` in `html/shop.html`.

The home page shows only the first 8 products in the list.