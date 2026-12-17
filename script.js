
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function () {
    navigation.classList.toggle("show");
});

document.querySelectorAll("#navigation a").forEach(function (link) {
    link.addEventListener("click", function () {
        navigation.classList.remove("show");
    });
});

document.getElementById("year").textContent =
    new Date().getFullYear();

console.log("NOVA Technology Portfolio is running!");
