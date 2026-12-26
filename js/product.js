// fills product.html with one product

// Read the number from the address, for example product.html?id=4
const id = Number(new URLSearchParams(location.search).get("id"));
const product = findProduct(id);

if (product) {
    showProduct();
} else {
    $("#not-found").hidden = false;
    $("#details").hidden = true;
}

function showProduct() {
    const image = $("#image");
    image.src = product.image;
    image.alt = product.name;

    $("#category").textContent = product.category;
    $("#name").textContent = product.name;
    $("#description").textContent = product.description;

    $("#price").innerHTML = priceHtml(product);

    $("#heart").dataset.wish = product.id;
    updateCounts();

    $("#add-button").addEventListener("click", addChosenQuantity);
}

function addChosenQuantity() {
    const input = $("#quantity");
    let quantity = Math.floor(Number(input.value));

    // allow only 1 to 99
    if (quantity < 1) quantity = 1;
    if (quantity > 99) quantity = 99;

    input.value = quantity;
    addToCart(product.id, quantity);
}
