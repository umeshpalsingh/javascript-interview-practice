const user = {
  name: "Umesh",

  greet() {
    function inner() {
      console.log(this.name);
    }

    inner();
  }
};

user.greet();

// const user = {
//   name: "Umesh",

//   greet() {
//     const inner = () => {
//       console.log(this.name);
//     }

//     inner();
//   }
// };

// user.greet();

const user1 = {
    name: "Umesh"
}
const user2 = {
    name: "Manish"
}
const user3 = {
    name: "Nikil"
}

function greet(city, country){
    console.log(`I am ${this.name} from ${city}, ${country}.`)
}

greet.call(user3, "Bihar", "India")

greet.apply(user1, ["Noida", "India"]);

const introduce = greet.bind(user2, "Kota")

introduce("India")


function multiply(a, b) {
    return a * b;
}

const multiplyByFive = multiply.bind(null, 5)

const result = multiplyByFive(10);

console.log(result)

const employee = {
  name: "Umesh",
  role: "Frontend Developer"
};

function printDetails(city) {
  console.log(`${this.name} is a ${this.role} from ${city}`)
}

printDetails.call(employee, "Noida")

// Expected:
// Umesh is a Frontend Developer from Noida

