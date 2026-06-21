let user = {
    name : "Narayanan",
    tech : "JavaScript",
    experience : 6,
    laptop : {
        brand : "Dell",
        RAM : 16

    },
    rating: 5
};

console.log(user);

user["name"] = "Sukumairan"

console.log(user["name"]);


// delete user["experience"]


console.log(user);

// console.log(`${user.laptop}`);

// console.log(typeof(user.laptop));

console.log("Printing the values one by one");

for(key in user){
    if(typeof(user[key])=== "object"){
        for(key2 in user[key]){
            console.log(`Laptop's ${key2} =====> ${user[key][key2]}`);
        }
        continue;
    }
    console.log(`${key} =====> ${user[key]}`);
}