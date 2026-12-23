const button = document.querySelector("#changetext");
const subtitle = document.querySelector("#subtitle");
const themeButton = document.querySelector("#newfon");


button.addEventListener("click", function () {

    if (subtitle.textContent === "Junior Frontend-разработчик") {
        subtitle.textContent = "Я Backend-разработчик";
    } else {
        subtitle.textContent = "Junior Frontend-разработчик";
    }
});

const savedTheme = localStorage.getItem("FonStranica");

if (savedTheme === "dark") {
    document.body.classList.add("darktheme");
}

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("darktheme");
    const atNight = document.body.classList.contains("darktheme");
    localStorage.setItem("FonStranica", atNight ? "dark" : "light");
});


const works = document.querySelector(".work");

const proektus = [
    { name: "To-Do List", description: "менеджер задач" },
    { name: "Калькулятор", description: "Логика на JS, обработка событий" }
];

let i = 0;

for (const plans of proektus) {
    
    const note = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = plans.name;
    note.append(title, `: ${plans.description}`);
    works.append(note);
}