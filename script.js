function addToCart(product) {
    let cart = localStorage.getItem("bakeselfCart");

    if (cart == null) {
        cart = "";
    }

    if (cart != "") {
        cart = cart + ",";
    }

    cart = cart + product;

    localStorage.setItem("bakeselfCart", cart);

    alert(product + " added to your cart!");
}

function displayCart() {
    let cart = localStorage.getItem("bakeselfCart");
    let cartItems = document.getElementById("cartItems");

    if (cartItems == null) {
        return;
    }

    if (cart == null || cart == "") {
        cartItems.innerHTML = "Your cart is currently empty.";
        return;
    }

    let products = cart.split(",");
    let message = "";

    for (let i = 0; i < products.length; i++) {
        message = message + "<p>" + products[i] + "</p>";
    }

    cartItems.innerHTML = message;
}

displayCart();