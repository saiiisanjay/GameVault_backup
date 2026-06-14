// =====================================
// GAMEVAULT PRODUCTS.JS
// =====================================

// Product Database

const products = [
{
    id: 1,
    name: "HyperX Cloud III",
    category: "Headsets",
    price: 7999,
    image: "https://placehold.co/300x220/0F172A/06B6D4?text=HyperX+Cloud+III"
},
{
    id: 2,
    name: "Logitech G Pro X",
    category: "Headsets",
    price: 9499,
    image: "https://placehold.co/300x220/0F172A/06B6D4?text=Logitech+G+Pro+X"
},
{
    id: 3,
    name: "SteelSeries Apex Pro",
    category: "Keyboards",
    price: 12999,
    image: "https://placehold.co/300x220/0F172A/06B6D4?text=SteelSeries+Apex+Pro"
},
{
    id: 4,
    name: "Razer BlackWidow V4",
    category: "Keyboards",
    price: 11499,
    image: "https://placehold.co/300x220/0F172A/06B6D4?text=Razer+BlackWidow+V4"
},
{
    id: 5,
    name: "Razer DeathAdder V3",
    category: "Mice",
    price: 4999,
    image: "https://placehold.co/300x220/0F172A/06B6D4?text=DeathAdder+V3"
},
{
    id: 6,
    name: "Logitech G502 X",
    category: "Mice",
    price: 5999,
    image: "https://placehold.co/300x220/0F172A/06B6D4?text=Logitech+G502+X"
},
{
    id: 7,
    name: "PS5 DualSense",
    category: "Controllers",
    price: 5499,
    image: "https://placehold.co/300x220/0F172A/06B6D4?text=PS5+DualSense"
},
{
    id: 8,
    name: "Xbox Wireless Controller",
    category: "Controllers",
    price: 5299,
    image: "https://placehold.co/300x220/0F172A/06B6D4?text=Xbox+Controller"
},
{
    id: 9,
    name: "Secretlab Titan Evo",
    category: "Chairs",
    price: 45999,
    image: "https://placehold.co/300x220/0F172A/06B6D4?text=Titan+Evo"
},
{
    id: 10,
    name: "Corsair TC100",
    category: "Chairs",
    price: 22999,
    image: "https://placehold.co/300x220/0F172A/06B6D4?text=Corsair+TC100"
},
{
    id: 11,
    name: "ASUS ROG Swift",
    category: "Monitors",
    price: 39999,
    image: "https://placehold.co/300x220/0F172A/06B6D4?text=ASUS+ROG+Swift"
},
{
    id: 12,
    name: "Samsung Odyssey G5",
    category: "Monitors",
    price: 28999,
    image: "https://placehold.co/300x220/0F172A/06B6D4?text=Odyssey+G5"
}
];

// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts(productList) {

    const container =
    document.querySelector(".products-container");

    if (!container) return;

    container.innerHTML = "";

    productList.forEach(product => {

        container.innerHTML += `
        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p class="price">
                ₹${product.price.toLocaleString()}
            </p>

            <p>${product.category}</p>

            <button onclick="viewProduct(${product.id})">
                View Details
            </button>

        </div>
        `;

    });

}

// =====================================
// SEARCH PRODUCTS
// =====================================

function searchProducts() {

    const searchInput =
    document.getElementById("searchInput");

    if (!searchInput) return;

    searchInput.addEventListener("keyup", () => {

        const searchText =
        searchInput.value.toLowerCase();

        const filteredProducts =
        products.filter(product =>
            product.name
            .toLowerCase()
            .includes(searchText)
        );

        displayProducts(filteredProducts);

    });

}

// =====================================
// FILTER PRODUCTS
// =====================================

function filterProducts(category) {

    if(category === "All") {

        displayProducts(products);
        return;

    }

    const filteredProducts =
    products.filter(product =>
        product.category === category
    );

    displayProducts(filteredProducts);

}

// =====================================
// PRODUCT DETAILS
// =====================================

function viewProduct(id) {

    const selectedProduct =
    products.find(product =>
        product.id === id
    );

    localStorage.setItem(
        "selectedProduct",
        JSON.stringify(selectedProduct)
    );

    window.location.href =
    "product-details.html";

}

// =====================================
// FILTER BUTTONS
// =====================================

function initializeFilters() {

    const buttons =
    document.querySelectorAll(
        ".filter-section button"
    );

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            const category =
            button.textContent.trim();

            filterProducts(category);

        });

    });

}

// =====================================
// PAGE INITIALIZATION
// =====================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        displayProducts(products);

        searchProducts();

        initializeFilters();

    }
);