const button = document.getElementById("myButton");
const message = document.getElementById("message");

button.addEventListener("click", function () {
    message.textContent = "🎉 سلام غزال! اولین کد جاوااسکریپتت کار کرد"
});

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "☀ حالت روشن";
    } else {
        themeButton.textContent = "🌙 حالت تاریک";
    }
});