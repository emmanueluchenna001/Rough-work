const amount = document.getElementById("amount");
const convert = document.getElementById("convert");
const result = document.getElementById("result");

convert.addEventListener("click", () => {

    result.innerHTML = "";

    // Get what the user typed
    const values = amount.value.split(",");

    // Convert each value to Naira
    const converted = values.map(value => Number(value) * 1600);

    // Display the results
    converted.forEach(item => {
        result.innerHTML += `<p>₦${item}</p>`;
    });

}); 