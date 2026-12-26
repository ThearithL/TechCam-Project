// show the saved products
function showWishlist() {
    const saved = getWishlist().map(findProduct);

    showCards(saved, "#wishlist");
    $("#wishlist-empty").hidden = saved.length > 0;
    updateCounts(); // fill in the hearts
}

// Draw again after a heart is clicked
document.addEventListener("click", event => {
    if (event.target.closest(".heart")) showWishlist();
});

window.addEventListener("pageshow", showWishlist);
showWishlist();
