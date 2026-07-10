const students = document.getElementById("students");
const show = document.getElementById("show");
const result = document.getElementById("result");

show.addEventListener("click", () => {

    result.innerHTML = "";

    const names = students.value.split(",");

    names.forEach(name => {
        result.innerHTML += `<p>${name}</p>`;
    });

});