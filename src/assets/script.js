class FruitStand {
  constructor() {
    this.cart = {}; // Empty cart initially
    this.cashReceived = 0;
    this.init();
  }

  init() {
    this.updateCartDisplay();
    this.updateCheckout();
    this.bindEvents();
  }

  bindEvents() {
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const product = e.target.dataset.product;
        const price = parseInt(e.target.dataset.price);
        this.addToCart(product, price);
      });
    });

    // Quantity controls
    document.querySelectorAll('.quantity-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const product = e.target.dataset.product;
        const action = e.target.classList.contains('plus') ? 'increase' : 'decrease';
        this.updateQuantity(product, action);
      });
    });

    // Remove buttons
    document.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const product = e.target.dataset.product;
        this.removeFromCart(product);
      });
    });

    // Cash input and submit
    document.getElementById('cash-received').addEventListener('input', (e) => {
      this.cashReceived = parseFloat(e.target.value) || 0;
    });

    document.getElementById('submit-btn').addEventListener('click', () => {
      this.processPayment();
    });
  }

  addToCart(product, price) {
    const productNames = {
      cherries: 'Carton of Cherries',
      strawberries: 'Carton of Strawberries',
      oranges: 'Bag of Oranges'
    };

    if (this.cart[product]) {
      this.cart[product].quantity += 1;
    } else {
      this.cart[product] = {
        name: productNames[product],
        price: price,
        quantity: 1
      };
    }

    this.updateCartDisplay();
    this.updateCheckout();
  }

  updateQuantity(product, action) {
    if (!this.cart[product]) return;

    if (action === 'increase') {
      this.cart[product].quantity += 1;
    } else if (action === 'decrease') {
      this.cart[product].quantity -= 1;
      if (this.cart[product].quantity <= 0) {
        delete this.cart[product];
      }
    }

    this.updateCartDisplay();
    this.updateCheckout();
  }

  removeFromCart(product) {
    delete this.cart[product];
    this.updateCartDisplay();
    this.updateCheckout();
  }

  updateCartDisplay() {
    const cartItems = document.querySelectorAll('.cart-item');
    const cartGrid = document.querySelector('.cart-grid');
    
    // Hide all cart items initially
    cartItems.forEach(item => {
      item.style.display = 'none';
    });

    // Show only items that are in the cart
    Object.keys(this.cart).forEach(product => {
      const cartData = this.cart[product];
      const cartItem = Array.from(cartItems).find(item => 
        item.querySelector('h3').textContent === cartData.name
      );
      
      if (cartItem) {
        cartItem.querySelector('.quantity-value').textContent = cartData.quantity;
        cartItem.querySelector('.item-total').textContent = `total: $${cartData.price * cartData.quantity}`;
        cartItem.style.display = 'block';
      }
    });

    // Show empty message if cart is empty
    const emptyCartMessage = document.querySelector('.empty-cart-message');
    if (Object.keys(this.cart).length === 0) {
      if (!emptyCartMessage) {
        const message = document.createElement('div');
        message.className = 'empty-cart-message';
        message.textContent = 'Your cart is empty. Add some fruits!';
        cartGrid.appendChild(message);
      }
    } else if (emptyCartMessage) {
      emptyCartMessage.remove();
    }
  }

  calculateTotal() {
    return Object.values(this.cart).reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  }

  updateCheckout() {
    const total = this.calculateTotal();
    document.getElementById('cart-total').textContent = `$${total}`;
  }

  processPayment() {
  const total = this.calculateTotal();
  const cashReceived = this.cashReceived;
  
  if (total === 0) {
    alert('Your cart is empty! Please add some items before checkout.');
    return;
  }

  // Show the receipt section
  const receipt = document.getElementById('receipt');
  receipt.style.display = 'block';

  if (cashReceived < total) {
    const remaining = total - cashReceived;
    document.getElementById('receipt-cash').textContent = `$${cashReceived}`;
    document.getElementById('remaining-balance').textContent = `-$${remaining}`;
    document.getElementById('remaining-balance').style.color = '#dc3545';
    
    // Show payment message
    document.getElementById('receipt-message').style.display = 'block';
    document.getElementById('receipt-message').textContent = 'Please pay additional amount.';
    
    document.getElementById('final-cash').textContent = '$0';
    document.getElementById('cash-returned').textContent = '$0';
    document.getElementById('thank-you').style.display = 'none';
  } else {
    const change = cashReceived - total;
    document.getElementById('receipt-cash').textContent = `$${cashReceived}`;
    document.getElementById('remaining-balance').textContent = '$0';
    document.getElementById('remaining-balance').style.color = 'inherit';
    
    // Hide payment message for successful payment
    document.getElementById('receipt-message').style.display = 'none';
    
    document.getElementById('final-cash').textContent = `$${cashReceived}`;
    document.getElementById('cash-returned').textContent = `$${change}`;
    document.getElementById('thank-you').style.display = 'block';
  }
}
}

// Initialize the fruit stand when the page loads
document.addEventListener('DOMContentLoaded', () => {
  new FruitStand();
});