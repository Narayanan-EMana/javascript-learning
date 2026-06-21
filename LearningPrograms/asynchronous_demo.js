function fun1(){

    console.log("Fun-1 started")

    // startTime = Date.now();
    // delay = 5000;
    // endTime = startTime + delay;

    console.log("Fun-1 executing...")

    // while(Date.now() <= endTime){

    // }
    console.log("Fun-1 stoped")

}

function fun2(){

    console.log("Fun-2 started")

    startTime = Date.now();
    delay = 6000;
    endTime = startTime + delay;

    console.log("Fun-2 executing...")

    while(Date.now() <= endTime){

    }
    console.log("Fun-2 stoped")

}

function fun3(){

    console.log("Fun-3 started")

    // startTime = Date.now();
    // delay = 7000;
    // endTime = startTime + delay;

    console.log("Fun-3 executing...")

    // while(Date.now() <= endTime){

    // }
    console.log("Fun-3 stoped")

}

fun1();
setTimeout(fun2, 2000);
// fun2();
fun3();