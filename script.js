
const products = [
  {
    id: 1,
    name: "Smart Watch",
    category: "Electronics",
    price: 990,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 2,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 3,
    name: "Fashion Shoes",
    category: "Fashion",
    price: 1199,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 4,
    name: "Beauty Products",
    category: "Beauty",
    price: 599,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500"
  },
  {
    id: 5,
    name: "Home Decor",
    category: "Home",
    price: 799,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500"
  },
  {
    id: 6,
    name: "Stylish Bag",
    category: "Fashion",
    price: 899,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
  }
];

let cart = [];
let currentCategory = "All";

function displayProducts(list) {
  const container = document.getElementById("productList");

  container.innerHTML = list.map(product => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">
        Add to Cart
      </button>
    </div>
  `).join("");

  if (list.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
  }
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);

  document.getElementById("cartCount").textContent = cart.length;
  alert(product.name + " added to cart!");
}

function showCart() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let total = 0;
  let message = "YOUR SHOPPING CART\n\n";

  cart.forEach(item => {
    message += item.name + " - ₹" + item.price + "\n";
    total += item.price;
  });

  message += "\nTotal Amount: ₹" + total;
  alert(message);
}

function filterCategory(category) {
  currentCategory = category;

  const filtered = category === "All"
    ? products
    : products.filter(p => p.category === category);

  displayProducts(filtered);
}

function searchProducts() {
  const query = document.getElementById("search")
    .value.toLowerCase();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  );

  displayProducts(filtered);
}

displayProducts(products); 
const products = [
  {
  id: 7,
  name: "Men's T-Shirt",
  category: "Fashion",
  price: 499,
  image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
},
