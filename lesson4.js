async function calculate() {
  return 100;
}

const result = calculate();

console.log(result);

calculate().then((value) => {
    console.log(value)
})


async function main() {
    const value = await calculate();
    console.log(value)
}

main()

// Task1:

const promise = new Promise((resolve, reject) => {
    let isLoggedIn = false;
    if(isLoggedIn){
        resolve("Login successful")
    } else {
        reject("Login failed")
    }
})

promise
    .then(result => {
        console.log(result)
    })
    .catch(err => {
        console.log(err)
    })

// Task2:

async function getProducts() {
  try {
    const response =  await fetch("https://dummyjson.com/products")
    
    if(!response.ok) {
        throw new Error("Failed to fatch")
    }

    const data = await response.json();
    console.log(data)
    return data;
  } catch(err) {
    console.log(err)
  }
}

// getProducts();

// Task3:

const userPromise = fetch("https://dummyjson.com/users")
    .then(response => {
        if(!response.ok) {
            throw new Error('Failed to fetch user data')
        }
        return response.json();
    });

const productPromise = fetch("https://dummyjson.com/products")
    .then(response => {
        if(!response.ok) {
            throw new Error("Failed to fetch product data")
        }
        return response.json();
    })

Promise.all([userPromise, productPromise])
    .then(([users, products]) => {
        console.log("users: ", users)
        console.log("products: ", products)
    })
    .catch(error => {
        console.log(error)
    })

// Task4: 
// output: 
// A
// C 
// B 
// D 

