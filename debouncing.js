// Task 4

function searchAPI(value) {
  console.log("API called for:", value);
}

function debounce(callback, delay) {
    let timer;

    return function(...args) {
        clearTimeout(timer);
        timer = setTimeout(() => {
            callback(...args)
        }, delay);
    }
}

const search = debounce(searchAPI, 500);

search("Lap");
search("Lapt");
search("Lapto");
search("Laptop");
search("Laptop battery");