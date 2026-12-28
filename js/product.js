// Product page: show one product, for example product.html?id=4

function getProduct() {
    const id = Number(new URLSearchParams(location.search).get("id"));
    return findProduct(id);
}

function addChosenQuantity() {
    const input = $("#quantity");
    const quantity = Math.min(99, Math.max(1, Math.floor(Number(input.value))));
    input.value = quantity;
    addToCart(getProduct().id, quantity);
}

function showProduct() {
    const product = getProduct();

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

    if (product.oldPrice) {
        const oldPrice = document.createElement("del");
        oldPrice.textContent = " $" + product.oldPrice;
        $("#price").append(oldPrice);
    }

    $("#heart").dataset.wish = product.id;
    $("#add-button").addEventListener("click", addChosenQuantity);
    updateCounts();
}

showProduct();
