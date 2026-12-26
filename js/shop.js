// search and category filter
const search = $("#search");
const category = $("#category");

// A category link on the Home page opens shop.html?category=Name
const chosen = new URLSearchParams(location.search).get("category");
if (chosen) {
    category.value = chosen;
}

const list = $("#product-list");
const template = $("#card-template");

// Copy the card in shop.html and fill in one product
function makeCard(product) {
    const card = template.content.cloneNode(true);
    const url = `product.html?id=${product.id}`;
    const image = card.querySelector("img");
    const price = card.querySelector(".price");

    image.src = product.image;
    image.alt = product.name;
    card.querySelector(".card-image").href = url;
    card.querySelector(".details-link").href = url;
    card.querySelector(".muted").textContent = product.category;
    card.querySelector("h3").textContent = product.name;
    card.querySelector(".heart").dataset.wish = product.id;
    card.querySelector(".btn").dataset.add = product.id;
    price.textContent = `$${product.price} `;

    if (product.oldPrice) {
        const oldPrice = document.createElement("del");
        oldPrice.textContent = `$${product.oldPrice}`;
        price.append(oldPrice);
    } else {
        card.querySelector(".badge").remove();
    }

    return card;
}

function showProducts() {
    const word = search.value.trim().toLowerCase();

    // keep the products that match the search and the category
    const results = products.filter(product => {
        const matchesWord = product.name.toLowerCase().includes(word);
        const matchesCategory = category.value === "All" || product.category === category.value;
        return matchesWord && matchesCategory;
    });

    list.replaceChildren(...results.map(makeCard));
    $("#count").textContent = `${results.length} products`;
    $("#no-results").hidden = results.length > 0;
    updateCounts(); // fill in the hearts
}

search.addEventListener("input", showProducts);
category.addEventListener("change", showProducts);
showProducts();
