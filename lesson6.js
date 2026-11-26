// MAP = map() creates a new array by applying a function to every element of the original array.
const numbers = [1, 2, 3, 4, 5]

const doubled = numbers.map(num => num * 2)

console.log(doubled)

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Headphones", price: 3000 }
];

const productNames = products.map(product => product.name)

console.log(productNames)


// Filter = filter() returns a new array containing only the elements that pass a condition.
const integers = [10, 20, 30, 40, 50]

const result = integers.filter(num => num > 30);

console.log(result)

const employees = [
  { name: "Amit", salary: 30000 },
  { name: "Rahul", salary: 60000 },
  { name: "Priya", salary: 45000 },
  { name: "Neha", salary: 70000 }
]

const highSalaryEmployees = employees.filter(employee => employee.salary > 50000)

console.log(highSalaryEmployees)


// Reduce = reduce() processes an array and accumulates its elements into a single result.

const array = [10, 20, 30, 40];

const total = array.reduce((acc, currentValue) => {
    return acc + currentValue
}, 0)

console.log(total)

const cart = [
  { name: "Laptop", price: 50000, quantity: 1 },
  { name: "Mouse", price: 1000, quantity: 2 },
  { name: "Keyboard", price: 2000, quantity: 1 }
];

const totalAmount = cart.reduce((acc, item) => {
    return acc + item.price * item.quantity
},0)

console.log(totalAmount)

const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});

console.log(count);


// Find = Returns the first matching element. If nothing matches, it returns undefined.
const users = [
  { id: 1, name: "Amit" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Priya" }
];

const user = users.find(user => user.id === 2)

console.log(user);


// findIndex() = Returns the index of the first matching element.
const index  = users.findIndex(user => user.id === 2)

console.log(index);


// SOME = some() Returns true if at least one element passes the condition.
const marks = [35, 45, 55, 65, 75, 85]

const hasFailed = marks.some(mark => mark < 40);

console.log(hasFailed) 


// Every = Returns true only if all elements pass the condition.

const allPassed = marks.every(mark => mark >= 40);

console.log(allPassed);


// Sort = By default, JavaScript sorts elements as strings.
const num = [10, 5, 100, 25];
const asc = num.sort((a, b) => a - b);
//sort() mutates the original array. Avoid directly sorting React state.
console.log(num);
console.log(asc)

const desc = num.sort((a,b) => b - a)

console.log(desc)

const objects = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 20000 },
  { name: "Mouse", price: 1000 }
];

objects.sort((a, b) => a.price - b.price);

console.log(objects);

// Destructuring = Destructuring allows you to extract values from arrays and objects easily.
const values = [10, 20, 30]

const [first, second, third] = values;

console.log(first);
console.log(second);
console.log(third);

//Skip elements:
const [firstval, , thirdval] = values;
console.log(firstval, thirdval);

const customer = {
  name: "Umesh",
  age: 25,
  city: "Noida"
};

const { name, age } = customer;

console.log(name);
console.log(age);


// Spread operator = Spread expands elements from an array or properties from an object.
const original = [1, 2, 3];

const copy = [...original];

console.log(copy);

const arr1 = [1, 2];
const arr2 = [3, 4];

const combined = [...arr1, ...arr2];

console.log(combined);

const userprofile = {
    name: "Umesh",
    age: 24
}

const updateuserprofile = {
    ...userprofile,
    age: 25
}

console.log(updateuserprofile)


// Rest operator = Rest collects remaining values into an array or object.

function sum(...numbers) {
    return numbers.reduce((acc, values) => acc + values, 0)
}

console.log(sum(0,1,2,3,4))

const man1 = {
  location: "India",
  age: 25,
  city: "Noida"
};

const { location, ...otherDetails } = man1;

console.log(otherDetails);


// Optional chaining (?.) = Optional chaining prevents errors when accessing nested properties that might not exist.
const example = {
  name: "Umesh"
};

console.log(example.address?.city);

// Optional chaining returns undefined when the value immediately before ?. is null or undefined.
const member = {
  profile: {
    contact: {
      email: "test@example.com"
    }
  }
};

console.log(member.profile?.contact?.email);


// Nullish coalescing (??) = Nullish coalescing provides a fallback only when the left side is null or undefined.
const username = null;

const output = username ?? "Guest";

console.log(output);


// Difference between || and ??
const count1 = 0;

console.log(count1 || 10);
console.log(count1 ?? 10);

//- || uses the fallback for any falsy value.
//- ?? uses the fallback only for null and undefined.

