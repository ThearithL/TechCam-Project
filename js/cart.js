// Cart page

// A quantity of 0 removes the product
function setQuantity(id, quantity) {
    const newCart = [];

    for (const item of getCart()) {
        if (item.id === id) {
            item.quantity = quantity;
        }
        if (item.quantity > 0) {
            newCart.push(item);
        }
    }
    save("cart", newCart);
    showCart();
}

function makeRow(item) {
    const product = findProduct(item.id);
    const row = $("#row").content.cloneNode(true);

    row.querySelector(".row-image").src = product.image;
    row.querySelector(".row-image").alt = product.name;
    row.querySelector(".row-name").textContent = product.name;
    row.querySelector(".row-price").textContent = product.price;
    row.querySelector(".row-quantity").textContent = item.quantity;
    row.querySelector(".row-subtotal").textContent = product.price * item.quantity;

    function decrease() {
        setQuantity(item.id, Math.max(1, item.quantity - 1));
    }
    function increase() {
        setQuantity(item.id, item.quantity + 1);
    }
    function remove() {
        setQuantity(item.id, 0);
    }

    row.querySelector(".minus").addEventListener("click", decrease);
    row.querySelector(".plus").addEventListener("click", increase);
    row.querySelector(".remove").addEventListener("click", remove);
    return row;
}

function showCart() {
    const cart = getCart();
    let total = 0;
    let count = 0;
    $("#items").replaceChildren();

    for (const item of cart) {
        $("#items").append(makeRow(item));
        total += findProduct(item.id).price * item.quantity;
        count += item.quantity;
    }

    $("#item-count").textContent = count;
    $("#total").textContent = total;
    $("#empty").hidden = cart.length > 0;
    $("#cart").hidden = cart.length === 0;
}

function checkout() {
    save("cart", []);
    showCart();
    showNotification("Thank you for shopping with TechCam!");
}

$("#checkout").addEventListener("click", checkout);
window.addEventListener("pageshow", showCart);
showCart();
