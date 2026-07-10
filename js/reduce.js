const numbers = document.getElementById("numbers");
const calculate = document.getElementById("calculate");
const result = document.getElementById("result");

calculate.addEventListener("click", () => {

    // Get what the user typed
    const values = numbers.value.split(",");

    // Convert strings to numbers
    const convertedNumbers = values.map(value => Number(value));

    // Add all the numbers together
    const total = convertedNumbers.reduce((sum, number) => {
        return sum + number;
    }, 0);

    result.textContent = `Total = ${total}`;

});