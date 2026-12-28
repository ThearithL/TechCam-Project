// Shop page: search and category filter

function isMatch(product) {
    const word = $("#search").value.trim().toLowerCase();
    const category = $("#category").value;
    const matchesWord = product.name.toLowerCase().includes(word);
    const matchesCategory = category === "All" || product.category === category;
    return matchesWord && matchesCategory;
}

function showProducts() {
    const results = products.filter(isMatch);
    showCards(results, "#product-list");
    $("#count").textContent = results.length + " products";
    $("#no-results").hidden = results.length > 0;
}

function startShop() {
    // shop.html?category=Camera selects Camera
    const chosen = new URLSearchParams(location.search).get("category");
    if (chosen) {
        $("#category").value = chosen;
    }
    $("#search").addEventListener("input", showProducts);
    $("#category").addEventListener("change", showProducts);
    showProducts();
}

startShop();
