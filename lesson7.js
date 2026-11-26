// Debouncing = Definition: Debouncing delays function execution until a specified amount of time has passed without another call.
// For example, wait 500 milliseconds after the user stops typing before calling the API.
function debounce(callback, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}


function searchProducts(value) {
  console.log("Searching:", value);
}

const debouncedSearch = debounce(searchProducts, 500);

debouncedSearch("L");
debouncedSearch("La");
debouncedSearch("Lap");
debouncedSearch("Laptop");


// Throttling = Definition: Throttling ensures a function executes at most once within a specified time interval, even if it is called repeatedly.
// Imagine a user scrolling a webpage. The scroll event can fire dozens of times per second. You may not want to run expensive calculations on every event.

function throttle(callback, delay) {
  let shouldWait = false;

  return function (...args) {
    if (shouldWait) return;

    callback(...args);
    shouldWait = true;

    setTimeout(() => {
      shouldWait = false;
    }, delay);
  };
}


function handleScroll() {
  console.log("Scroll event executed");
}

const throttledScroll = throttle(handleScroll, 1000);

window.addEventListener("scroll", throttledScroll);
