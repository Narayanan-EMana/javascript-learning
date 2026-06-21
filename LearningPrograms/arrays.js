let animals = new Array();

animals.push("Elephant", "Cow", "Dog", function run(){console.log("Running")});

console.log(animals);

let birds = ["Kuyil"];
console.log(birds.push("parrot", "crow"));

console.log(birds);

console.log(birds[1]);

animals[3]();


let numbers = new Array();
let i =0;
while(i<100){
    numbers.push(i+1)
    i++;
}

console.log(numbers);

console.log(numbers.length);

console.log("Printing the numbers one by one");

// for(let num of numbers){
//     console.log(num)
// }

for(let key in numbers){
    console.log(numbers[key])
}