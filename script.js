const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {

    if (document.body.getAttribute("data-theme") === "dark") {
        document.body.setAttribute("data-theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    } else {
        document.body.setAttribute("data-theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    }

});