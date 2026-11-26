// REAL WORLD API FETCH FUNCTION

async function getProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products")

        if(!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json()

        console.log(data.products)
    } catch(error) {
        console.log(error)
    } finally {
        console.log("Request Finished")
    }
}

getProducts()



async function loadDashboard() {
  try {
    const [users, products] = await Promise.all([
      fetch("/api/users").then(r => r.json()),
      fetch("/api/products").then(r => r.json())
    ]);

    console.log(users, products);
  } catch (error) {
    console.error(error);
  }
}

