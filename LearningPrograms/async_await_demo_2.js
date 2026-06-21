function step1() {
  return new Promise((resolve, reject) => {
    console.log("Step1 started");
    setTimeout(() => {
      console.log("Step1 successfull");
      resolve();
    }, 5000);
  });
}

function step2() {
  return new Promise((resolve, reject) => {
    console.log("Step2 started");
    setTimeout(() => {
      console.log("Step2 successfull");
      resolve();
    }, 6000);
  });
}

function step3() {
  return new Promise((resolve, reject) => {
    console.log("Step3 started");
    setTimeout(() => {
      console.log("Step3 failed");
      reject("Error occured");
    }, 3000);
  });
}

function step4() {
  return new Promise((resolve, reject) => {
    console.log("Step4 started");
    setTimeout(() => {
      console.log("Step4 successfull");
    }, 7000);
  });
}

async function run() {
  try {
    await step1();
    await step2();
    await step3();
    await step4();
    console.log("Promises fulfilled");
  } catch (error) {
    console.log(error);
  }
}

run();
