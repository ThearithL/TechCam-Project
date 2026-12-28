// ===== ស្វែងរក និងច្រោះទំនិញ | Search and filter =====
// Shop page: search and category filter

// ពិនិត្យថាទំនិញត្រូវនឹងការស្វែងរក | Check search/filter match
function isMatch(product) {
    // យកពាក្យស្វែងរក និងប្រភេទដែលបានជ្រើស
    const word = $("#search").value.trim().toLowerCase();
    const category = $("#category").value;
    const matchesWord = product.name.toLowerCase().includes(word);
    const matchesCategory = category === "All" || product.category === category;
    return matchesWord && matchesCategory;
}

// បង្ហាញទំនិញដែលត្រូវលក្ខខណ្ឌ | Show matching products
function showProducts() {
    // ច្រោះយកតែទំនិញដែលត្រូវ
    const results = products.filter(isMatch);
    showCards(results, "#product-list");
    $("#count").textContent = results.length + " products";
    $("#no-results").hidden = results.length > 0;
}

// រៀបចំទំព័រ Shop ពេលបើក | Set up the Shop page
function startShop() {
    // shop.html?category=Camera selects Camera
    // អានប្រភេទពី URL ឧ. ?category=Camera
    const chosen = new URLSearchParams(location.search).get("category");
    if (chosen) {
        $("#category").value = chosen;
    }
    // ពេលមានព្រឹត្តិការណ៍ (ចុច វាយ បើកទំព័រ) ហៅ function
    $("#search").addEventListener("input", showProducts);
    // ពេលមានព្រឹត្តិការណ៍ (ចុច វាយ បើកទំព័រ) ហៅ function
    $("#category").addEventListener("change", showProducts);
    showProducts();
}

startShop();
