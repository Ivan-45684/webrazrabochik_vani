const button = document.querySelector("#changetext");
const subtitle = document.querySelector("#subtitle");
const themeButton = document.querySelector("#newfon");

button.addEventListener("click", function () {

    if (subtitle.textContent === "Начинающий Frontend-разработчик") {
        subtitle.textContent = "Я Backend-разработчик";
    } else {
        subtitle.textContent = "Начинающий Frontend-разработчик";
    }
});

const savedTheme = localStorage.getItem("FonStranica");

if (savedTheme === "dark") {
    document.body.classList.add("darktheme");
}

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("darktheme");
    const atNight = document.body.classList.contains("darktheme"); 
    localStorage.setItem("FonStranica", atNight ? "dark" : "light");
});