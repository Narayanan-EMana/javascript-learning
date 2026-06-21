function Animal(name, is_tail){
    this.name = name;
    this.is_tail = is_tail
}

let dogObj = new Animal("Dog", true);
let humanObj = new Animal("Human", false);

console.log(dogObj);
console.log(humanObj);