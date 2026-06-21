function fun1(){
    console.log("Fetching the data");
}

let intervalID = setInterval(fun1, 2000);


setTimeout(()=>clearInterval(intervalID), 10000);