function loadDashboard(id, callback) {
  let error;
  if (error) {
    return callback(error);
  }
  setTimeout(() => {
    if (error) {
      return callback(error);
    }
    console.log("Fetching the user data");

    setTimeout(() => {
      if (error) {
        return callback(error);
      }
      console.log("Fetching the user's friend list");
      error = "error happe"

      setTimeout(() => {
        if (error) {
          return callback(error);
        }
        console.log("Fetching user post");

        setTimeout(() => {
          if (error) {
            return callback(error);
          }
          console.log("Fetching user comments");
        }, 2000);
      }, 2000);
    }, 2000);
  }, 2000);
}

function errorHandler(error) {
  console.log("Error has happened");
}

loadDashboard("101", errorHandler);

 