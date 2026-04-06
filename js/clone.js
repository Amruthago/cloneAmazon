document.addEventListener("DOMContentLoaded", () => {
    // -------------------
    // Product Click on Home Page
    // -------------------
    const productCards = document.querySelectorAll(".product-card");
    productCards.forEach((card, index) => {
        if (!card.dataset.id) card.dataset.id = index + 1;

        card.addEventListener("click", () => {
            const productId = card.dataset.id;
            window.location.href = `product.html?id=${productId}`;
        });
    });

    // -------------------
    // Search Functionality
    // -------------------
    const searchIcon = document.querySelector(".search-icon");
    const searchInput = document.querySelector(".search-input");

    if (searchIcon && searchInput) {
        searchIcon.addEventListener("click", () => {
            const query = searchInput.value.trim();
            if (query) {
                window.location.href = `search.html?q=${encodeURIComponent(query)}`;
            } else {
                alert("Please enter a search term!");
            }
        });

        searchInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") searchIcon.click();
        });
    }

    // -------------------
    // Sidebar Open/Close
    // -------------------
    const sideMenu = document.getElementById("sideMenu");
    const overlay = document.getElementById("overlay");

    document.querySelector(".panel-all")?.addEventListener("click", () => {
        sideMenu?.classList.add("active");
        overlay?.classList.add("active");
    });

    document.getElementById("close-btn")?.addEventListener("click", () => {
        sideMenu?.classList.remove("active");
        overlay?.classList.remove("active");
    });

    overlay?.addEventListener("click", () => {
        sideMenu?.classList.remove("active");
        overlay?.classList.remove("active");
    });

    document.querySelector(".sidebar-menu a:last-child")?.addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById("signin-modal").style.display = "block";
        sideMenu?.classList.remove("active");
        overlay?.classList.remove("active");
    });

    document.querySelector(".nav-signin")?.addEventListener("click", () => {
        document.getElementById("signin-modal").style.display = "block";
    });

    // Initial render cart if on cart page
    renderCart();
});

// -------------------
// Signup Modal
// -------------------
const signupLinks = document.querySelectorAll(".signup-link");
const signupModal = document.getElementById("signup-modal");
const overlay = document.getElementById("overlay");

signupLinks.forEach(link => {
  link.addEventListener("click", function() {
      signupModal.style.display = "block";
      overlay.style.display = "block";
  });
});

overlay?.addEventListener("click", function() {
    signupModal.style.display = "none";
    overlay.style.display = "none";
});

// -------------------
// Cart System
// -------------------
let cart = JSON.parse(localStorage.getItem('cart')) || [];

async function addToCart(productId) {
    let product = products?.find(p => p.id === productId);
    if (!product) {
        try {
            const res = await fetch(`http://localhost:8080/api/products/${productId}`);
            product = await res.json();
        } catch (e) {
            alert("Error fetching product!");
            return;
        }
    }

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    renderCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
}

function updateQuantity(productId, quantity) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity = quantity;
        if (item.quantity <= 0) removeFromCart(productId);
    }
    saveCart();
    renderCart();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalContainer = document.getElementById('cart-total');

    if (!cartItemsContainer || !cartTotalContainer) return;

    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" width="80">
                <div class="cart-info">
                    <h4>${item.name}</h4>
                    <p>Price: ₹${item.price}</p>
                    <p>
                      Quantity: 
                      <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                      ${item.quantity}
                      <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </p>
                    <button onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `;
    });

    cartTotalContainer.textContent = "Total: ₹" + total;
}
