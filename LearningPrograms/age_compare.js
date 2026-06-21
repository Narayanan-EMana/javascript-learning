let man1 = {
    name : "Rahul Raj",
    age : 35
}

let man2 = {
    name : "Anoop V",
    age : 37,
    compare : function(other){
        if(this.age > other.age)
            console.log(this);
        else
            console.log(other);
    }
}

man2.compare(man1);

