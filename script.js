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


const renderProjectList = function (projects) {

    if (projects.length === 0) {
        const poka = document.createElement("li");
        poka.textContent = "Проекты пока отсутствуют";
        works.append(poka);
        return works;
    }

    for (const proekt of projects) {
        const note = document.createElement("li");
        note.classList.add("formsCard");
        const title = document.createElement("h3");
        const characteristic = document.createElement("p");
        title.textContent = proekt.name;
        characteristic.textContent = proekt.description;
        note.append(title, characteristic);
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
};
renderProjectList(projectData);