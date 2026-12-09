
const lamp = document.getElementById("lamp");
const lampBtn = document.getElementById("lampBtn");
const lampGlow = document.getElementById("lampGlow");

const loginForm = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const message = document.getElementById("message");

const themeBtn = document.getElementById("themeBtn");

// 1. Увімкнення та вимкнення лампи

function toggleLamp() {
    document.body.classList.toggle("lamp-on");

    const isOn = document.body.classList.contains("lamp-on");

    lampBtn.textContent = isOn
        ? "💡 Вимкнути лампу"
        : "💡 Увімкнути лампу";
}

lampBtn.addEventListener("click", toggleLamp);
lamp.addEventListener("click", toggleLamp);

// 2. Реакція лампи на рух курсора

lamp.addEventListener("mouseenter", () => {
    if (!document.body.classList.contains("lamp-on")) {
        lampGlow.style.opacity = "0.4";
    }
});

lamp.addEventListener("mouseleave", () => {
    if (!document.body.classList.contains("lamp-on")) {
        lampGlow.style.opacity = "0";
    }
});

// 3. Перемикання світлої та темної теми

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeBtn.textContent = isLight
        ? "🌙 Темна тема"
        : "☀️ Світла тема";
});

// 4. Обробка форми входу

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = username.value.trim();
    const pass = password.value;

    if (name === "") {
        message.textContent = "Введи своє ім'я!";
        username.focus();
        return;
    }

    if (pass === "") {
        message.textContent = "Введи пароль!";
        password.focus();
        return;
    }

    message.textContent =
        `Вітаємо, ${name}! Ти успішно увійшов у систему.`;

    loginForm.reset();
});

// 5. Прибираємо повідомлення під час введення

username.addEventListener("input", () => {
    message.textContent = "";
});

password.addEventListener("input", () => {
    message.textContent = "";
});
