let name = "Global";

function userDetails() {
    let name = "Local";

    if (true) {
        let name = "Block";
        console.log(name);
    }

    console.log(name);
}

userDetails();
console.log(name);

// Block
// Local
// Global
// explaination = Let is block scoped variable means inside a block it can not be accessed outside and if another variable with the same name is defined in outside it shadows that variable.   

// console.log(a);
// console.log(b);

var a = 100;
let b = 200;

// undefined
// ReferenceError
// explaination = var is initialized with a default value called undefined while let can not be accessed before declaration.


function outer() {
    let count = 0;

    function inner() {
        count++;
        console.log(count);
    }

    return inner;
}

// const counter = outer();

// counter();
// counter();
// counter();


function bankAccount() {
    let balance = 1000;

    return {
        deposit(amount) {
            balance += amount;
            return balance;
        },

        withdraw(amount) {
            balance -= amount;
            return balance;
        },

        getBalance() {
            return balance;
        }
    };
}

const account = bankAccount();

console.log(account.getBalance()); // 1000

console.log(account.deposit(500)); // 1500

console.log(account.withdraw(200)); // 1300

console.log(account.balance); // undefined

// for (var i = 1; i <= 3; i++) {
//     setTimeout(function () {
//         console.log(i);
//     }, 1000);
// }

function createCounter() {
    let count = 0;

    return {
        increment() {
            count++
            return count
        },
        decrement() {
            count--
            return count
        },
        getCount() {
            return count
        }
    }
}

const counter = createCounter();

counter.increment();
counter.increment();

console.log(counter.getCount()); // 2

counter.decrement();

console.log(counter.getCount()); // 1  

for (var i = 1; i <= 3; i++) {
    (function(j) {
        setTimeout(() => {
            console.log(j);
        }, 1000);
    })(i)
}

