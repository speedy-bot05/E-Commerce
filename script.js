// ===================== script.js (3N Home Decor) =====================

// ------------------ Product Data (30 items) ------------------
const PRODUCTS = [
  {id:1, name:"Wooden Coffee Table", category:"furniture", price:2499, image:`https://picsum.photos/seed/1/600/400`, description:"Elegant wooden coffee table for living rooms.", shop:"3N Furniture Hub"},
  {id:2, name:"Modern Sofa Set", category:"furniture", price:8999, image:`https://picsum.photos/seed/2/600/400`, description:"Comfortable 3-seater modern sofa with fabric finish.", shop:"3N Furniture Hub"},
  {id:3, name:"Study Chair", category:"furniture", price:1999, image:`https://picsum.photos/seed/3/600/400`, description:"Ergonomic chair designed for comfort and posture.", shop:"3N Office Line"},
  {id:4, name:"Bookshelf Organizer", category:"furniture", price:1799, image:`https://picsum.photos/seed/4/600/400`, description:"5-tier wooden bookshelf for home offices.", shop:"3N Furniture Hub"},
  {id:5, name:"Round Dining Table", category:"furniture", price:5599, image:`https://picsum.photos/seed/5/600/400`, description:"Solid oak round dining table for family gatherings.", shop:"3N Furniture Hub"},
  {id:6, name:"Bedside Drawer", category:"furniture", price:2299, image:`https://picsum.photos/seed/6/600/400`, description:"Compact bedside drawer with two storage units.", shop:"3N Home Essentials"},
  {id:7, name:"Minimalist Lamp", category:"lighting", price:899, image:`https://picsum.photos/seed/7/600/400`, description:"Warm light minimalist lamp perfect for bedrooms.", shop:"3N Lighting Co"},
  {id:8, name:"Ceiling Pendant Light", category:"lighting", price:1299, image:`https://picsum.photos/seed/8/600/400`, description:"Modern pendant ceiling light with metal finish.", shop:"3N Lighting Co"},
  {id:9, name:"Wall Sconce Lamp", category:"lighting", price:799, image:`https://picsum.photos/seed/9/600/400`, description:"Simple and stylish wall lamp for any interior.", shop:"3N Lighting Co"},
  {id:10, name:"Desk Lamp", category:"lighting", price:599, image:`https://picsum.photos/seed/10/600/400`, description:"Adjustable desk lamp for study or work spaces.", shop:"3N Lighting Co"},
  {id:11, name:"LED Floor Lamp", category:"lighting", price:1099, image:`https://picsum.photos/seed/11/600/400`, description:"Tall LED floor lamp with adjustable brightness.", shop:"3N Lighting Co"},
  {id:12, name:"Crystal Chandelier", category:"lighting", price:6999, image:`https://picsum.photos/seed/12/600/400`, description:"Luxury crystal chandelier for dining halls.", shop:"3N Luxury Line"},
  {id:13, name:"Wall Art Canvas", category:"decor", price:1499, image:`https://picsum.photos/seed/13/600/400`, description:"Abstract wall art canvas set of 3 panels.", shop:"3N Decor Studio"},
  {id:14, name:"Indoor Plant Pot", category:"plants", price:399, image:`https://picsum.photos/seed/14/600/400`, description:"Ceramic indoor plant pot for succulents.", shop:"3N Decor Studio"},
  {id:15, name:"Ceramic Vase", category:"decor", price:499, image:`https://picsum.photos/seed/15/600/400`, description:"Handcrafted ceramic vase for flower arrangements.", shop:"3N Decor Studio"},
  {id:16, name:"Wall Clock", category:"decor", price:899, image:`https://picsum.photos/seed/16/600/400`, description:"Silent wall clock with minimalist design.", shop:"3N Timepieces"},
  {id:17, name:"Curtains Set", category:"textiles", price:999, image:`https://picsum.photos/seed/17/600/400`, description:"Elegant 2-panel curtains made from high-quality fabric.", shop:"3N Home Fabrics"},
  {id:18, name:"Mirror Frame", category:"decor", price:1299, image:`https://picsum.photos/seed/18/600/400`, description:"Modern mirror with sleek metallic frame.", shop:"3N Decor Studio"},
  {id:19, name:"Table Centerpiece", category:"decor", price:599, image:`https://picsum.photos/seed/19/600/400`, description:"Stylish centerpiece ideal for dining tables.", shop:"3N Home Line"},
  {id:20, name:"Wall Shelf", category:"decor", price:899, image:`https://picsum.photos/seed/20/600/400`, description:"Floating wall shelf perfect for decorations.", shop:"3N Furniture Hub"},
  {id:21, name:"Rug Carpet", category:"decor", price:1599, image:`https://picsum.photos/seed/21/600/400`, description:"Soft floor rug carpet with modern pattern.", shop:"3N Home Fabrics"},
  {id:22, name:"Candle Holder", category:"decor", price:399, image:`https://picsum.photos/seed/22/600/400`, description:"Metal candle holder perfect for cozy evenings.", shop:"3N Decor Studio"},
  {id:23, name:"Outdoor Chair Set", category:"furniture", price:2999, image:`https://picsum.photos/seed/23/600/400`, description:"Weather-resistant outdoor chair set of 2.", shop:"3N Furniture Hub"},
  {id:24, name:"Standing Lamp", category:"lighting", price:1599, image:`https://picsum.photos/seed/24/600/400`, description:"Adjustable standing lamp with LED lighting.", shop:"3N Lighting Co"},
  {id:25, name:"Bookshelf Divider", category:"furniture", price:3499, image:`https://picsum.photos/seed/25/600/400`, description:"Room divider with integrated bookshelf.", shop:"3N Furniture Hub"},
  {id:26, name:"Wall Art Portrait", category:"decor", price:1299, image:`https://picsum.photos/seed/26/600/400`, description:"Hand-painted wall portrait art.", shop:"3N Decor Studio"},
  {id:27, name:"Mini Chandelier", category:"lighting", price:3499, image:`https://picsum.photos/seed/27/600/400`, description:"Compact chandelier suitable for small rooms.", shop:"3N Luxury Line"},
  {id:28, name:"Modern Study Table", category:"furniture", price:4599, image:`https://picsum.photos/seed/28/600/400`, description:"Sleek study table with drawers.", shop:"3N Office Line"},
  {id:29, name:"Wall Plant Rack", category:"plants", price:799, image:`https://picsum.photos/seed/29/600/400`, description:"Wall-mounted rack for small indoor plants.", shop:"3N Decor Studio"},
  {id:30, name:"LED Strip Light", category:"lighting", price:499, image:`https://picsum.photos/seed/30/600/400`, description:"Colorful LED strip light for decoration.", shop:"3N Lighting Co"},
];

