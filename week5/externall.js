
// accessing html elements using the .querySelector()
let firstHeading = document.querySelector(".card-header");
console.log(firstHeading);

let cardDescp = document.querySelector(".reading");
console.log(cardDescp);

//attaching event listeners to dom 
firstHeading.addEventListener("mouseover", () => {
    firstHeading.style.fontSize = "30px"; // to change the font size
    firstHeading.style.color = "blue";
    firstHeading.style.textDecoration = "underline"
});
firstHeading.addEventListener("mouseleave", () => {
    firstHeading.style.fontSize = "20px"; // to change the font size
    firstHeading.style.color = "black";
    firstHeading.style.textDecoration = "none"
});

// functions
// ways of declaring a function
// 1 using a function key word
// function greet() {
//      let userProfile = {
//         age:23,
//         color:"black",
//         nationality:"nigerian",
//         Name:"Daniel"
//      };
//      alert(`Name: ${userProfile.Name} - Age: ${userProfile.age} - Nationality: ${userProfile.nationality}`)
// };
// greet(); // how to call a function

// Function that accepts parameters
function greetUser(message, name) {
    return(message-name);
};
greetUser(console.log(40, 50));

//declaring a function as a variable arrow function
const  callData = () => {
    console.log("Arrow Function")
};
callData();

//create a fctn that gets users name and greet them according to their name and location
let buttonAction = document.getElementById("click");

//write a fctn to retrievs users name
function checkUser() {
    let nameDictate = prompt("enter your name");
    if (!nameDictate) {
        alert("User closed interface")
    }else{
        alert(`Good afternoon, ${nameDictate}`)
    }
};

buttonAction.addEventListener("click", checkUser)

//creating elements in js
firstHeading.textContent = "this is a new cards"

