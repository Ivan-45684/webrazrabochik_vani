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
<<<<<<< HEAD
    { name: "To-Do List", description: "Менеджер задач", reference: "Ссылка 1", url: "https://webaim.org/resources/contrastchecker/" },
    { name: "Калькулятор", description: "<b>Логика на JS</b>, обработка событий", reference: "Ссылка 2", url: "https://developer.mozilla.org/ru/"},
    { name: "Expense Tracker", description: "Приложение для учёта личных расходов.", reference: "Ссылка 3", url: "https://www.figma.com/"}
=======
    { name: "To-Do List", description: "Менеджер задач" },
    { name: "Калькулятор", description: "<b>Логика на JS</b>, обработка событий"},
    { name: "Expense Tracker", description: "Приложение для учёта личных расходов."}
>>>>>>> 0bf0d91e186ec513181940a110d87e9e75195c24
];

if (proektus.length === 0) {
    const poka = document.createElement("li");
    poka.textContent = "Проекты пока отсутствуют";
    works.append(poka);
}


for (const proekt of proektus) {
    const note = document.createElement("li");
    const title = document.createElement("strong");
<<<<<<< HEAD
    const link = document.createElement("a");

    title.textContent = proekt.name;
    link.textContent = proekt.reference;
    link.href = proekt.url;
    note.append(title, `: ${proekt.description} - `, link);

=======

    title.textContent = proekt.name;
    note.append(title, `: ${proekt.description} `);
>>>>>>> 0bf0d91e186ec513181940a110d87e9e75195c24
    works.append(note);
}