// default reviews map (persisted in localStorage 'reviews' object keyed by product id)
const DEFAULT_REVIEWS = {
  1: [{user:"Alice", rating:5, text:"Lovely table, sturdy build."}],
  7: [{user:"Mark", rating:4, text:"Warm light, nice design."}],
  13: [{user:"Jen", rating:5, text:"Beautiful canvas, great colors."}]
};

// ------------------ UTIL: localStorage helpers ------------------
function getLS(key){ return JSON.parse(localStorage.getItem(key)); }
function setLS(key, val){ localStorage.setItem(key, JSON.stringify(val)); }

// ensure structure exists
if (!getLS('cart')) setLS('cart', []);
if (!getLS('toPay')) setLS('toPay', []);
if (!getLS('shipping')) setLS('shipping', []);
if (!getLS('toReceive')) setLS('toReceive', []);
if (!getLS('toReview')) setLS('toReview', []);
if (!getLS('returns')) setLS('returns', []);
if (!getLS('reviews')) setLS('reviews', DEFAULT_REVIEWS);

// ------------------ NAVBAR & COMMON ------------------
function loadNavbar(){
  const navUser = document.getElementById('navUser');
  const loggedIn = localStorage.getItem('loggedIn') === 'true';
  if (!navUser) return;
  navUser.innerHTML = '';
  if (loggedIn){
    const user = getLS('user') || {name:'User'};
    // profile link shows name and profile icon
    const profileA = document.createElement('a');
    profileA.className = 'btn btn-light btn-sm';
    profileA.href = 'profile.html';
    profileA.textContent = user.name;
    navUser.appendChild(profileA);

    const logoutBtn = document.createElement('button');
    logoutBtn.className = 'btn btn-outline-light btn-sm ms-2';
    logoutBtn.textContent = 'Logout';
    logoutBtn.onclick = ()=>{ logout(); };
    navUser.appendChild(logoutBtn);
  } else {
    navUser.innerHTML = `<a id="loginLink" class="btn btn-light btn-sm" href="login.html">Login</a>
                         <a id="signupLink" class="btn btn-warning btn-sm ms-2" href="signup.html">Sign Up</a>`;
  }
}

