// Task 1

const employees = [
  { name: "Amit", age: 22, salary: 30000 },
  { name: "Rahul", age: 28, salary: 60000 },
  { name: "Priya", age: 25, salary: 45000 },
  { name: "Neha", age: 30, salary: 70000 }
];

const highSalaryEmployees = employees.filter(employee => employee.salary > 40000);

const names = highSalaryEmployees.map(employee => employee.name)

console.log(names)


// Task 2

const cart = [
  { name: "Laptop", price: 50000, quantity: 1 },
  { name: "Mouse", price: 1000, quantity: 2 },
  { name: "Keyboard", price: 2000, quantity: 1 }
];

const totalAmount = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)

console.log(totalAmount)


// Task 5

const user = {
  name: "Umesh",
  address: {
    city: "Noida"
  }
};

const updatedUser = {
  ...user,
  name: "Rahul"
};

updatedUser.address.city = "Delhi";

console.log(user.name);
console.log(user.address.city);
console.log(updatedUser.address.city);

// Output:
"Umesh"
"Noida"
"Delhi"


const arr = [1, 2, 2, 3, 3, 3];
console.log([...new Set(arr)].length);

const sets = ["Amit", "Rahul", "Amit", "Priya", "Rahul"];

const removeDuplicates = [...new Set(sets)]
console.log(removeDuplicates)