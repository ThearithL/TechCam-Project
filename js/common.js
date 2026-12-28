// ===== function រួមដែលគ្រប់ទំព័រប្រើ | Shared functions =====
// common.js: functions used by every page

// រកធាតុ HTML ដើម្បីឱ្យ JS ប្រើ | Find one HTML element
function $(selector) {
    return document.querySelector(selector);
}

// រកទំនិញតាមលេខ id | Find a product by id
function findProduct(id) {
    // ពិនិត្យម្ដងមួយៗក្នុងបញ្ជី
    for (const product of products) {
        if (product.id === id) {
            return product;
        }
    }
}

/* ----- Save and load ----- */
// អានបញ្ជីដែលបានរក្សាទុកក្នុង browser | Read a saved list
function load(name) {
    // សាកអានទិន្នន័យ បើខូច ប្រើបញ្ជីទទេ
    try {
        return JSON.parse(localStorage.getItem(name)) || [];
    } catch (error) {
        return [];
    }
}

// រក្សាទុកបញ្ជីក្នុង browser | Save a list
function save(name, list) {
    // រក្សាទុកក្នុង browser ដើម្បីកុំបាត់ពេល refresh
    localStorage.setItem(name, JSON.stringify(list));
    updateCounts();
}

// យកបញ្ជីកន្ត្រកទំនិញ | Get the cart
function getCart() {
    return load("cart").filter(function (item) {
        return findProduct(item.id) && item.quantity > 0;
    });
}

// យកបញ្ជីទំនិញដែលចូលចិត្ត | Get the wishlist
function getWishlist() {
    return load("wishlist").filter(findProduct);
}

/* ----- Cart and wishlist ----- */
// ដាក់ទំនិញចូលកន្ត្រក | Add a product to the cart
function addToCart(id, quantity) {
    const cart = getCart();
    // ចំណាំថាទំនិញនេះមានក្នុងកន្ត្រកហើយឬនៅ
    let found = false;

    // ពិនិត្យម្ដងមួយៗក្នុងបញ្ជី
    for (const item of cart) {
        if (item.id === id) {
            item.quantity += quantity;
            found = true;
        }
    }
    // បើមិនទាន់មាន បន្ថែមជាទំនិញថ្មី
    if (!found) {
        cart.push({ id: id, quantity: quantity });
    }

    save("cart", cart);
    showNotification("Added to cart");
}

// បន្ថែម ឬដកចេញពី Wishlist | Add or remove a favourite
function toggleWishlist(id) {
    let list = getWishlist();

    // បើមានហើយ ដកចេញ បើគ្មាន បន្ថែមចូល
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

// បង្ហាញសារ pop-up | Show a pop-up message
function showNotification(message) {
    $("#notification").textContent = message;
    $("#notification").classList.add("show");
    // លុបការរាប់ពេលចាស់
    clearTimeout(timer);
    // លាក់សារក្រោយ 2 វិនាទី
    timer = setTimeout(hideNotification, 2000);
}

// លាក់សារ pop-up | Hide the message
function hideNotification() {
    $("#notification").classList.remove("show");
}

// ធ្វើបច្ចុប្បន្នភាពលេខលើ header | Update header counts
function updateCounts() {
    let total = 0;
    // ពិនិត្យម្ដងមួយៗក្នុងបញ្ជី
    for (const item of getCart()) {
        total += item.quantity;
    }

    const wishlist = getWishlist();
    $("#cart-count").textContent = total;
    $("#wish-count").textContent = wishlist.length;

    // ពិនិត្យម្ដងមួយៗក្នុងបញ្ជី
    for (const heart of document.querySelectorAll("[data-wish]")) {
        const saved = wishlist.includes(Number(heart.dataset.wish));
        heart.textContent = saved ? "♥" : "♡";
    }
}

// Copy the card in the HTML and fill in one product
// បង្កើត card ទំនិញមួយ | Build one product card
function makeCard(product) {
    // ចម្លងគំរូពី HTML មួយច្បាប់
    const card = $("#card-template").content.cloneNode(true);
    const url = "product.html?id=" + product.id;

    // ដាក់រូប ឈ្មោះ តម្លៃ ចូលក្នុងគំរូ
    card.querySelector("img").src = product.image;
    card.querySelector("img").alt = product.name;
    card.querySelector(".image-link").href = url;
    card.querySelector(".details-link").href = url;
    card.querySelector(".category").textContent = product.category;
    card.querySelector("h3").textContent = product.name;
    card.querySelector(".now").textContent = product.price;
    card.querySelector(".heart").dataset.wish = product.id;
    card.querySelector(".add").dataset.add = product.id;

    // បើមានតម្លៃចាស់ (បញ្ចុះតម្លៃ) បង្ហាញវា
    if (product.oldPrice) {
        card.querySelector("del").textContent = "$" + product.oldPrice;
    } else {
        card.querySelector(".badge").remove();
    }
    return card;
}

// បង្ហាញ card ទំនិញច្រើន | Show a list of cards
function showCards(list, selector) {
    const box = $(selector);
    // លុបរបស់ចាស់ មុនបង្ហាញថ្មី
    box.replaceChildren();

    // ពិនិត្យម្ដងមួយៗក្នុងបញ្ជី
    for (const product of list) {
        box.append(makeCard(product));
    }
    updateCounts();
}

/* ----- Clicks ----- */
// ដោះស្រាយពេលអ្នកប្រើចុច | Handle clicks
function handleClick(event) {
    // រកមើលថាចុចលើបេះដូង ឬប៊ូតុង Add to cart
    const heart = event.target.closest("[data-wish]");
    const addButton = event.target.closest("[data-add]");

    if (heart) {
        toggleWishlist(Number(heart.dataset.wish));
    }
    if (addButton) {
        addToCart(Number(addButton.dataset.add), 1);
    }
}

// បើក/បិទ menu លើទូរស័ព្ទ | Open/close phone menu
function toggleMenu() {
    $(".nav-links").classList.toggle("open");
}

// ពេលមានព្រឹត្តិការណ៍ (ចុច វាយ បើកទំព័រ) ហៅ function
document.addEventListener("click", handleClick);
// ពេលមានព្រឹត្តិការណ៍ (ចុច វាយ បើកទំព័រ) ហៅ function
$(".menu-button").addEventListener("click", toggleMenu);
// ពេលមានព្រឹត្តិការណ៍ (ចុច វាយ បើកទំព័រ) ហៅ function
window.addEventListener("pageshow", updateCounts);
updateCounts();
