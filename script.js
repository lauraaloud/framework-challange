
// ---------- ORDER SUMMARY ----------

const subtotalElement = document.getElementById('subtotal');
const taxElement = document.getElementById('tax');
const totalElement = document.getElementById('total');
const itemCount = document.getElementById('item-count');
const placeOrder = document.getElementById('place-order');

const taxRate = 0.06;

// Formats prices as dollar amounts
function formatPrice(amount) {
  return '$' + amount.toFixed(2);
}

// Updates product prices, quantities, and order totals
function updateOrder() {
  let subtotal = 0;
  let count = 0;

  const products = document.querySelectorAll('.product');

  products.forEach(product => {
    const price = Number(product.dataset.price);
    const quantity = Number(product.querySelector('.quantity').value);
    const itemTotal = price * quantity;

    subtotal += itemTotal;
    count += quantity;

    product.querySelector('.product-price').textContent =
        formatPrice(itemTotal);
  });

  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  subtotalElement.textContent = formatPrice(subtotal);
  taxElement.textContent = formatPrice(tax);
  totalElement.textContent = formatPrice(total);
  itemCount.textContent = count;

  // Prevents placing an empty order
  placeOrder.disabled = count === 0;
  placeOrder.textContent = count === 0 ? 'Your bag is empty' : 'Place Order';
}

// ---------- QUANTITY CONTROLS ----------

document.querySelectorAll('.quantity').forEach(select => {
  select.addEventListener('change', updateOrder);
});

// ---------- REMOVE ITEMS ----------

document.querySelectorAll('.remove-item').forEach(button => {
  button.addEventListener('click', () => {
    const product = button.closest('.product');

    product.remove();
    updateOrder();

    // Displays a message if the bag is empty
    if (document.querySelectorAll('.product').length === 0) {
      const message = document.createElement('p');

      message.textContent = 'Your shopping bag is currently empty.';
      message.classList.add('has-text-centered', 'py-5');

      document.querySelector('.order-items').appendChild(message);
    }
  });
});

// ---------- ORDER CONFIRMATION ----------

placeOrder.addEventListener('click', () => {
  if (placeOrder.disabled) {
    return;
  }

  // Displays the confirmation banner
  const heading = document.querySelector('.page-heading');

  heading.innerHTML = `
        <div class="confirmation-banner">
            <div class="confirmation-check" aria-hidden="true">
                <svg width="36" height="36" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor"
                     stroke-width="1.5" stroke-linecap="round"
                     stroke-linejoin="round">
                    <path d="M5 12l4 4L19 6"/>
                </svg>
            </div>

            <h1 class="title is-2" tabindex="-1">Order placed!</h1>

            <p class="subtitle is-6">
                Thank you for shopping with us!
            </p>

            <p>Estimated delivery: 3–5 business days</p>
        </div>
    `;

  // Updates the header and page title
  document.querySelector('.breadcrumb').remove();
  document.querySelector('.secure-checkout').textContent = 'Order Confirmation';

  document.title = 'Lululemon | Order Confirmation';

  // Changes the shopping bag into purchased items
  document.querySelector('.order-items h2').textContent =
      `Your purchased items (${itemCount.textContent})`;

  // Replaces editing controls with purchased quantities
  document.querySelectorAll('.product').forEach(product => {
    const quantity = product.querySelector('.quantity').value;
    const controls = product.querySelector('.field');
    const quantityText = document.createElement('p');

    quantityText.textContent = `Quantity: ${quantity}`;
    controls.replaceWith(quantityText);
  });

  // Changes the order summary into a receipt
  document.querySelector('.order-summary h2').textContent = 'Order receipt';

  document.querySelector('.summary-row.total span').textContent = 'Order total';

  placeOrder.remove();

  document.querySelector('.checkout-note').textContent =
      'This was a student demonstration. No payment was processed.';

  // Moves focus to the confirmation heading
  heading.querySelector('h1').focus();
  window.scrollTo(0, 0);
}, {once: true});

// ---------- ACCESSIBILITY ----------

// Announces total changes to screen readers
totalElement.setAttribute('aria-live', 'polite');

// ---------- INITIAL SETUP ----------

updateOrder();
