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
    // { name: "To-Do List", description: "Менеджер задач", repository: "https://github.com/Ivan-45684/webrazrabochik_vani" },
    // { name: "Калькулятор", description: "<b>Логика на JS</b>, обработка событий", repository: "https://github.com/Ivan-45684/webrazrabochik_vani"},
    // { name: "Expense Tracker", description: "Приложение для учёта личных расходов.", repository: "https://github.com/Ivan-45684/webrazrabochik_vani"}
];

if (proektus.length === 0) {
    const poka = document.createElement("li");
    poka.textContent = "Проекты пока отсутствуют";
    works.append(poka);
}


for (const proekt of proektus) {
    const note = document.createElement("li");
    const title = document.createElement("strong");
    const adress = document.createElement("a");

    title.textContent = proekt.name;
    adress.textContent = proekt.repository;
    note.append(title, `: ${proekt.description}____`, adress );
    works.append(note);

}