// called on pages which include search/filter
function onSearchChange(){ loadProducts(); }
function onFilterChange(){ loadProducts(); }

// ------------------ INDEX (product grid) ------------------
function initIndex(){
  loadNavbar();
  loadProducts();
}

function loadProducts(){
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  const query = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const filter = (document.getElementById('filterSelect')?.value || 'all');

  grid.innerHTML = '';
  const list = PRODUCTS.filter(p => (filter==='all' || p.category===filter) && p.name.toLowerCase().includes(query));
  list.forEach(p=>{
    const col = document.createElement('div');
    col.className = 'col-md-3';
    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${p.image}" class="card-img-top" alt="${p.name}">
        <div class="card-body d-flex flex-column">
          <h6 class="mb-1">${p.name}</h6>
          <p class="text-primary fw-bold mb-2">₱${p.price.toLocaleString('en-PH', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
          <p class="small text-muted mb-2">${p.shop}</p>
          <div class="mt-auto d-flex gap-2">
            <button class="btn btn-outline-primary btn-sm w-50" onclick="viewProduct(${p.id})">View</button>
            <button class="btn btn-primary btn-sm w-50" onclick="addToCart(${p.id})">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(col);
  });
}

// ------------------ PRODUCT PAGE ------------------
function initProductPage(){
  loadNavbar();
  loadProductDetails();
}

function getProductById(id){ return PRODUCTS.find(p=>p.id===id); }

function loadProductDetails(){
  const details = document.getElementById('productDetails');
  if (!details) return;
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const product = getProductById(id);
  if (!product){ details.innerHTML = '<p>Product not found</p>'; return; }

  // load reviews for this product
  const reviews = getLS('reviews') || {};
  const rlist = reviews[id] || [];

  let reviewsHTML = '';
  if (rlist.length === 0) reviewsHTML = '<p class="text-muted">No reviews yet.</p>';
  else reviewsHTML = rlist.map(r=>`<div class="mb-2"><strong>${r.user}</strong> ${'⭐'.repeat(r.rating)}<div>${r.text}</div></div>`).join('<hr>');

  details.innerHTML = `
    <div class="row">
      <div class="col-md-5">
        <img src="${product.image}" class="img-fluid rounded shadow-sm" alt="${product.name}">
      </div>
      <div class="col-md-7">
        <h3>${product.name}</h3>
        <p class="text-muted">${product.shop}</p>
        <h4 class="text-primary fw-bold">₱${product.price.toLocaleString('en-PH', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</h4>
        <p>${product.description}</p>
        <div class="d-flex gap-2">
          <button class="btn btn-outline-primary" onclick="addToCart(${product.id})">Add to Cart</button>
          <button class="btn btn-primary" onclick="buyNow(${product.id})">Buy Now</button>
        </div>
        <hr>
        <h5>Customer Reviews</h5>
        <div id="productReviews">${reviewsHTML}</div>
      </div>
    </div>
  `;
}

// ------------------ VIEW PRODUCT (index -> product.html) ------------------
function viewProduct(id){
  window.location.href = `product.html?id=${id}`;
}

// ------------------ AUTH: signup & login ------------------
function initAuthPage(){
  loadNavbar();
  // attach forms if present
  document.getElementById('signupForm')?.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    if (!name || !email || !password){ alert('Please fill all fields'); return; }
    setLS('user', {name,email,password});
    alert('Signup successful. Please login.');
    window.location.href = 'login.html';
  });

  document.getElementById('loginForm')?.addEventListener('submit', function(e){
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const user = getLS('user');
    if (user && user.email === email && user.password === password){
      localStorage.setItem('loggedIn','true');
      alert('Login successful.');
      // redirect where user came from or to profile
      const back = sessionStorage.getItem('afterLogin') || 'index.html';
      sessionStorage.removeItem('afterLogin');
      window.location.href = back;
    } else {
      alert('Invalid credentials.');
    }
  });
}

// ------------------ CART + ADD/REMOVE/EDIT ------------------

// Example variations: you can assign variations by product id
const PRODUCT_VARIATIONS = {
  1: ["Natural Wood", "Walnut Finish"],
  2: ["Gray", "Beige"],
  7: ["Warm White", "Cool White", "Yellow Light"]
};

