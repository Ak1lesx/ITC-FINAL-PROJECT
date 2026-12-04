// Remember the light/dark choice across all pages
var box = document.getElementById("theme-toggle");

if (box) {
    box.checked = localStorage.getItem("theme") === "light";

    box.addEventListener("change", function() {
        localStorage.setItem("theme", box.checked ? "light" : "dark");
    });
}