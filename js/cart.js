// =====================================
// GAMEVAULT CART.JS
// =====================================

// Get Cart From LocalStorage

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

// =====================================
// SAVE CART
// =====================================

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}

// =====================================
// ADD TO CART
// =====================================

function addToCart(product) {

    const existingItem =
    cart.find(item =>
        item.id === product.id
    );

    if(existingItem) {

        existingItem.quantity++;

    }
    else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart();

    alert(`${product.name} added to cart!`);

}

// =====================================
// REMOVE ITEM
// =====================================

function removeFromCart(id) {

    cart =
    cart.filter(item =>
        item.id !== id
    );

    saveCart();

    displayCart();

}

// =====================================
// INCREASE QUANTITY
// =====================================

function increaseQuantity(id) {

    const item =
    cart.find(item =>
        item.id === id
    );

    if(item) {

        item.quantity++;

    }

    saveCart();

    displayCart();

}

// =====================================
// DECREASE QUANTITY
// =====================================

function decreaseQuantity(id) {

    const item =
    cart.find(item =>
        item.id === id
    );

    if(item && item.quantity > 1) {

        item.quantity--;

    }

    saveCart();

    displayCart();

}

// =====================================
// DISPLAY CART
// =====================================

function displayCart() {

    const cartContainer =
    document.querySelector(".cart-container");

    if(!cartContainer) return;

    cartContainer.innerHTML = "";

    if(cart.length === 0) {

        cartContainer.innerHTML = `
            <h2>Your Cart Is Empty 🛒</h2>
        `;

        updateSummary();

        return;

    }

    cart.forEach(item => {

        cartContainer.innerHTML += `

        <div class="cart-item">

            <img
            src="${item.image}"
            alt="${item.name}">

            <div class="item-details">

                <h3>${item.name}</h3>

                <p>
                    ₹${item.price.toLocaleString()}
                </p>

            </div>

            <div class="quantity-controls">

                <button
                onclick="decreaseQuantity(${item.id})">
                    -
                </button>

                <span>
                    ${item.quantity}
                </span>

                <button
                onclick="increaseQuantity(${item.id})">
                    +
                </button>

            </div>

            <div class="item-total">

                ₹${(
                    item.price *
                    item.quantity
                ).toLocaleString()}

            </div>

            <button
            class="remove-btn"
            onclick="removeFromCart(${item.id})">

                Remove

            </button>

        </div>

        `;

    });

    updateSummary();

}

// =====================================
// UPDATE ORDER SUMMARY
// =====================================

function updateSummary() {

    const subtotalElement =
    document.getElementById("subtotal");

    const shippingElement =
    document.getElementById("shipping");

    const gstElement =
    document.getElementById("gst");

    const totalElement =
    document.getElementById("total");

    if(
        !subtotalElement ||
        !shippingElement ||
        !gstElement ||
        !totalElement
    ) return;

    let subtotal = 0;

    cart.forEach(item => {

        subtotal +=
        item.price *
        item.quantity;

    });

    const shipping =
    cart.length > 0 ? 199 : 0;

    const gst =
    Math.round(subtotal * 0.18);

    const total =
    subtotal + shipping + gst;

    subtotalElement.textContent =
    `₹${subtotal.toLocaleString()}`;

    shippingElement.textContent =
    `₹${shipping.toLocaleString()}`;

    gstElement.textContent =
    `₹${gst.toLocaleString()}`;

    totalElement.textContent =
    `₹${total.toLocaleString()}`;

}

// =====================================
// CHECKOUT
// =====================================

function checkout() {

    if(cart.length === 0) {

        alert(
            "Your cart is empty!"
        );

        return;

    }

    alert(
        "🎉 Order Placed Successfully!"
    );

    cart = [];

    saveCart();

    displayCart();

}

// =====================================
// COUPON SYSTEM
// =====================================

function applyCoupon() {

    const couponInput =
    document.getElementById("couponCode");

    if(!couponInput) return;

    const code =
    couponInput.value.trim();

    if(code === "GAME10") {

        alert(
            "🎉 10% Discount Applied!"
        );

    }
    else {

        alert(
            "Invalid Coupon Code!"
        );

    }

}

// =====================================
// PAGE LOAD
// =====================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        displayCart();

        const checkoutButton =
        document.querySelector(
            ".checkout-btn"
        );

        if(checkoutButton) {

            checkoutButton.addEventListener(
                "click",
                checkout
            );

        }

    }
);