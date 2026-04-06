 function delayedTask() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Task Complete!");
    }, 2000);
  });
}

// call the promise
delayedTask().then((message) => {
  console.log(message);
});