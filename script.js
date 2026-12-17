
const products = [
    {
        id: 1,
        name: "iPhone 16 Pro Max",
        brand: "Apple",
        price: 129900,
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500"
    },
    {
        id: 2,
        name: "Samsung Galaxy S25",
        brand: "Samsung",
        price: 89999,
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500"
    },
    {
        id: 3,
        name: "OnePlus 13",
        brand: "OnePlus",
        price: 69999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    },
    {
        id: 4,
        name: "Google Pixel 9 Pro",
        brand: "Google",
        price: 99999,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500"
    },
    {
        id: 5,
        name: "iPhone 15",
        brand: "Apple",
        price: 59900,
        image: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=500"
    },
    {
        id: 6,
        name: "Samsung Galaxy S24",
        brand: "Samsung",
        price: 74999,
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500"
    },
    {
        id: 7,
        name: "OnePlus 12",
        brand: "OnePlus",
        price: 54999,
        image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=500"
    },
    {
        id: 8,
        name: "Google Pixel 8",
        brand: "Google",
        price: 49999,
        image: "https://images.unsplash.com/photo-1598327106026-d9521da673d1?w=500"
    }
];

let cart = [];

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartOverlay = document.getElementById("cartOverlay");
const toast = document.getElementById("toast");

// Display Products
function displayProducts(items) {
    productGrid.innerHTML = "";

    if (items.length === 0) {
        productGrid.innerHTML =
            "<p>No products found!</p>";
        return;
    }

    items.forEach(product => {
        productGrid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">

                <span class="brand">${product.brand}</span>

                <h3>${product.name}</h3>

                <p class="price">
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <button class="add-btn"
                    onclick="addToCart(${product.id})">
                    + Add to Cart
                </button>
            </div>
        `;
    });
}

// Add to Cart
function addToCart(id) {
    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    showToast("Product added to cart!");
}

// Update Cart
function updateCart() {
    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    cartCount.textContent = count;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            "<p style='padding:25px 0;color:gray'>Your cart is empty!</p>";
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price.toLocaleString("en-IN")}
                    × ${item.quantity}</p>
                </div>

                <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </div>
        `;
    });

    cartTotal.textContent =
        "₹" + total.toLocaleString("en-IN");
}

// Remove Product
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
    showToast("Product removed!");
}

// Search Products
document.getElementById("searchInput")
.addEventListener("input", filterProducts);

// Category Filter
document.getElementById("categoryFilter")
.addEventListener("change", filterProducts);

function filterProducts() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const category = document.getElementById("categoryFilter")
        .value;

    const filtered = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.brand.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || product.brand === category;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}

// Open Cart
document.getElementById("cartBtn")
.addEventListener("click", () => {
    cartOverlay.classList.add("active");
});

// Close Cart
document.getElementById("closeCart")
.addEventListener("click", () => {
    cartOverlay.classList.remove("active");
});

// Close by clicking outside
cartOverlay.addEventListener("click", event => {
    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("active");
    }
});

// Theme Toggle
document.getElementById("themeBtn")
.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    document.getElementById("themeBtn").textContent =
        isLight ? "🌙" : "☀️";
});

// Mobile Menu
document.getElementById("menuBtn")
.addEventListener("click", () => {
    document.getElementById("navLinks")
        .classList.toggle("open");
});

// Close Mobile Menu on Link Click
document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks")
            .classList.remove("open");
    });
});

// Toast Message
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// Demo Checkout
document.getElementById("checkoutBtn")
.addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
    }

    alert("Demo checkout! Online payment is not connected yet.");
});

// Initial Display
displayProducts(products);
updateCart();

// Scroll Reveal Animation

const revealSections = document.querySelectorAll(
    ".products-section, .about-section, .contact-section, .benefits"
);

revealSections.forEach(section => {
    section.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealSections.forEach(section => {
    observer.observe(section);
});
