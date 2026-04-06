const products = [
  { id: 1, name: "ANNI DESIGNER Women's Rayon Kurti", price: 639, mrp: 2599, image: "images/image10.gif", description: "Comfortable rayon kurti for daily wear.", rating: 4.5 },
  { id: 2, name: "Safari Omega Laptop Bag", price: 649, mrp: 3396, image: "images/image12.jpg", description: "Spacious laptop bag with compartments.", rating: 4.2 },
  { id: 3, name: "KLOSIA Women's Slim Fit Jeans", price: 719, mrp: 2199, image: "images/image14.jpg", description: "Slim fit jeans made with stretchable denim.", rating: 4.3},
  { id: 4, name: "Men's Casual Cotton T-shirt", price: 299, mrp: 999, image: "images/13.jpg", description: "Soft cotton T-shirt for men.", rating: 4.1 },
  { id: 5, name: "Women's Stylish Casual Top", price: 349, mrp: 1499, image: "images/14.jpg", description: "Trendy casual top for women.", rating: 4.0 },
  { id: 6, name: "Men's Casual Sneakers", price: 799, mrp: 1999, image: "images/image19.jpg", description: "Comfortable casual sneakers.", rating: 4.4 },
  { id: 7, name: "Printed Kurti Set with Dupatta", price: 899, mrp: 2499, image: "images/9.jpg", description: "Printed kurti set with dupatta.", rating: 4.3 },
  { id: 8, name: "Women's Stylish Handbag", price: 559, mrp: 1799, image: "images/10.jpg", description: "Trendy handbag for daily use.", rating: 4.1 },
  { id: 9, name: "Unisex Analog Wrist Watch", price: 459, mrp: 1499, image: "images/11.jpg", description: "Classic analog wrist watch.", rating: 4.0 },
  { id: 10, name: "Casual Lightweight Backpack", price: 499, mrp: 1299, image: "images/12.jpg", description: "Lightweight backpack for casual use.", rating: 4.2 },

  { id: 11, name: "Just Herbs Long Lasting Kajal", price: 273, mrp: 599, image: "images/43.jpg", description: "Herbal kajal, long lasting.", rating: 4.2  },
  { id: 12, name: "INSIGHT Lip and Cheek Tint", price: 99, mrp: 399, image: "images/41.jpg", description: "Lip and cheek tint for everyday use.", rating: 4.4 },
  { id: 13, name: "KLOY Ice Roller for Face", price: 139, mrp: 297, image: "images/42.jpg", description: "Cooling ice roller for skin care.", rating: 4.3 },
  { id: 14, name: "Just Herbs Long Lasting Kajal", price: 273, mrp: 599, image: "images/43.jpg", description: "Herbal kajal, long lasting.", rating: 4.2  },
  { id: 15, name: "Dettol Original Bathing Soap Bars", price: 149, mrp: 169, image: "images/44.jpg", description: "Dettol soap for germ protection.", rating: 4.5 },
  { id: 16, name: "Maybelline New York Kajal", price: 129, mrp: 199, image: "images/45.jpg", description: "Smooth kajal for bold look.", rating: 4.6 },
  { id: 17, name: "Pears Pure & Gentle Soap", price: 183, mrp: 214, image: "images/46.jpg", description: "Gentle glycerin soap.", rating: 4.5 },
  { id: 18, name: "Ghar Soaps Sandalwood & Saffron", price: 165, mrp: 499, image: "images/47.jpg", description: "Natural handmade soap.", rating: 4.2 },
  { id: 19, name: "Muuchstac Ocean Face Wash", price: 146, mrp: 299, image: "images/48.jpg", description: "Refreshing face wash for men.", rating: 4.3 },
  { id: 20, name: "Dazller Matte Lipcolour", price: 199, mrp: 350, image: "images/49.jpg", description: "Matte finish lipstick.", rating: 4.2 },
  { id: 21, name: "L'Oreal Paris Total Repair Shampoo", price: 299, mrp: 359, image: "images/52.jpg", description: "Shampoo for damaged hair.", rating: 4.4 },
  { id: 22, name: "Lakme Iconic Kajal", price: 199, mrp: 259, image: "images/50.jpg", description: "Waterproof kajal.", rating: 4.5 },
  { id: 23, name: "Lakme Peach Milk Soft Creme", price: 159, mrp: 259, image: "images/51.jpg", description: "Moisturizing soft creme.", rating: 4.3 },

  { id: 24, name: "Godrej Aer O Hanging", price: 239, mrp: 297, image: "images/22.jpg", description: "Air freshener for home.", rating: 4.1 },
  { id: 25, name: "Wooden Serving & Cooking Set", price: 249, mrp: 399, image: "images/21.jpg", description: "Wooden cooking utensils.", rating: 4.4 },
  { id: 26, name: "Godrej Aer O Hanging", price: 239, mrp: 297, image: "images/22.jpg", description: "Air freshener for home.", rating: 4.1 },
  { id: 27, name: "Jaspo Plastic Tennis Racket", price: 339, mrp: 1199, image: "images/23.jpg", description: "Kids tennis racket set.", rating: 4.0 },
  { id: 28, name: "Ammu Fruit & Vegetable Steel Cutter", price: 329, mrp: 1071, image: "images/24.jpg", description: "Steel cutter for vegetables.", rating: 4.2 },
  { id: 29, name: "Amazon Basics Egg Boiler", price: 359, mrp: 650, image: "images/25.jpg", description: "Easy-to-use egg boiler.", rating: 4.3 },
  { id: 30, name: "Pigeon Kettle", price: 489, mrp: 1001, image: "images/30.jpg", description: "Electric kettle by Pigeon.", rating: 4.2 },
  
  { id: 31, name: "Women Cotton Printed Kurti", price: 899, mrp: 1299, description: "Beautiful cotton printed kurti, comfortable for daily wear.", image: "images/kuti1.jpg", category: "Kurti", rating: 4.3 },
  { id: 32, name: "Anarkali Kurti", price: 1299, mrp: 1799, description: "Elegant Anarkali Kurti with embroidery.", image: "images/kuti2.jpg", category: "Kurti", rating: 4.6 },
  { id: 33, name: "Straight Rayon Kurti", price: 749, mrp: 1399, description: "Trendy rayon kurti for daily and office wear.", image: "images/kuti3.jpg", category: "Kurti", rating: 4.1 },
  { id: 34, name: "Designer Party Wear Kurti", price: 1599, mrp: 2199, description: "Stylish party wear kurti with elegant patterns.", image: "images/kuti4.jpg", category: "Kurti", rating: 4.7 }, // fixed filename
  { id: 35, name: "Printed Casual Kurti", price: 599, mrp: 999, description: "Comfortable and lightweight printed kurti.", image: "images/kuti5.jpg", category: "Kurti", rating: 4.0 },

  { id: 36, name: "Remote Control Car", price: 1299, mrp: 1999, description: "High-speed rechargeable remote control car for kids.", image: "images/toy1.jpg", category: "Toys", rating: 4.5 },
  { id: 37, name: "Building Blocks Set", price: 899, mrp: 1499, description: "Colorful building block set for creative kids.", image: "images/toy2.jpg", category: "Toys", rating: 4.2 },
  { id: 38, name: "Stuffed Teddy Bear", price: 699, mrp: 1199, description: "Soft and cuddly teddy bear, perfect gift for kids.", image: "images/toy3.jpg", category: "Toys", rating: 4.6 },
  { id: 39, name: "Musical Toy Piano", price: 1199, mrp: 1699, description: "Mini piano with music and lights for toddlers.", image: "images/toy4.jpg", category: "Toys", rating: 4.3 },
  { id: 40, name: "Action Figure Superhero", price: 499, mrp: 899, description: "Collectible superhero action figure for kids.", image: "images/toy5.jpg", category: "Toys", rating: 4.1 },

  { id: 41, name: "Men's Cotton T-Shirt", price: 599, mrp: 899, description: "Comfortable cotton t-shirt for daily wear.", image: "images/tshirts1.jpg", category: "T-Shirts", rating: 4.2 },
  { id: 42, name: "Women's Graphic T-Shirt", price: 699, mrp: 999, description: "Trendy graphic t-shirt for casual outings.", image: "images/tshirt2.jpg", category: "T-Shirts", rating: 4.4 },
  { id: 43, name: "Men's Polo T-Shirt", price: 899, mrp: 1299, description: "Classic polo t-shirt with soft fabric.", image: "images/tshirt3.jpg", category: "T-Shirts", rating: 4.5 },
  { id: 44, name: "Oversized Unisex T-Shirt", price: 799, mrp: 1199, description: "Loose fit oversized t-shirt for style and comfort.", image: "images/tshirt4.jpg", category: "T-Shirts", rating: 4.3 },
  { id: 45, name: "Sports Dry-Fit T-Shirt", price: 999, mrp: 1499, description: "Quick-dry t-shirt perfect for sports and gym.", image: "images/tshirt5.jpg", category: "T-Shirts", rating: 4.6 },

  { id: 46, name: "boAt Rockerz 255 Pro+", price: 999, mrp: 2158, image: "images/71.jpg", description: "Wireless Bluetooth earphones.", rating: 4.5 },
  { id: 47, name: "Noise Twist Smart Watch", price: 1099, mrp: 4999, image: "images/70.jpg", description: "Smart watch with health features.", rating: 4.4 }
];

// Add product to cart
function addToCart(id) {
    const product = products.find(p => p.id == id);
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if product already in cart
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

// Show cart count in header
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0); // count total quantity
    const cartCountEl = document.getElementById("cart-count");
    if (cartCountEl) cartCountEl.textContent = count;
}

// Display cart dynamically
function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let container = document.getElementById("cart-container");
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    let html = "<h2>Your Cart</h2>";
    cart.forEach(item => {
        html += `
          <div class="cart-item" style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
            <img src="${item.image}" width="60" height="60">
            <div>
              <strong>${item.name}</strong><br>
              Price: ₹${item.price} <br>
              Quantity: 
              <button onclick="changeQuantity(${item.id}, -1)">-</button>
              ${item.quantity}
              <button onclick="changeQuantity(${item.id}, 1)">+</button>
              <button onclick="removeFromCart(${item.id})" style="margin-left:10px;color:red;">Remove</button>
            </div>
          </div>
        `;
    });

    let total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
    html += `<h3>Total: ₹${total}</h3>`;

    container.innerHTML = html;
}

// Change quantity
function changeQuantity(id, delta) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id); // remove if zero
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

// Remove product completely
function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(p => p.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    displayCart();
});
