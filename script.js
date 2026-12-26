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



const projectData = [
    { name: "To-Do List", description: "Менеджер задач", reference: "Сайт №1", url: "https://webaim.org/resources/contrastchecker/" },
    { name: "Калькулятор", description: "Обработка событий", reference: "Сайт №2", url: "" },
    { name: "Expense Tracker", description: "Приложение для учёта личных расходов", reference: "Сайт №3", url: "https://www.figma.com/" }
];

function renderProjectList(projects) {

    if (projects.length === 0) {
        const poka = document.createElement("li");
        poka.textContent = "Проекты пока отсутствуют";
        works.append(poka);
    }

    for (const proekt of projects) {
        const note = document.createElement("li");
        const title = document.createElement("strong");
        title.textContent = proekt.name;
        note.append(title, `: ${proekt.description} `);
        if (proekt.url) {
            const link = document.createElement("a");
            link.textContent = proekt.reference;
            link.href = proekt.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            note.append(link);
        }
        works.append(note);
    }
}
renderProjectList(projectData);