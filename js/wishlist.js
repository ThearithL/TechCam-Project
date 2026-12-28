// ===== គ្រប់គ្រងបញ្ជីចូលចិត្ត | Wishlist =====
// Wishlist page: show the saved products

// បង្ហាញទំនិញដែលចូលចិត្ត | Show saved products
function showWishlist() {
    const saved = getWishlist().map(findProduct);
    showCards(saved, "#wishlist");
    $("#wishlist-empty").hidden = saved.length > 0;
}

// ធ្វើបច្ចុប្បន្នភាពទំព័រពេលចុចបេះដូង | Refresh after a heart click
function handleHeart(event) {
    if (event.target.closest(".heart")) {
        showWishlist();
    }
}

// ពេលមានព្រឹត្តិការណ៍ (ចុច វាយ បើកទំព័រ) ហៅ function
document.addEventListener("click", handleHeart);
// ពេលមានព្រឹត្តិការណ៍ (ចុច វាយ បើកទំព័រ) ហៅ function
window.addEventListener("pageshow", showWishlist);
showWishlist();
