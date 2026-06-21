function exmp(){
    return new Promise((resolve, reject)=>{
        console.log("Task started");

        setTimeout(()=>{
            console.log("Task completed");
            // resolve();
            reject("Error occured")

        }, 3000);
    });
}

// async function run(){
//     await exmp();
//     console.log("Promise Fulfilled")
// }

async function run(){
    try{
        await exmp();
    console.log("Promise Fulfilled")

    }
    catch(error){
        console.log(error)
    }
}

run();
 