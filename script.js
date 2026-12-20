// ===============================
// RoseBeauty - Products
// ===============================

const products = [
    {
        id: 1,
        name: "رژ لب مخملی",
        category: "لب",
        price: 485000,
        description: "رژ لب با جلوه مخملی و رنگ جذاب، مناسب استفاده روزانه.",
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600"
    },
    {
        id: 2,
        name: "کرم پودر طبیعی",
        category: "صورت",
        price: 790000,
        description: "کرم پودر با پوشش قابل تنظیم و جلوه طبیعی.",
        image: "https://images.unsplash.com/photo-1631214540242-6c0f8c7f4c8b?w=600"
    },
    {
        id: 3,
        name: "ریمل حجم دهنده",
        category: "چشم",
        price: 395000,
        description: "ریمل برای ایجاد جلوه پرتر و مرتب‌تر مژه‌ها.",
        image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=600"
    },
    {
        id: 4,
        name: "سرم آبرسان پوست",
        category: "پوست",
        price: 920000,
        description: "سرم مراقبت از پوست برای کمک به حفظ رطوبت.",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600"
    },
    {
        id: 5,
        name: "رژگونه هلویی",
        category: "صورت",
        price: 520000,
        description: "رژگونه با رنگ ملایم برای آرایش طبیعی.",
        image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=600"
    },
    {
        id: 6,
        name: "پالت سایه نود",
        category: "چشم",
        price: 1150000,
        description: "پالت سایه با رنگ‌های متنوع و کاربردی.",
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600"
    },
    {
        id: 7,
        name: "ضد آفتاب روزانه",
        category: "پوست",
        price: 680000,
        description: "محصول مراقبت روزانه در برابر نور خورشید.",
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600"
    },
    {
        id: 8,
        name: "بالم لب",
        category: "لب",
        price: 265000,
        description: "بالم لب برای کمک به نرم و مرطوب ماندن لب‌ها.",
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600"
    }
];

let cart = JSON.parse(localStorage.getItem("roseCart")) || [];
let selectedProduct = null;

const productGrid = document.getElementById("productGrid");

// ===============================
// Show Products
// ===============================

function showProducts(list) {
    productGrid.innerHTML = "";

    list.forEach(product => {
        productGrid.innerHTML += `
            <div class="product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onclick="openProduct(${product.id})"
                >

                <div class="product-info">

                    <h3 onclick="openProduct(${product.id})"
                        style="cursor:pointer">
                        ${product.name}
                    </h3>

                    <p>
                        ${product.price.toLocaleString("fa-IR")} تومان
                    </p>

                    <button onclick="addToCart(${product.id})">
                        افزودن به سبد خرید
                    </button>

                </div>
            </div>
        `;
    });

    if (list.length === 0) {
        productGrid.innerHTML = "<p>محصولی پیدا نشد.</p>";
    }
}

// ===============================
// Open Product Page
// ===============================

function openProduct(id) {
    window.location.href = `product.html?id=${id}`;
}

// ===============================
// Add To Cart
// ===============================

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const item = cart.find(p => p.id === id);

    if (!product) return;

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCart();
}

// ===============================
// Save Cart
// ===============================

function saveCart() {
    localStorage.setItem("roseCart", JSON.stringify(cart));
}

// ===============================
// Update Cart
// ===============================

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const totalPrice = document.getElementById("totalPrice");

    if (!cartItems || !cartCount || !totalPrice) return;

    cartCount.textContent =
        cart.reduce((sum, item) => sum + item.quantity, 0);

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <span>${item.name}</span>

                <span>${item.quantity} عدد</span>

                <button onclick="removeFromCart(${item.id})">
                    حذف
                </button>

            </div>
        `;
    });

    totalPrice.textContent =
        total.toLocaleString("fa-IR");
}

// ===============================
// Remove From Cart
// ===============================

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    updateCart();
}

// ===============================
// Toggle Cart
// ===============================

function toggleCart() {
    document.getElementById("cartOverlay")
        .classList.toggle("active");
}

// ===============================
// Product Modal
// ===============================

function showDetails(id) {
    selectedProduct = products.find(p => p.id === id);

    if (!selectedProduct) return;

    document.getElementById("detailImage").src =
        selectedProduct.image;

    document.getElementById("detailName").textContent =
        selectedProduct.name;

    document.getElementById("detailDescription").textContent =
        selectedProduct.description;

    document.getElementById("detailPrice").textContent =
        selectedProduct.price.toLocaleString("fa-IR") + " تومان";

    document.getElementById("productModal")
        .classList.add("active");
}

function closeModal() {
    document.getElementById("productModal")
        .classList.remove("active");
}

const detailAdd = document.getElementById("detailAdd");

if (detailAdd) {
    detailAdd.addEventListener("click", () => {
        if (selectedProduct) {
            addToCart(selectedProduct.id);
            closeModal();
        }
    });
}

// ===============================
// Checkout
// ===============================

function checkout() {
    if (cart.length === 0) {
        alert("سبد خرید شما خالی است!");
        return;
    }

    alert("این نسخه نمایشی است. برای ثبت سفارش واقعی باید سیستم سفارش‌گیری اضافه شود.");
}

// ===============================
// Search / Category / Sort
// ===============================

function filterProducts() {
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortFilter = document.getElementById("sortFilter");

    const search = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const sort = sortFilter.value;

    let result = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(search);

        const matchesCategory =
            category === "all" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
        result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        result.sort((a, b) => b.price - a.price);
    }

    showProducts(result);
}

// ===============================
// Event Listeners
// ===============================

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterProducts);
}

if (sortFilter) {
    sortFilter.addEventListener("change", filterProducts);
}

// ===============================
// Start Website
// ===============================

showProducts(products);
updateCart();