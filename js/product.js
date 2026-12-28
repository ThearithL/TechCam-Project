// ===== ទំព័រទំនិញមួយ | Single product page =====
// Product page: show one product, for example product.html?id=4

// យកទំនិញតាម id ក្នុង URL | Get the product from the URL
function getProduct() {
    // អានលេខ id ពី URL ឧ. ?id=4
    const id = Number(new URLSearchParams(location.search).get("id"));
    return findProduct(id);
}

// ដាក់ចំនួនដែលបានជ្រើសចូលកន្ត្រក | Add the chosen quantity
function addChosenQuantity() {
    const input = $("#quantity");
    // កំណត់ចំនួនឱ្យនៅចន្លោះ 1 ដល់ 99
    const quantity = Math.min(99, Math.max(1, Math.floor(Number(input.value))));
    input.value = quantity;
    addToCart(getProduct().id, quantity);
}

// បង្ហាញព័ត៌មានលម្អិតទំនិញ | Show product details
function showProduct() {
    const product = getProduct();

    // បើរកទំនិញមិនឃើញ បង្ហាញសារ not found
    if (!product) {
        $("#not-found").hidden = false;
        $("#details").hidden = true;
        return;
    }

    $("#image").src = product.image;
    $("#image").alt = product.name;
    $("#category").textContent = product.category;
    $("#name").textContent = product.name;
    $("#description").textContent = product.description;
    $("#price").textContent = "$" + product.price;
    $("#price").className = "price";

    // បើមានតម្លៃចាស់ (បញ្ចុះតម្លៃ) បង្ហាញវា
    if (product.oldPrice) {
        const oldPrice = document.createElement("del");
        oldPrice.textContent = " $" + product.oldPrice;
        $("#price").append(oldPrice);
    }

    $("#heart").dataset.wish = product.id;
    // ពេលមានព្រឹត្តិការណ៍ (ចុច វាយ បើកទំព័រ) ហៅ function
    $("#add-button").addEventListener("click", addChosenQuantity);
    updateCounts();
}

showProduct();