// Updated addToCart function with popup prompt
function addToCart(productId) {
  const product = getProductById(productId);
  const variations = PRODUCT_VARIATIONS[productId] || [];

  // Create modal HTML
  const modalHtml = `
    <div class="modal fade" id="cartPromptModal" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">Add to Cart - ${product.name}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <img src="${product.image}" class="img-fluid rounded mb-3" alt="${product.name}">
            <p class="fw-bold mb-2">₱${product.price.toLocaleString('en-PH', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
            <p class="text-muted">${product.description}</p>

            ${
              variations.length > 0
                ? `
                <div class="mb-3">
                  <label class="form-label">Select Variation:</label>
                  <select id="variationSelect" class="form-select">
                    ${variations.map(v => `<option value="${v}">${v}</option>`).join('')}
                  </select>
                </div>
                `
                : ""
            }

            <div class="mb-3">
              <label class="form-label">Quantity:</label>
              <input type="number" id="quantityInput" class="form-control" value="1" min="1">
            </div>
          </div>
          <div class="modal-footer justify-content-center">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" class="btn btn-success" id="confirmAddBtn">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Remove existing modal if any
  const existingModal = document.getElementById('cartPromptModal');
  if (existingModal) existingModal.remove();

  // Append modal to body
  document.body.insertAdjacentHTML('beforeend', modalHtml);

  // Show modal
  const modal = new bootstrap.Modal(document.getElementById('cartPromptModal'));
  modal.show();

  // Confirm Add to Cart button logic
  document.getElementById('confirmAddBtn').onclick = function () {
    const qty = parseInt(document.getElementById('quantityInput').value) || 1;
    const selectedVariation = variations.length > 0 ? document.getElementById('variationSelect').value : null;
    finalizeAddToCart(product, qty, selectedVariation);
    modal.hide();
  };
}

// Final step - add to cart logic
function finalizeAddToCart(product, quantity, variation) {
  let cart = getLS('cart') || [];

  // Check if same product + variation exists
  const existing = cart.find(
    item => item.id === product.id && item.variation === (variation || "")
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      ...product,
      quantity,
      variation: variation || ""
    });
  }

  setLS('cart', cart);

  // Show confirmation modal
  showAddToCartModal(product.name, quantity, variation);
}

// Confirmation modal after final add
function showAddToCartModal(productName, qty, variation) {
  const modalHtml = `
    <div class="modal fade" id="cartModal" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header bg-success text-white">
            <h5 class="modal-title">Item Added to Cart</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body text-center">
            <p><strong>${productName}</strong> ${
              variation ? `(${variation})` : ""
            } has been added to your cart.</p>
            <p>Quantity: ${qty}</p>
            <img src="images/check.png" alt="success" width="60" class="mb-2">
          </div>
          <div class="modal-footer justify-content-center">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Continue Shopping</button>
            <a href="profile.html" class="btn btn-primary">Go to Cart</a>
          </div>
        </div>
      </div>
    </div>
  `;

  const existingModal = document.getElementById('cartModal');
  if (existingModal) existingModal.remove();

  document.body.insertAdjacentHTML('beforeend', modalHtml);
  const modal = new bootstrap.Modal(document.getElementById('cartModal'));
  modal.show();
}

function loadCartList(){
  const container = document.getElementById('cartList');
  if (!container) return;
  const cart = getLS('cart') || [];
  if (cart.length === 0) { container.innerHTML = '<p>Your cart is empty.</p>'; updateOrderSummary(); return; }

  container.innerHTML = '';
  cart.forEach((item, idx)=>{
    const row = document.createElement('div');
    row.className = 'card mb-2 p-2';
    row.innerHTML = `
      <div class="d-flex">
        <img src="${item.image}" width="96" height="72" class="rounded me-3" style="object-fit:cover">
        <div class="flex-grow-1">
          <h6>${item.name}</h6>
          <p class="small text-muted">${item.shop}</p>
          <p class="fw-bold mb-1">₱${item.price}</p>
          <div class="d-flex align-items-center gap-2">
            <input type="number" min="1" value="${item.quantity}" class="form-control form-control-sm w-25" onchange="updateCartQuantity(${idx}, this.value)">
            <button class="btn btn-sm btn-danger" onclick="removeCartItem(${idx})">Remove</button>
          </div>
        </div>
      </div>
    `;
    container.appendChild(row);
  });

  const total = cart.reduce((s,i)=>s + (i.price*i.quantity),0);
  const footer = document.createElement('div');
  footer.className = 'mt-3';
  footer.innerHTML = `<div class="d-flex justify-content-between align-items-center">
    <div><strong>Total: ₱${total.toLocaleString('en-PH', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</strong></div>
    <div><button class="btn btn-success" onclick="proceedToCheckout()">Proceed to Checkout</button></div>
  </div>`;
  container.appendChild(footer);
  updateOrderSummary();
}

function updateCartQuantity(index, newQty){
  const cart = getLS('cart') || [];
  cart[index].quantity = parseInt(newQty) || 1;
  setLS('cart', cart);
  loadCartList();
  updateOrderSummary();
}

function removeCartItem(index){
  let cart = getLS('cart') || [];
  const removed = cart.splice(index,1)[0];
  setLS('cart', cart);
  alert(`${removed.name} removed from cart.`);
  loadCartList();
  updateOrderSummary();
}

// ------------------ CHECKOUT & ToPay ------------------
function proceedToCheckout(){
  const cart = getLS('cart') || [];
  if (cart.length === 0){ alert('Cart is empty'); return; }
  // move items to toPay
  const toPay = getLS('toPay') || [];
  // create order entries with orderId and total
  const order = {
    orderId: 'ORD' + Date.now(),
    items: cart,
    total: cart.reduce((s,i)=> s + (i.price*i.quantity), 0),
    createdAt: new Date().toISOString()
  };
  toPay.push(order);
  setLS('toPay', toPay);
  // clear cart
  setLS('cart', []);
  alert('Proceeding to payment. Order is in To Pay.');
  // refresh profile views if on profile page
  loadAllProfileTabs();
}

// Pay modal trigger from ToPay list
function loadToPayList(){
  const container = document.getElementById('toPayList');
  if (!container) return;
  const toPay = getLS('toPay') || [];
  container.innerHTML = '';
  if (toPay.length === 0){ container.innerHTML = '<p>No pending payments.</p>'; return; }

  toPay.forEach((order, idx)=>{
    const card = document.createElement('div');
    card.className = 'card mb-2 p-2';
    card.innerHTML = `
      <div>
        <div class="d-flex justify-content-between">
          <div><strong>Order:</strong> ${order.orderId} <div class="small text-muted">${new Date(order.createdAt).toLocaleString()}</div></div>
          <div><strong>₱${order.total}</strong></div>
        </div>
        <div class="mt-2">
          ${order.items.map(it=>`<div class="d-flex align-items-center mb-1"><img src="${it.image}" width="64" height="48" style="object-fit:cover" class="me-2"> <div><div>${it.name}</div><div class="small text-muted">x${it.quantity}</div></div></div>`).join('')}
        </div>
        <div class="mt-2 d-flex gap-2">
          <button class="btn btn-primary btn-sm" onclick="openPaymentModal(${idx})">Pay</button>
          <button class="btn btn-outline-danger btn-sm" onclick="cancelOrderFromToPay(${idx})">Cancel Order</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function openPaymentModal(orderIndex){
  // save selected order index for pay completion
  sessionStorage.setItem('selectedToPayIndex', orderIndex);
  const modal = new bootstrap.Modal(document.getElementById('paymentModal'));
  modal.show();
}

function completePayment(method){
  // move selected to shipping
  const idx = parseInt(sessionStorage.getItem('selectedToPayIndex'));
  const toPay = getLS('toPay') || [];
  if (isNaN(idx) || !toPay[idx]){ alert('Order not found'); return; }
  const order = toPay.splice(idx,1)[0];
  // create shipping entry with status steps
  const shipping = getLS('shipping') || [];
  const shipEntry = {
    orderId: order.orderId,
    items: order.items,
    total: order.total,
    paymentMethod: method,
    status: 'Packed', // initial
    createdAt: new Date().toISOString()
  };
  shipping.push(shipEntry);
  setLS('shipping', shipping);
  setLS('toPay', toPay);
  // close modal
  bootstrap.Modal.getInstance(document.getElementById('paymentModal'))?.hide();
  alert(`Payment completed with ${method}. Order is now in Shipping.`);
  loadAllProfileTabs();
}

// allow cancel from toPay (move to returns or canceled)
function cancelOrderFromToPay(idx){
  const toPay = getLS('toPay') || [];
  const order = toPay.splice(idx,1)[0];
  setLS('toPay', toPay);
  const returns = getLS('returns') || [];
  returns.push({...order, reason:'Canceled before payment', date: new Date().toISOString()});
  setLS('returns', returns);
  alert('Order canceled.');
  loadAllProfileTabs();
}

// ------------------ SHIPPING (monitor & advance status) ------------------
function loadShippingList(){
  const container = document.getElementById('shippingList');
  if (!container) return;
  const shipping = getLS('shipping') || [];
  container.innerHTML = '';
  if (shipping.length === 0){ container.innerHTML = '<p>No shipping items.</p>'; return; }

  shipping.forEach((s, idx)=>{
    const card = document.createElement('div');
    card.className = 'card mb-2 p-2';
    card.innerHTML = `
      <div class="d-flex justify-content-between">
        <div><strong>Order:</strong> ${s.orderId} <div class="small text-muted">${new Date(s.createdAt).toLocaleString()}</div></div>
        <div><strong>Status:</strong> ${s.status}</div>
      </div>
      <div class="mt-2">
        ${s.items.map(it=>`<div class="d-flex align-items-center mb-1"><img src="${it.image}" width="64" height="48" style="object-fit:cover" class="me-2"> <div><div>${it.name}</div><div class="small text-muted">x${it.quantity}</div></div></div>`).join('')}
      </div>
      <div class="mt-2 d-flex gap-2">
        <button class="btn btn-sm btn-outline-primary" onclick="advanceShippingStatus(${idx})">Advance Status</button>
        <button class="btn btn-sm btn-outline-danger" onclick="cancelShippingOrder(${idx})">Cancel / Return</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function advanceShippingStatus(index){
  const shipping = getLS('shipping') || [];
  if (!shipping[index]) return;
  const steps = ['Packed','Shipped','Out for Delivery'];
  const current = shipping[index].status;
  const next = steps[steps.indexOf(current)+1] || 'Out for Delivery';
  shipping[index].status = next;
  setLS('shipping', shipping);
  // if now Out for Delivery, move to toReceive automatically (simulate)
  if (next === 'Out for Delivery'){
    const toReceive = getLS('toReceive') || [];
    toReceive.push({...shipping[index], outForDeliveryAt: new Date().toISOString()});
    // remove from shipping
    shipping.splice(index,1);
    setLS('shipping', shipping);
    setLS('toReceive', toReceive);
    alert('Order is out for delivery and moved to To Receive.');
  }
  loadAllProfileTabs();
}

function cancelShippingOrder(index){
  const shipping = getLS('shipping') || [];
  const item = shipping.splice(index,1)[0];
  setLS('shipping', shipping);
  const returns = getLS('returns') || [];
  returns.push({...item, date: new Date().toISOString(), reason:'Canceled during shipping'});
  setLS('returns', returns);
  alert('Order canceled and moved to Returns.');
  loadAllProfileTabs();
}

// ------------------ To Receive (mark as received) ------------------
function loadToReceiveList(){
  const container = document.getElementById('toReceiveList');
  if (!container) return;
  const toReceive = getLS('toReceive') || [];
  container.innerHTML = '';
  if (toReceive.length === 0){ container.innerHTML = '<p>No items to receive.</p>'; return; }

  toReceive.forEach((r, idx)=>{
    const card = document.createElement('div');
    card.className = 'card mb-2 p-2';
    card.innerHTML = `
      <div class="d-flex justify-content-between">
        <div><strong>Order:</strong> ${r.orderId} <div class="small text-muted">Out for delivery: ${new Date(r.outForDeliveryAt).toLocaleString()}</div></div>
        <div><strong>Action:</strong></div>
      </div>
      <div class="mt-2">
        ${r.items.map(it=>`<div class="d-flex align-items-center mb-1"><img src="${it.image}" width="64" height="48" style="object-fit:cover" class="me-2"> <div><div>${it.name}</div><div class="small text-muted">x${it.quantity}</div></div></div>`).join('')}
      </div>
      <div class="mt-2 d-flex gap-2">
        <button class="btn btn-success btn-sm" onclick="markAsReceived(${idx})">Mark as Received</button>
        <button class="btn btn-outline-danger btn-sm" onclick="returnOrder(${idx})">Return Order</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function markAsReceived(index){
  const toReceive = getLS('toReceive') || [];
  const entry = toReceive.splice(index,1)[0];
  setLS('toReceive', toReceive);
  // move to toReview
  const toReview = getLS('toReview') || [];
  toReview.push({...entry, receivedAt: new Date().toISOString()});
  setLS('toReview', toReview);
  alert('Marked as received. You can now review the items.');
  loadAllProfileTabs();
}

function returnOrder(index){
  const toReceive = getLS('toReceive') || [];
  const entry = toReceive.splice(index,1)[0];
  setLS('toReceive', toReceive);
  const returns = getLS('returns') || [];
  returns.push({...entry, date: new Date().toISOString(), reason:'Returned on delivery'});
  setLS('returns', returns);
  alert('Order returned.');
  loadAllProfileTabs();
}

// ------------------ To Review (leave reviews) ------------------
function loadToReviewList(){
  const container = document.getElementById('toReviewList');
  if (!container) return;
  const toReview = getLS('toReview') || [];
  container.innerHTML = '';
  if (toReview.length === 0){ container.innerHTML = '<p>No items to review.</p>'; return; }

  toReview.forEach((r, idx)=>{
    const card = document.createElement('div');
    card.className = 'card mb-2 p-2';
    card.innerHTML = `
      <div><strong>Order:</strong> ${r.orderId} <div class="small text-muted">Received: ${new Date(r.receivedAt).toLocaleString()}</div></div>
      <div class="mt-2">
        ${r.items.map((it, i)=>`<div class="mb-2"><div class="d-flex align-items-center"><img src="${it.image}" width="64" height="48" class="me-2" style="object-fit:cover"><div><div>${it.name}</div><div class="small text-muted">x${it.quantity}</div></div></div>
            <div class="mt-1"><button class="btn btn-outline-primary btn-sm" onclick="openReviewPrompt(${r.orderId}, ${it.id})">Leave Review</button></div>
        </div>`).join('')}
      </div>
      <div class="mt-2">
        <button class="btn btn-secondary btn-sm" onclick="archiveOrderFromReview('${r.orderId}')">Archive (done)</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function openReviewPrompt(orderId, productId){
  const user = getLS('user') || {name:'User'};
  const rating = prompt('Rate this product 1-5 stars (enter 1-5):');
  if (!rating) return;
  const text = prompt('Write a short review:') || '';
  const reviews = getLS('reviews') || {};
  if (!reviews[productId]) reviews[productId] = [];
  reviews[productId].push({user:user.name, rating: Math.min(5, Math.max(1, parseInt(rating))), text});
  setLS('reviews', reviews);
  alert('Thank you for your review!');
  loadAllProfileTabs();
}

// archive order from toReview (moves to returns? or simply remove)
function archiveOrderFromReview(orderId){
  let toReview = getLS('toReview') || [];
  toReview = toReview.filter(r => r.orderId !== orderId);
  setLS('toReview', toReview);
  alert('Order archived after review.');
  loadAllProfileTabs();
}

// ------------------ RETURNS list ------------------
function loadReturnsList(){
  const container = document.getElementById('returnsList');
  if (!container) return;
  const returns = getLS('returns') || [];
  container.innerHTML = '';
  if (returns.length === 0){ container.innerHTML = '<p>No returned or canceled orders.</p>'; return; }

  returns.forEach(r=>{
    const card = document.createElement('div');
    card.className = 'card mb-2 p-2';
    card.innerHTML = `<div><strong>Order:</strong> ${r.orderId || 'N/A'} <div class="small text-muted">${r.date ? new Date(r.date).toLocaleString() : ''}</div></div>
    <div class="mt-2">${(r.items||[]).map(it=>`<div class="d-flex align-items-center mb-1"><img src="${it.image}" width="64" height="48" style="object-fit:cover" class="me-2"> <div>${it.name}<div class="small text-muted">x${it.quantity}</div></div></div>`).join('')}</div>
    <div class="mt-2"><small class="text-muted">${r.reason || 'Returned / canceled'}</small></div>`;
    container.appendChild(card);
  });
}

// ------------------ CANCEL / RETURN FROM anywhere utility ------------------
function moveOrderToReturns(order, reason='User canceled'){
  const returns = getLS('returns') || [];
  returns.push({...order, reason, date: new Date().toISOString()});
  setLS('returns', returns);
}

// ------------------ PROFILE: load summary & all tabs ------------------
function initProfilePage(){
  // require login
  if (localStorage.getItem('loggedIn') !== 'true'){ alert('Please login to view profile.'); sessionStorage.setItem('afterLogin','profile.html'); window.location.href = 'login.html'; return; }
  loadNavbar();
  // load profile info
  const user = getLS('user') || {name:'User', email:''};
  document.getElementById('profileName').textContent = user.name || 'User';
  document.getElementById('profileEmail').textContent = user.email || '';
  // load all tabs content
  loadAllProfileTabs();
}

function loadAllProfileTabs(){
  loadCartList();
  loadToPayList();
  loadShippingList();
  loadToReceiveList();
  loadToReviewList();
  loadReturnsList();
  updateOrderSummary();
}

// small order summary
function updateOrderSummary(){
  const cart = getLS('cart') || [];
  const toPay = getLS('toPay') || [];
  const shipping = getLS('shipping') || [];
  const toReceive = getLS('toReceive') || [];
  const toReview = getLS('toReview') || [];
  const returns = getLS('returns') || [];
  const parts = [];
  if (cart.length) parts.push(`${cart.length} in cart`);
  if (toPay.length) parts.push(`${toPay.length} to pay`);
  if (shipping.length) parts.push(`${shipping.length} shipping`);
  if (toReceive.length) parts.push(`${toReceive.length} to receive`);
  if (toReview.length) parts.push(`${toReview.length} to review`);
  if (returns.length) parts.push(`${returns.length} returns`);
  const summary = parts.length ? parts.join(' • ') : 'No orders yet.';
  const el = document.getElementById('orderSummary');
  if (el) el.textContent = summary;
}

// ------------------ LOGOUT ------------------
function logout(){
  localStorage.removeItem('loggedIn');
  loadNavbar();
  window.location.href = 'index.html';
}

// ------------------ Buy Now (quick single-order flow) ------------------
function buyNow(productId){
  if (localStorage.getItem('loggedIn') !== 'true'){
    sessionStorage.setItem('afterLogin', window.location.href);
    alert('Please login to buy.');
    window.location.href = 'login.html';
    return;
  }
  // create a toPay order with single item
  const product = getProductById(productId);
  const order = {
    orderId: 'ORD' + Date.now(),
    items: [{id:product.id, name:product.name, price:product.price, image:product.image, quantity:1, shop:product.shop}],
    total: product.price,
    createdAt: new Date().toISOString()
  };
  const toPay = getLS('toPay') || [];
  toPay.push(order);
  setLS('toPay', toPay);
  alert('Order created. Please go to Profile > To Pay to complete payment.');
  // redirect to profile
  window.location.href = 'profile.html';
}

// ------------------ Page initializers (for pages that include search/filter) ------------------
function initCommonForSearch(){
  loadNavbar();
  // wire search/filter events (some pages have them in header)
  document.getElementById('searchInput')?.addEventListener('input', ()=>{ loadProducts(); });
  document.getElementById('filterSelect')?.addEventListener('change', ()=>{ loadProducts(); });
}

// ------------------ Generic page init functions (wired by onload on each page) ------------------
function initIndexPage(){ initIndex(); }
function initProduct(){ initProductPage(); }
function initProfile(){ initProfilePage(); }

// There are multiple onload entry calls used in HTML: initIndex, initProductPage, initAuthPage, initProfilePage.
// To be safe, also bind DOMContentLoaded to call loaders if corresponding elements exist:
document.addEventListener('DOMContentLoaded', ()=>{
  loadNavbar();
  // attempt to populate product grid if present
  if (document.getElementById('productGrid')) loadProducts();
  // product details
  if (document.getElementById('productDetails')) loadProductDetails();
  // auth forms
  if (document.getElementById('signupForm')) document.getElementById('signupForm').addEventListener('submit', function(e){ e.preventDefault(); document.getElementById('signupForm').dispatchEvent(new Event('submit'))});
  // login form handled in initAuthPage via initAuthPage call bound on load in html
});

// Expose functions globally needed by inline onclicks
window.viewProduct = viewProduct;
window.addToCart = addToCart;
window.buyNow = buyNow;
window.loadProducts = loadProducts;
window.loadProductDetails = loadProductDetails;
window.initIndex = initIndex;
window.initProductPage = initProductPage;
window.initAuthPage = initAuthPage;
window.initProfilePage = initProfilePage;
window.onSearchChange = onSearchChange;
window.onFilterChange = onFilterChange;
window.openPaymentModal = openPaymentModal;
window.completePayment = completePayment;
window.advanceShippingStatus = advanceShippingStatus;
window.markAsReceived = markAsReceived;
window.openReviewPrompt = openReviewPrompt;
window.proceedToCheckout = proceedToCheckout;
window.updateCartQuantity = updateCartQuantity;
window.removeCartItem = removeCartItem;
window.logout = logout;
window.loadAllProfileTabs = loadAllProfileTabs;
window.cancelOrderFromToPay = cancelOrderFromToPay;
window.cancelShippingOrder = cancelShippingOrder;
window.returnOrder = returnOrder;
window.archiveOrderFromReview = archiveOrderFromReview;