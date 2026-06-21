let prm = new Promise((resolve, reject) => {
  console.log("Executor function executed......");

  const flag = [true, false][Math.floor(Math.random() * 2)];

  if (flag) {
    resolve("Successful");
  } else {
    reject("Failure");
  }
});

// console.log(prm);

prm
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });
