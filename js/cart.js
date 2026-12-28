// ===== គ្រប់គ្រងកន្ត្រកទំនិញ | Shopping cart =====
// Cart page

// A quantity of 0 removes the product
// ប្ដូរចំនួនទំនិញ | Change quantity
function setQuantity(id, quantity) {
    const newCart = [];

    // ពិនិត្យម្ដងមួយៗក្នុងបញ្ជី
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

// បង្កើតជួរទំនិញក្នុងកន្ត្រក | Build one cart row
function makeRow(item) {
    const product = findProduct(item.id);
    // ចម្លងគំរូពី HTML មួយច្បាប់
    const row = $("#row").content.cloneNode(true);

    // ដាក់រូប ឈ្មោះ តម្លៃ ចូលក្នុងគំរូ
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

    // ពេលមានព្រឹត្តិការណ៍ (ចុច វាយ បើកទំព័រ) ហៅ function
    row.querySelector(".minus").addEventListener("click", decrease);
    // ពេលមានព្រឹត្តិការណ៍ (ចុច វាយ បើកទំព័រ) ហៅ function
    row.querySelector(".plus").addEventListener("click", increase);
    // ពេលមានព្រឹត្តិការណ៍ (ចុច វាយ បើកទំព័រ) ហៅ function
    row.querySelector(".remove").addEventListener("click", remove);
    return row;
}

// បង្ហាញកន្ត្រក | Show the cart
function showCart() {
    const cart = getCart();
    let total = 0;
    let count = 0;
    // លុបរបស់ចាស់ មុនបង្ហាញថ្មី
    $("#items").replaceChildren();

    // ពិនិត្យម្ដងមួយៗក្នុងបញ្ជី
    for (const item of cart) {
        $("#items").append(makeRow(item));
        total += findProduct(item.id).price * item.quantity;
        count += item.quantity;
    }

    // បង្ហាញចំនួន តម្លៃសរុប និងសារកន្ត្រកទទេ
    $("#item-count").textContent = count;
    $("#total").textContent = total;
    $("#empty").hidden = cart.length > 0;
    $("#cart").hidden = cart.length === 0;
}

// ដំណើរការពេលចុច Checkout | Handle checkout
function checkout() {
    save("cart", []);
    showCart();
    showNotification("Thank you for shopping with TechCam!");
}

// ពេលមានព្រឹត្តិការណ៍ (ចុច វាយ បើកទំព័រ) ហៅ function
$("#checkout").addEventListener("click", checkout);
// ពេលមានព្រឹត្តិការណ៍ (ចុច វាយ បើកទំព័រ) ហៅ function
window.addEventListener("pageshow", showCart);
showCart();
