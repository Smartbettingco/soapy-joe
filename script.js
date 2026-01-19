let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartDisplay();
}

function addToCart(type, scent) {
  if (!scent) {
    alert('Please choose a scent');
    return;
  }

  let item = {
    type: type,
    scent: scent,
    price: type === 'single' ? 5 : 15
  };

  cart.push(item);
  saveCart();
  alert('Added to cart!');
}

function updateCartDisplay() {
  const countEl = document.getElementById('cart-count');
  if (countEl) countEl.textContent = cart.length;

  const itemsEl = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p>Your cart is empty.</p>';
    totalEl.textContent = 'Total: $0';
    return;
  }

  let html = '';
  let total = 0;

  cart.forEach((item, index) => {
    html += `<p>${item.type === 'single' ? '1 bar' : '3-pack'}: ${item.scent} - $${item.price} 
             <button onclick="removeFromCart(${index})">Remove</button></p>`;
    total += item.price;
  });

  itemsEl.innerHTML = html;
  totalEl.textContent = `Total: $${total}`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartDisplay();
}

function prefillForm() {
  if (cart.length === 0) return;

  let orderSummary = cart.map(item => 
    `${item.type === 'single' ? '1 bar' : '3-pack'} ${item.scent} ($${item.price})`
  ).join(' + ');

  let total = cart.reduce((sum, item) => sum + item.price, 0);

  const iframe = document.getElementById('checkout-form');
  if (!iframe) return;

  let src = iframe.src;

  // Remove existing params if any
  src = src.split('?')[0] + '?embedded=true';

  // Add pre-fill
  const orderParam = encodeURIComponent(orderSummary);
  const totalParam = encodeURIComponent('$' + total);

  src += `&entry.1127718022=${orderParam}&entry.194512907=${totalParam}`;

  iframe.src = src;
}

// Run on page load for cart and nav count
window.addEventListener('load', () => {
  updateCartDisplay();
});