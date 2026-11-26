// Task 2
function throttle(callback, delay) {
    let shouldWait = false;

    return function(...args) {
        if (shouldWait) return;

        callback(...args);
        shouldWait = true;

        setTimeout(() => {
            shouldWait = false
        }, delay);
    }
}


function greet() {
  console.log("Hello!");
}

const throttledGreet = throttle(greet, 2000);

throttledGreet();
throttledGreet();
throttledGreet();