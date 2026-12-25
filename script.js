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
    { name: "To-Do List", description: "Менеджер задач", reference: "Сайт №1", url: "https://webaim.org/resources/contrastchecker/" },
    { name: "Калькулятор", description: "Обработка событий", reference: "Сайт №2" },
    { name: "Expense Tracker", description: "Приложение для учёта личных расходов.", reference: "Сайт №3", url: "https://www.figma.com/"}
];

if (proektus.length === 0) {
    const poka = document.createElement("li");
    poka.textContent = "Проекты пока отсутствуют";
    works.append(poka);
}

for (const proekt of proektus) {
    
    const note = document.createElement("li");
    const title = document.createElement("strong");

    if (proekt.url) {
        
        const link = document.createElement("a");

        title.textContent = proekt.name;
        link.textContent = proekt.reference;
        link.setAttribute("href", proekt.url);
        link.href = proekt.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        note.append(title, `: ${proekt.description} - `, link);

    } else if (proekt.url === undefined) {

        title.textContent = proekt.name;
        note.append(title, `: ${proekt.description} `);

    }

    works.append(note);
}