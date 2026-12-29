const products = [
  {
    name: "Rice 5kg",
    price: 350,
    old: 420,
    emoji: "🍚",
    cat: "grains",
    bg: "#fef3c7",
  },
  {
    name: "Atta 10kg",
    price: 450,
    old: 520,
    emoji: "🌾",
    cat: "grains",
    bg: "#ffedd5",
  },
  {
    name: "Toor Dal 1kg",
    price: 160,
    old: 190,
    emoji: "🫘",
    cat: "dal",
    bg: "#fef9c3",
  },
  {
    name: "Moong Dal 1kg",
    price: 145,
    old: 170,
    emoji: "🟢",
    cat: "dal",
    bg: "#dcfce7",
  },
  {
    name: "Sugar 1kg",
    price: 45,
    old: 55,
    emoji: "🍬",
    cat: "daily",
    bg: "#fce7f3",
  },
  {
    name: "Oil 1L",
    price: 140,
    old: 165,
    emoji: "🫒",
    cat: "daily",
    bg: "#ecfccb",
  },
  {
    name: "Tea 500g",
    price: 250,
    old: 299,
    emoji: "🍵",
    cat: "daily",
    bg: "#dbeafe",
  },
  {
    name: "Haldi 200g",
    price: 60,
    old: 80,
    emoji: "🌶️",
    cat: "masala",
    bg: "#fee2e2",
  },
];

let currentCat = "all";
let cart = JSON.parse(localStorage.getItem("shraddhaCart") || "{}");
const grid = document.getElementById("grid");

function show() {
  const q = document.getElementById("search").value.toLowerCase();
  const list = products.filter(
    (p) =>
      (currentCat === "all" || p.cat === currentCat) &&
      p.name.toLowerCase().includes(q),
  );
  grid.innerHTML = list
    .map(
      (p) => `
    <div class="card">
      <span class="badge">${Math.round((1 - p.price / p.old) * 100)}% OFF</span>
      <div class="pic" style="background:${p.bg}">${p.emoji}</div>
      <h3>${p.name}</h3>
      <p class="rating">★★★★★</p>
      <p><span class="old">₹${p.old}</span></p>
      <p class="price">₹${p.price}</p>
      <button onclick="addCart('${p.name}')">Add to Cart</button>
    </div>`,
    )
    .join("");
  document.getElementById("empty").style.display = list.length
    ? "none"
    : "block";
}

function filterCat(cat) {
  currentCat = cat;
  show();
}

function saveCart() {
  localStorage.setItem("shraddhaCart", JSON.stringify(cart));
}

function addCart(name) {
  cart[name] = (cart[name] || 0) + 1;
  saveCart();
  renderCart();
  const toast = document.getElementById("toast");
  toast.textContent = "✅ " + name + " cart madhe takla!";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1600);
}

function changeQty(name, delta) {
  cart[name] += delta;
  if (cart[name] <= 0) delete cart[name];
  saveCart();
  renderCart();
}

function renderCart() {
  const names = Object.keys(cart);
  const count = names.reduce((s, n) => s + cart[n], 0);
  document.getElementById("cartCount").textContent = count;

  if (!names.length) {
    document.getElementById("cartItems").innerHTML =
      `<div class="empty-cart">🧺<br><br>Cart rikama ahe<br>Kahi tari add kar</div>`;
  } else {
    document.getElementById("cartItems").innerHTML = names
      .map((name) => {
        const p = products.find((x) => x.name === name);
        return `
      <div class="cart-item">
        <div class="e">${p.emoji}</div>
        <div><h4>${p.name}</h4><p>₹${p.price * cart[name]}</p></div>
        <div class="qty">
          <button onclick="changeQty('${name}', -1)">−</button>
          <b>${cart[name]}</b>
          <button onclick="changeQty('${name}', 1)">+</button>
        </div>
      </div>`;
      })
      .join("");
  }

  const sub = names.reduce(
    (s, n) => s + products.find((x) => x.name === n).price * cart[n],
    0,
  );
  const del = sub === 0 || sub >= 499 ? 0 : 30;
  document.getElementById("subTotal").textContent = "₹" + sub;
  document.getElementById("delivery").textContent =
    del === 0 ? "FREE" : "₹" + del;
  document.getElementById("grandTotal").textContent = "₹" + (sub + del);
}

function toggleCart(open) {
  document.getElementById("cartDrawer").classList.toggle("show", open);
  document.getElementById("overlay").classList.toggle("show", open);
}

function placeOrder() {
  if (!Object.keys(cart).length) {
    alert("Cart rikama ahe");
    return;
  }
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  if (!name || phone.length < 10 || !address) {
    alert("Nav, barobar mobile number ani address tak");
    return;
  }
  alert(
    "🎉 Order zala, " +
      name +
      "!\nTotal: " +
      document.getElementById("grandTotal").textContent +
      "\nAmhi " +
      phone +
      " var call karu.",
  );
  cart = {};
  saveCart();
  renderCart();
  toggleCart(false);
}

document.getElementById("search").addEventListener("input", show);
show();
renderCart();
