/* =====================
   HIỆU ỨNG TUYẾT RƠI
===================== */

function createSnowflakes() {
    const snowContainer = document.getElementById('snow-background');
    if (!snowContainer) return;

    for (let i = 0; i < 8; i++) {
        const snowflake = document.createElement("div");
        snowflake.classList.add("snowflake");
        snowflake.innerHTML = "❄";

        snowflake.style.left = Math.random() * 100 + "vw";
        snowflake.style.fontSize = (Math.random() * 1.2 + 0.5) + "em";
        snowflake.style.animationDuration = (Math.random() * 4 + 4) + "s";
        snowflake.style.animationDelay = Math.random() * 2 + "s";
        snowflake.style.opacity = Math.random();

        snowContainer.appendChild(snowflake);

        snowflake.addEventListener("animationend", () => snowflake.remove());
    }
}

setInterval(createSnowflakes, 150);
createSnowflakes();



/* =====================
   GIỎ HÀNG (code gốc)
===================== */

let cart = [];

function updateCartUI() {
    const cartItems = document.querySelector(".cart-items");
    const totalAmount = document.getElementById("total-amount");

    cartItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `<p class="empty-cart-message">Giỏ hàng trống</p>`;
        totalAmount.textContent = 0;
        return;
    }

    cart.forEach(item => {
        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} VNĐ</div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn increase" data-id="${item.id}">+</button>
            </div>
            <button class="remove-item" data-id="${item.id}">Xóa</button>
        `;

        cartItems.appendChild(div);
    });

    totalAmount.textContent = total.toLocaleString();
}

// Xử lý click giỏ hàng
document.addEventListener("click", e => {
    // Thêm vào giỏ
    if (e.target.classList.contains("add-to-cart")) {
        let id = e.target.dataset.id;
        let name = e.target.dataset.name;
        let price = parseInt(e.target.dataset.price);

        let existing = cart.find(item => item.id == id);

        if (existing) existing.quantity++;
        else cart.push({ id, name, price, quantity: 1 });

        updateCartUI();
        showAddAlert(name);
    }

    // Tăng số lượng
    if (e.target.classList.contains("increase")) {
        let item = cart.find(i => i.id == e.target.dataset.id);
        item.quantity++;
        updateCartUI();
    }

    // Giảm số lượng
    if (e.target.classList.contains("decrease")) {
        let item = cart.find(i => i.id == e.target.dataset.id);
        if (item.quantity > 1) item.quantity--;
        updateCartUI();
    }

    // Xóa từng sản phẩm
    if (e.target.classList.contains("remove-item")) {
        cart = cart.filter(i => i.id != e.target.dataset.id);
        updateCartUI();
    }
});



/* =====================
   CHATBOT
===================== */

const chatbotBtn = document.getElementById("chatbotBtn");
const chatbotWindow = document.getElementById("chatbotWindow");
const chatbotClose = document.getElementById("chatbotClose");

chatbotBtn.onclick = () => chatbotWindow.style.display = "flex";
chatbotClose.onclick = () => chatbotWindow.style.display = "none";

const chatbotBody = document.getElementById("chatbotBody");
const chatbotInput = document.getElementById("chatbotInput");
const chatbotSend = document.getElementById("chatbotSend");

chatbotSend.onclick = sendMessage;
chatbotInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
});

function sendMessage() {
    let text = chatbotInput.value.trim();
    if (text === "") return;

    addMessage(text, "user");
    chatbotInput.value = "";

    setTimeout(() => {
        addMessage(botReply(text), "bot");
    }, 600);
}

function addMessage(msg, type) {
    let div = document.createElement("div");
    div.className = "chatbot-msg " + type;
    div.innerText = msg;
    chatbotBody.appendChild(div);
    chatbotBody.scrollTop = chatbotBody.scrollHeight;
}

function botReply(q) {
    q = q.toLowerCase();

    if (q.includes("giá") || q.includes("bao nhiêu")) 
        return "Bạn có thể xem giá sản phẩm ở mục 🛍️ Sản phẩm nhé!";

    if (q.includes("mua") || q.includes("đặt hàng"))
        return "Bạn chọn sản phẩm rồi nhấn 'Thêm vào giỏ' để đặt hàng nhé!";

    if (q.includes("liên hệ"))
        return "Bạn có thể liên hệ qua mục 📞 Liên hệ cuối trang nha!";

    if (q.includes("chương trình"))
        return "Chương trình gây quỹ 'Mùa Giáng Sinh Của Em' giúp đỡ trẻ em khó khăn ❤️";

    return "Mình chưa hiểu ý bạn 🥺 bạn hỏi lại nha!";
}



/* ===========================
    POPUP THÔNG BÁO
=========================== */

// Popup thêm vào giỏ
function showAddAlert(productName) {
    const alertBox = document.getElementById("addCartAlert");
    alertBox.textContent = `🛒 Đã thêm "${productName}" vào giỏ!`;
    alertBox.style.display = "block";

    setTimeout(() => {
        alertBox.style.display = "none";
    }, 2000);
}

// Popup đặt hàng
function showOrderAlert() {
    const alertBox = document.getElementById("orderAlert");
    alertBox.textContent = "🎉 Đặt hàng thành công! Chúng tôi sẽ liên hệ sớm nhất.";
    alertBox.style.display = "block";

    setTimeout(() => {
        alertBox.style.display = "none";
    }, 2500);
}



/* ===========================
    ĐẶT HÀNG – XOÁ GIỎ
=========================== */

document.querySelector(".checkout-btn").addEventListener("click", function () {

    if (cart.length === 0) {
        showAddAlert("❌ Giỏ hàng trống!");
        return;
    }

    // Ẩn popup thêm giỏ nếu đang hiện
    document.getElementById("addCartAlert").style.display = "none";

    // Xóa giỏ
    cart = [];
    updateCartUI();

    // Hiện thông báo đặt hàng
    showOrderAlert();
});
