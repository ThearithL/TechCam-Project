// Shopping cart page: the layout is in cart.html, this file fills it in
const items = $("#items");

// Change one product's quantity. A quantity of 0 removes it.
function setQuantity(id, quantity) {
    let cart = getCart();
    for (const item of cart) {
        if (item.id === id) item.quantity = quantity;
    }
    save("cart", cart.filter(item => item.quantity > 0));
    showCart();
}

function showCart() {
    const cart = getCart();
    let total = 0;
    let count = 0;
    items.innerHTML = "";

    for (const { id, quantity } of cart) {
        const product = findProduct(id);
        const row = $("#row").content.cloneNode(true);

        row.querySelector(".row-image").src = product.image;
        row.querySelector(".row-image").alt = product.name;
        row.querySelector(".row-name").textContent = product.name;
        row.querySelector(".row-price").textContent = product.price;
        row.querySelector(".row-quantity").textContent = quantity;
        row.querySelector(".row-subtotal").textContent = product.price * quantity;

        row.querySelector(".minus").onclick = () => setQuantity(id, Math.max(1, quantity - 1));
        row.querySelector(".plus").onclick = () => setQuantity(id, quantity + 1);
        row.querySelector(".remove").onclick = () => setQuantity(id, 0);

        items.append(row);
        total += product.price * quantity;
        count += quantity;
    }

    $("#item-count").textContent = count;
    $("#total").textContent = total;
    $("#empty").hidden = cart.length > 0;
    $("#cart").hidden = cart.length === 0;
}

// Demonstration only: nothing is paid
$("#checkout").onclick = () => {
    save("cart", []);   // clear the cart (also updates the menu number)
    showCart();         // redraw the page as empty
    showNotification("Done! Thank you for shopping with TechCam. Have a great day!");
};

showCart();
window.addEventListener("pageshow", showCart);
