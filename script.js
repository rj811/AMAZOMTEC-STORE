
const products = [
  {
    id: 1,
    name: "Ayurvedic Combo Offer",
    category: "Ayurvedic",
    price: 749,
    image: "images/product-combo.webp"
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
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
    return;
  }

  container.innerHTML = list.map(product => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">
        Add to Cart
      </button>
      <button onclick="buyNow(${product.id})">
        Buy Now
      </button>
    </div>
  `).join("");
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  cart.push(product);

  const count = document.getElementById("cartCount");
  if (count) count.textContent = cart.length;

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
  searchProducts();
}

function searchProducts() {
  const searchBox = document.getElementById("search");
  const query = searchBox ? searchBox.value.toLowerCase() : "";

  const filtered = products.filter(product => {
    const categoryMatch =
      currentCategory === "All" ||
      product.category === currentCategory;

    const searchMatch =
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);

    return categoryMatch && searchMatch;
  });

  displayProducts(filtered);
}

async function buyNow(productId) {
  const product = products.find(p => p.id === productId);

  if (!product) {
    alert("Product nahi mila");
    return;
  }

  const name = prompt("Apna naam likhein:");
  if (!name) return;

  const phone = prompt("10 digit mobile number likhein:");
  if (!/^[0-9]{10}$/.test(phone || "")) {
    alert("Sahi mobile number likhein");
    return;
  }

  const email = prompt("Email address likhein:");
  if (!email) return;

  if (typeof Cashfree !== "function") {
    alert("Cashfree SDK load nahi hua. Page refresh karein.");
    return;
  }

  try {
    alert("Payment order ban raha hai. Kripya wait karein.");

    const response = await fetch(
      "https://amazomtec-backend.onrender.com/api/create-order",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          amount: product.price,
          name: name,
          phone: phone,
          email: email
        })
      }
    );

    const data = await response.json();

    if (!response.ok || !data.payment_session_id) {
      throw new Error(
        data.message || data.error || "Payment order nahi bana"
      );
    }

    const cashfree = Cashfree({
      mode: "sandbox"
    });

    await cashfree.checkout({
      paymentSessionId: data.payment_session_id,
      redirectTarget: "_self"
    });

  } catch (error) {
    alert("Payment Error: " + error.message);
    console.error(error);
  }
}

displayProducts(products);
