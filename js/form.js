const form = document.getElementById("form");
const email = document.getElementById("email")
const name = document.getElementById("fullname");
const phoneNumber = document.getElementById("phone");
const userName = document.getElementById("userName");
const password = document.getElementById("password");
const age = document.getElementById("age");

form.addEventListener("submit", function(e){
    e.preventDefault();

    let formData = ({
        name: name.value,
        email: email.value,
        phoneNumber: phoneNumber.value,
        userName: userName.value,
        password: password.value,
        age: age.value
    })
    console.log(formData)
    form.reset()
})



















// FormData.addEventLister("submit", function(e){
//     e.preventDefault();
//     let formData = {
//         email:
//     }
// })