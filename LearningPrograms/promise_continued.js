const prm = new Promise(function exec_fun(resolve, reject) {
  console.log("Water started boiling");

  setTimeout(() => {
    console.log("Water has boiled");
    resolve();
  }, 3000);
});

setTimeout(() => {
  console.log("Macro Task");
}, 4000);

prm
  .then(() => {
    console.log("Promis fullfilled");
  })
  .catch(() => {
    console.log("Promis Not fullfilled");
  });


