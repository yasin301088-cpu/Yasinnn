const products = [
    {
        id: 1,
        name: "رژ لب مخملی",
        category: "لب",
        brand: "Rose Beauty",
        price: 485000,
        volume: "4 گرم",
        description: "رژ لب با بافت نرم و جلوه مخملی، مناسب استفاده روزانه.",
        details: "پوشش یکدست، بافت سبک و رنگ‌بندی جذاب.",
        usage: "روی لب تمیز به‌آرامی استفاده کنید.",
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800"
    },
    {
        id: 2,
        name: "کرم پودر طبیعی",
        category: "صورت",
        brand: "Beauty Glow",
        price: 790000,
        volume: "30 میلی‌لیتر",
        description: "کرم پودر با پوشش طبیعی برای آرایش روزانه.",
        details: "بافت روان و پخش آسان روی پوست.",
        usage: "مقدار کمی از محصول را روی صورت پخش کنید.",
        image: "https://images.unsplash.com/photo-1631214540242-6c0f8c7f4c8b?w=800"
    },
    {
        id: 3,
        name: "ریمل حجم‌دهنده",
        category: "چشم",
        brand: "Lash Pro",
        price: 395000,
        volume: "10 میلی‌لیتر",
        description: "ریمل مناسب آرایش چشم با جلوه پررنگ.",
        details: "برس کاربردی برای پوشش مژه‌ها.",
        usage: "از ریشه مژه به سمت نوک آن بکشید.",
        image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=800"
    }
];

const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

const product = products.find(item => item.id === productId);
const container = document.getElementById("productDetail");

if (product) {
    container.innerHTML = `
        <div class="detail-image">
            <img src="${product.image}" alt="${product.name}">
        </div>

        <div class="detail-info">
            <span>${product.category}</span>
            <h1>${product.name}</h1>
            <p><strong>برند:</strong> ${product.brand}</p>
            <p><strong>حجم:</strong> ${product.volume}</p>
            <h2>${product.price.toLocaleString("fa-IR")} تومان</h2>

            <h3>توضیحات محصول</h3>
            <p>${product.description}</p>

            <h3>مشخصات</h3>
            <p>${product.details}</p>

            <h3>روش استفاده</h3>
            <p>${product.usage}</p>

            <button onclick="addProductToCart()">
                افزودن به سبد خرید
            </button>
        </div>
    `;
} else {
    container.innerHTML = "<h2>محصول مورد نظر پیدا نشد!</h2>";
}

function addProductToCart() {
    let cart = JSON.parse(localStorage.getItem("roseCart")) || [];
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    localStorage.setItem("roseCart", JSON.stringify(cart));
    alert("محصول به سبد خرید اضافه شد.");
}