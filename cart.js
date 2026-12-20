let cart = JSON.parse(localStorage.getItem("roseCart")) || [];

function saveCart() {
    localStorage.setItem("roseCart", JSON.stringify(cart));
}

// نمایش محصولات سبد خرید
function showCart() {
    const list = document.getElementById("cartList");
    const totalElement = document.getElementById("cartTotal");

    list.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        list.innerHTML = "<p>سبد خرید شما خالی است.</p>";
        totalElement.textContent = "۰ تومان";
        return;
    }

    cart.forEach(item => {
        total += item.price * item.quantity;

        list.innerHTML += `
            <div class="cart-product">
                <div>
                    <h3>${item.name}</h3>
                    <p>${item.price.toLocaleString("fa-IR")} تومان</p>
                </div>

                <div class="quantity-control">
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                </div>

                <button onclick="removeProduct(${item.id})">حذف</button>
            </div>
        `;
    });

    totalElement.textContent =
        total.toLocaleString("fa-IR") + " تومان";
}

// افزایش و کاهش تعداد
function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();
    showCart();
}

// حذف محصول
function removeProduct(id) {
    cart = cart.filter(product => product.id !== id);

    saveCart();
    showCart();
}

// رفتن به صفحه ثبت سفارش
function goToCheckout() {
    if (cart.length === 0) {
        alert("سبد خرید شما خالی است!");
        return;
    }

    window.location.href = "checkout.html";
}

// اجرای اولیه
showCart();
