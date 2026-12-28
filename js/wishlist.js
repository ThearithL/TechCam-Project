// Wishlist page: show the saved products

function showWishlist() {
    const saved = getWishlist().map(findProduct);
    showCards(saved, "#wishlist");
    $("#wishlist-empty").hidden = saved.length > 0;
}

function handleHeart(event) {
    if (event.target.closest(".heart")) {
        showWishlist();
    }
}

document.addEventListener("click", handleHeart);
window.addEventListener("pageshow", showWishlist);
showWishlist();
