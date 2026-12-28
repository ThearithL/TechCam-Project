// common.js: functions used by every page

function $(selector) {
    return document.querySelector(selector);
}

function findProduct(id) {
    for (const product of products) {
        if (product.id === id) {
            return product;
        }
    }
}

/* ----- Save and load ----- */
function load(name) {
    try {
        return JSON.parse(localStorage.getItem(name)) || [];
    } catch (error) {
        return [];
    }
}

function save(name, list) {
    localStorage.setItem(name, JSON.stringify(list));
    updateCounts();
}

function getCart() {
    return load("cart").filter(function (item) {
        return findProduct(item.id) && item.quantity > 0;
    });
}

function getWishlist() {
    return load("wishlist").filter(findProduct);
}

/* ----- Cart and wishlist ----- */
function addToCart(id, quantity) {
    const cart = getCart();
    let found = false;

    for (const item of cart) {
        if (item.id === id) {
            item.quantity += quantity;
            found = true;
        }
    }
    if (!found) {
        cart.push({ id: id, quantity: quantity });
    }

    save("cart", cart);
    showNotification("Added to cart");
}

function toggleWishlist(id) {
    let list = getWishlist();

    if (list.includes(id)) {
        list = list.filter(function (savedId) {
            return savedId !== id;
        });
        showNotification("Removed from wishlist");
    } else {
        list.push(id);
        showNotification("Added to wishlist");
    }

    save("wishlist", list);
}

/* ----- Show things on the page ----- */
let timer;

function showNotification(message) {
    $("#notification").textContent = message;
    $("#notification").classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(hideNotification, 2000);
}

function hideNotification() {
    $("#notification").classList.remove("show");
}

function updateCounts() {
    let total = 0;
    for (const item of getCart()) {
        total += item.quantity;
    }

    const wishlist = getWishlist();
    $("#cart-count").textContent = total;
    $("#wish-count").textContent = wishlist.length;

    for (const heart of document.querySelectorAll("[data-wish]")) {
        const saved = wishlist.includes(Number(heart.dataset.wish));
        heart.textContent = saved ? "♥" : "♡";
    }
}

// Copy the card in the HTML and fill in one product
function makeCard(product) {
    const card = $("#card-template").content.cloneNode(true);
    const url = "product.html?id=" + product.id;

    card.querySelector("img").src = product.image;
    card.querySelector("img").alt = product.name;
    card.querySelector(".image-link").href = url;
    card.querySelector(".details-link").href = url;
    card.querySelector(".category").textContent = product.category;
    card.querySelector("h3").textContent = product.name;
    card.querySelector(".now").textContent = product.price;
    card.querySelector(".heart").dataset.wish = product.id;
    card.querySelector(".add").dataset.add = product.id;

    if (product.oldPrice) {
        card.querySelector("del").textContent = "$" + product.oldPrice;
    } else {
        card.querySelector(".badge").remove();
    }
    return card;
}

function showCards(list, selector) {
    const box = $(selector);
    box.replaceChildren();

    for (const product of list) {
        box.append(makeCard(product));
    }
    updateCounts();
}

/* ----- Clicks ----- */
function handleClick(event) {
    const heart = event.target.closest("[data-wish]");
    const addButton = event.target.closest("[data-add]");

    if (heart) {
        toggleWishlist(Number(heart.dataset.wish));
    }
    if (addButton) {
        addToCart(Number(addButton.dataset.add), 1);
    }
}

function toggleMenu() {
    $(".nav-links").classList.toggle("open");
}

document.addEventListener("click", handleClick);
$(".menu-button").addEventListener("click", toggleMenu);
window.addEventListener("pageshow", updateCounts);
updateCounts();
