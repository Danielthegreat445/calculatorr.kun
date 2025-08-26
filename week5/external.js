
// string data types
let myName = "chuks"; // using a double quote
let myCountry = 'nigeria'; // using a single quote 
let myState = `imo state`;// using a template literal
console.log(typeof(myName));
console.log(typeof(myCountry));
console.log(typeof(myState));

// nubers data types
let myAge = 78;
let newAge = 45.78;
console.log(typeof(myAge));
console.log(typeof(newAge));

// boolean data type
let greaterNumber = 55;
let lesserNumber = 17;
console.log(greaterNumber > lesserNumber);

// undefined data types
let digitalWorld;
console.log(digitalWorld);

// symbol data types
const id = Symbol("id");
console.log(id);

//using bigint
let largeNum = 78888888888888888888888888888888888888n;
console.log(largeNum);

//js arrays
//length :is used to return the num of items in an array
//console.log(`this array is ${myFood.length}`);
// let myArrays = ['Ronaldo', 'Ronaldinho', 'Messi'];
// console.log(myArrays)
let myFood = ['spaghetti', 'yam', 'potatoes'];
console.log(myFood);

// array push: used to add more items in an array
myFood.push('vegetables', 'indomie', 'meatpie')
console.log(myFood)

// array pop:used to remove the last item in an array