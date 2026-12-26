// helpers.js: small functions used in many places

// Find one element: $("#name")
function $(selector) {
    return document.querySelector(selector);
}

// Find a product by its id
function findProduct(id) {
    for (const product of products) {
        if (product.id === id) {
            return product;
        }
    }
}

// Price text, with the old price crossed out if there is one
function priceHtml(product) {
    let price = `$${product.price}`;
    if (product.oldPrice) {
        price += ` <del>$${product.oldPrice}</del>`;
    }
    return `<p class="price">${price}</p>`;
}

// header.js: the menu at the top of every page
document.querySelector(".header").innerHTML = `
    <nav class="container nav">
        <a href="index.html"><img class="logo" src="../images/logo.png" alt="TechCam"></a>
        <ul class="nav-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="shop.html">Shop</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact</a></li>
        </ul>
        <a class="cart-link wish-link" href="wishlist.html" aria-label="Wishlist">♡ <span id="wish-count">0</span></a>
        <a class="cart-link" href="cart.html" aria-label="Shopping cart">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h3l2 11h10l2-8H7"/><circle cx="9" cy="20" r="1"/><circle cx="17" cy="20" r="1"/></svg>
            <span id="cart-count">0</span>
        </a>
        <button class="menu-button" aria-expanded="false">Menu</button>
    </nav>`;

// Highlight the menu link of the page you are on
const page = location.pathname.split("/").pop() || "index.html";
for (const link of document.querySelectorAll(".nav-links a, .cart-link")) {
    if (link.getAttribute("href") === page) {
        link.classList.add("active");
    }
}

// footer.js: the bottom of every page
document.querySelector(".footer").innerHTML = `
    <div class="container footer-columns">
        <div>
            <p class="footer-logo">TechCam</p>
            <p>Simple technology shopping for students and creators.</p>
        </div>
        <div>
            <h3>Explore</h3>
            <ul>
                <li><a href="home.html">Home</a></li>
                <li><a href="shop.html">Shop</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
        </div>
        <div>
            <h3>Your shopping</h3>
            <ul>
                <li><a href="wishlist.html">Wishlist</a></li>
                <li><a href="cart.html">Cart</a></li>
            </ul>
        </div>
        <div>
            <h3>Contact</h3>
            <p>your-email@example.com</p>
            <p>+855 00 000 000</p>
            <p>Your address here</p>
        </div>
    </div>
    <p class="container copyright">&copy; 2026 TechCam. Academic demonstration project.</p>`;

// notification.js: the pop-up message
// Use it like this: showNotification("Saved")

let notificationTimer;

function showNotification(message) {
    const box = $("#notification");
    box.textContent = message;
    box.classList.add("show");

    clearTimeout(notificationTimer); // restart the timer
    notificationTimer = setTimeout(() => box.classList.remove("show"), 2000); // 2 seconds
}

// storage.js: saves the cart and the wishlist

// Save and load with LocalStorage (data stays after closing the browser).
// name is "cart" or "wishlist"
function load(name) {
    try {
        return JSON.parse(localStorage.getItem(name)) || []; // empty list if nothing saved
    } catch {
        return []; // saved data was damaged
    }
}

function save(name, list) {
    localStorage.setItem(name, JSON.stringify(list));
    updateCounts();
}

// ---------- Cart: a list like [{ id: 4, quantity: 2 }] ----------
function getCart() {
    // keep only products that still exist
    return load("cart").filter(item => findProduct(item.id) && item.quantity > 0);
}

function addToCart(id, quantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity += quantity;       // already in the cart
    } else {
        cart.push({ id, quantity });     // new in the cart
    }

    save("cart", cart);
    showNotification("Added to cart");
}

// ---------- Wishlist: a list of ids like [1, 4] ----------
function getWishlist() {
    return load("wishlist").filter(id => findProduct(id));
}

function toggleWishlist(id) {
    let list = getWishlist();

    if (list.includes(id)) {
        list = list.filter(savedId => savedId !== id); // remove it
        showNotification("Removed from wishlist");
    } else {
        list.push(id);                                 // add it
        showNotification("Added to wishlist");
    }

    save("wishlist", list);
}

// cards.js: builds the product cards (Home, Shop, Wishlist)

// One product card
function createCard(product) {
    const url = `product.html?id=${product.id}`;
    let badge = "";
    if (product.oldPrice) {
        badge = '<span class="badge">Sale</span>';
    }

    return `
        <article class="card">
            ${badge}
            <button class="heart" data-wish="${product.id}" aria-label="Wishlist">♡</button>
            <a class="card-image" href="${url}"><img src="${product.image}" alt="${product.name}"></a>
            <div class="card-body">
                <p class="muted">${product.category}</p>
                <h3>${product.name}</h3>
                ${priceHtml(product)}
                <button class="btn" data-add="${product.id}">Add to Cart</button>
                <a href="${url}">View Details</a>
            </div>
        </article>`;
}

// Show a list of products inside a box: showCards(products, "#featured")
function showCards(list, box) {
    let cards = "";
    for (const product of list) {
        cards += createCard(product);
    }
    $(box).innerHTML = cards;
}

// main.js: starts every page (numbers, button clicks, phone menu)
// Load it after the other shared files.

// Update the numbers in the menu and the hearts on the cards
function updateCounts() {
    let total = 0;
    for (const item of getCart()) {
        total += item.quantity;
    }

    const wishlist = getWishlist();
    $("#cart-count").textContent = total;
    $("#wish-count").textContent = wishlist.length;

    for (const button of document.querySelectorAll("[data-wish]")) {
        const saved = wishlist.includes(Number(button.dataset.wish));
        button.textContent = saved ? "♥" : "♡";
        button.setAttribute("aria-pressed", saved);
    }
}

// One listener for all hearts and "Add to Cart" buttons,
// so it also works for cards that are created later
document.addEventListener("click", event => {
    const heart = event.target.closest(".heart");
    const addButton = event.target.closest("[data-add]");

    if (heart) {
        toggleWishlist(Number(heart.dataset.wish));
    }
    if (addButton) {
        addToCart(Number(addButton.dataset.add), 1);
    }
});

// Menu button on phones
const menuButton = $(".menu-button");

menuButton.addEventListener("click", () => {
    const isOpen = $(".nav-links").classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
});

// Show the correct numbers when a page opens (also after the Back button)
window.addEventListener("pageshow", updateCounts);
updateCounts();
