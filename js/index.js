// const amp = document.getElementById("box");
// const colors = ["red", "yellow", "blue", "green", "purple", "orange"];
// let index = 0;

// amp.addEventListener("mouseover", ()=>{
//     time = setInterval(() =>{
//         amp.style.backgroundColor = colors[index];
//         amp.textContent = "mouseOut";
//         amp.style.boxShadow = `0 0 20px ${colors[index]}`;
//         index = (index + 1) % colors.length;
//     }, 500);
// });
// amp.addEventListener("mouseout", () =>{
//     clearInterval(time);
//     amp.style.backgroundColor = "";
//     amp.style.boxShadow = "";
//     amp.textContent = "yeah";
// });
// amp.textContent = "hover";
// amp.style.textAlign = "center";
// amp.style.alignContent = "center";

// const colors = ["red", "white", "yellow", "pink"]

//finding the length 
// console.log(colors.length)

// use to add item from the end (opposite of .unshitf)
// colors.push("blue")
// console.log(colors)

// use to remove the last item(opposit of shift)
// colors.pop();
// console.log(colors)

// is used when u want to do something with each items one oen
// const names = ["emeka", "obi", "ada", "ewu"]
// names.forEach((name) => {
//     console.log(`hello ${name}`)
// })



// const products = [
//   { name: "Phone", active: true },
//   { name: "Laptop", active: false },
//   { name: "speaker", active: false },
//   { name: "Headset", active: true },
//   { name: "mic", active: true },
//   { name: "wifi", active: true },
// ];

// const available = products.filter(product => product.active);
// console.log(available);

const products = [
    "iPhone",
    "Samsung",
    "Laptop",
    "Headset",
    "Keyboard",
    "Mouse",
    "earpod",
    "speaker",
    "batrry",
    "cord",
    "printer",
    "mic",
];

const search = document.getElementById("search");
const results = document.getElementById("results");

// Function to display products
function displayProducts(items) {
    results.innerHTML = "";

    items.forEach(item => {
        results.innerHTML += `<p>${item}</p>`;
    });
}

// Show all products when the page loads
displayProducts(products);

// Filter as the user types
search.addEventListener("input", function () {
    const searchValue = search.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.toLowerCase().includes(searchValue)
    );

    displayProducts(filteredProducts);
});
let dis = (products)
