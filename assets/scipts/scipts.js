// ====== DOM Elements ======
const addressInput = document.getElementById("addressInput");
const addressResult = document.getElementById("addressResult");
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");
const specialScroll = document.getElementById("specialScroll");
const cartCountElem = document.getElementById("cartCount");

// Login modal elements
const loginEmail = document.getElementById("loginEmail");
const loginPass = document.getElementById("loginPass");
const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
const loginBtn = document.getElementById("loginBtn");

let cartCount = 0; // số lượng trong giỏ hàng

// ====== 1. Nhấn nút Send hiện địa chỉ ======
function sendAddress() {
    const address = addressInput.value.trim();
    if (address === "") {
        alert("Please enter your address!");
    } else {
        addressResult.textContent = `Your order will be delivered to: ${address}`;
    }
}

// ====== 2. Scroll Specialities ======
const scrollAmount = 150; // px scroll mỗi lần
leftBtn.addEventListener("click", () => {
    specialScroll.scrollBy({ left: -scrollAmount, behavior: "smooth" });
});
rightBtn.addEventListener("click", () => {
    specialScroll.scrollBy({ left: scrollAmount, behavior: "smooth" });
});

// ====== 3. Demo: tăng số lượng giỏ hàng khi click icon cart ======
cartCountElem.parentElement.addEventListener("click", () => {
    cartCount++;
    cartCountElem.textContent = cartCount;
});

// ====== 4. Login demo ======
function login() {
    const email = loginEmail.value.trim();
    const password = loginPass.value.trim();

    // Demo: tài khoản cố định
    const demoEmail = "admin@example.com";
    const demoPass = "123456";

    if(email === "" || password === "") {
        alert("Please fill in email and password!");
        return;
    }

    if(email === demoEmail && password === demoPass) {
        alert("Login successful ✅");
        loginModal.hide(); // đóng modal sau login
        // Có thể đổi text login thành tên user
        document.querySelector(".nav-link[href='#'] i.bi-person").parentElement.textContent = "Admin";
    } else {
        alert("Email or password is incorrect ❌");
    }
}

// ====== 5. Optional: log để test JS hoạt động ======
console.log("JS file loaded successfully ✅");
