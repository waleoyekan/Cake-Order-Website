/*=============== SHOW & CLOSE MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  });
}

if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
}

/*=============== REMOVE MOBILE MENU ===============*/
const navLinks = document.querySelectorAll('.nav__link');

const linkAction = () => {
  navMenu.classList.remove('show-menu');
};
navLinks.forEach(link => link.addEventListener('click', linkAction));

/*=============== HOME SWIPER ===============*/
const homeSwiper = new Swiper('.home__swiper', {
  loop: true,
  spaceBetween: 20,
  slidesPerView: 1,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  effect: 'fade',
  fadeEffect: {
    crossFade: true,
  },
});

/*=============== CHANGE HEADER STYLES ===============*/
const scrollHeader = () => {
  const header = document.getElementById('header');
  if (window.scrollY >= 50) {
    header.classList.add('scroll-header');
  } else {
    header.classList.remove('scroll-header');
  }
};
window.addEventListener('scroll', scrollHeader);

/*=============== PRODUCTS SWIPER ===============*/
let productSwiper = new Swiper('.product__swiper', {
  loop: false,
  spaceBetween: 20,
  slidesPerView: 1,
  grabCursor: true,
  pagination: {
    el: '.product__swiper .swiper-pagination',
    clickable: true,
  },
  breakpoints: {
    576: { slidesPerView: 2 },
    968: { slidesPerView: 3 },
  },
});

/*=============== PRODUCT FILTER ===============*/
const filterButtons = document.querySelectorAll('.product__filter-btn');
const productCards = document.querySelectorAll('.product__card');

function filterProducts(category) {
  productCards.forEach(card => {
    if (card.dataset.category === category) {
      card.classList.remove('hidden');
      card.style.display = '';
    } else {
      card.classList.add('hidden');
      card.style.display = 'none';
    }
  });

  // Reinitialize swiper after filtering
  if (productSwiper) {
    productSwiper.destroy(true, true);
  }
  
  productSwiper = new Swiper('.product__swiper', {
    loop: false,
    spaceBetween: 20,
    slidesPerView: 1,
    grabCursor: true,
    pagination: {
      el: '.product__swiper .swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },
    breakpoints: {
      576: { slidesPerView: 2 },
      968: { slidesPerView: 3 },
    },
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active class
    document.querySelector('.active-filter').classList.remove('active-filter');
    btn.classList.add('active-filter');
    
    // Filter products
    filterProducts(btn.dataset.filter);
  });
});

// Initial filter
filterProducts('strawberry');

/*=============== NEW SWIPER ===============*/
const newSwiper = new Swiper('.new__swiper', {
  loop: true,
  spaceBetween: 20,
  slidesPerView: 1,
  grabCursor: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.new__swiper .swiper-pagination',
    clickable: true,
  },
  breakpoints: {
    576: { slidesPerView: 2 },
    968: { slidesPerView: 3 },
  },
});

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () => {
  const scrollBtn = document.getElementById('scroll-up');
  if (window.scrollY >= 350) {
    scrollBtn.classList.add('show-scroll');
  } else {
    scrollBtn.classList.remove('show-scroll');
  }
};
window.addEventListener('scroll', scrollUp);

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
  const scrollDown = window.scrollY;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight,
          sectionTop = section.offsetTop - 58,
          sectionId = section.getAttribute('id'),
          link = document.querySelector('.nav__link[href*=' + sectionId + ']');

    if (link) {
      if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
        link.classList.add('active-link');
      } else {
        link.classList.remove('active-link');
      }
    }
  });
};
window.addEventListener('scroll', scrollActive);

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
  origin: 'top',
  distance: '60px',
  duration: 2000,
  delay: 300,
  reset: false,
});

sr.reveal('.home__data', { origin: 'left' });
sr.reveal('.home__images', { origin: 'right', delay: 500 });
sr.reveal('.about__data', { origin: 'left' });
sr.reveal('.about__images', { origin: 'right', delay: 400 });
sr.reveal('.section__title', { origin: 'top' });
sr.reveal('.product__filters', { origin: 'top', delay: 200 });
sr.reveal('.product__content', { origin: 'bottom', delay: 400 });
sr.reveal('.new__data', { origin: 'left' });
sr.reveal('.new__content', { origin: 'right', delay: 400 });
sr.reveal('.contact__info', { origin: 'left' });
sr.reveal('.contact__map', { origin: 'right', delay: 400 });
sr.reveal('.footer__container', { origin: 'bottom' });

/*=============== CART SYSTEM ===============*/
let cart = JSON.parse(localStorage.getItem('deliziaCart')) || [];

const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartBtn = document.getElementById('cart-btn');
const cartCloseBtn = document.getElementById('cart-close');
const cartItemsContainer = document.getElementById('cart-items');
const cartEmptyMsg = document.getElementById('cart-empty');
const cartTotalPrice = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');

// Open/Close Cart
function openCart() {
  cartSidebar.classList.add('show-cart');
  cartOverlay.classList.add('show-overlay');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('show-cart');
  cartOverlay.classList.remove('show-overlay');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartCloseBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// Save cart to localStorage
function saveCart() {
  localStorage.setItem('deliziaCart', JSON.stringify(cart));
}

// Format Naira price
function formatNaira(amount) {
  return '₦' + amount.toLocaleString('en-NG');
}

// Add to cart
function addToCart(name, price, imgSrc) {
  const existing = cart.find(item => item.name === name);
  
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price: parseInt(price), qty: 1, img: imgSrc });
  }
  
  saveCart();
  renderCart();
  showToast(`${name} added to cart!`);
}

// Remove from cart
function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  saveCart();
  renderCart();
}

// Update quantity
function updateQty(name, delta) {
  const item = cart.find(item => item.name === name);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(name);
      return;
    }
  }
  saveCart();
  renderCart();
}

// Render cart
function renderCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  // Update count badge
  cartCount.textContent = totalItems;

  // Update total price
  cartTotalPrice.textContent = formatNaira(totalPrice);

  // Show/hide empty message
  if (cart.length === 0) {
    cartEmptyMsg.style.display = 'block';
    cartItemsContainer.innerHTML = '';
    cartItemsContainer.appendChild(cartEmptyMsg);
    return;
  }

  cartEmptyMsg.style.display = 'none';

  let html = '';
  cart.forEach(item => {
    html += `
      <div class="cart__item">
        <img src="${item.img}" alt="${item.name}" class="cart__item-img">
        <div class="cart__item-info">
          <span class="cart__item-name">${item.name}</span>
          <span class="cart__item-price">${formatNaira(item.price * item.qty)}</span>
        </div>
        <div class="cart__item-controls">
          <button class="cart__item-qty-btn" onclick="updateQty('${item.name}', -1)" aria-label="Decrease quantity">
            <i class="ri-subtract-line"></i>
          </button>
          <span class="cart__item-qty">${item.qty}</span>
          <button class="cart__item-qty-btn" onclick="updateQty('${item.name}', 1)" aria-label="Increase quantity">
            <i class="ri-add-line"></i>
          </button>
          <button class="cart__item-remove" onclick="removeFromCart('${item.name}')" aria-label="Remove item">
            <i class="ri-delete-bin-line"></i>
          </button>
        </div>
      </div>
    `;
  });

  cartItemsContainer.innerHTML = html;
}

// Add to cart button listeners
document.querySelectorAll('.product__add').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const card = e.target.closest('.product__card');
    const name = card.dataset.name;
    const price = card.dataset.price;
    const img = card.querySelector('.product__img').src;
    addToCart(name, price, img);
  });
});

// Toast notification
function showToast(message) {
  // Remove existing toast
  const existingToast = document.querySelector('.toast');
  if (existingToast) existingToast.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="ri-check-line"></i> ${message}`;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add('show-toast'), 10);
  setTimeout(() => {
    toast.classList.remove('show-toast');
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// Initialize cart render
renderCart();

/*=============== ORDER MODAL ===============*/
const orderModal = document.getElementById('order-modal');
const modalOverlay = document.getElementById('modal-overlay');
const modalCloseBtn = document.getElementById('modal-close');
const orderForm = document.getElementById('order-form');
const orderSummary = document.getElementById('order-summary');

function openOrderModal() {
  // Generate order summary
  let summaryHtml = '<h4 class="modal__summary-title">Order Summary</h4>';
  
  cart.forEach(item => {
    summaryHtml += `
      <div class="modal__summary-item">
        <span>${item.name} x${item.qty}</span>
        <span>${formatNaira(item.price * item.qty)}</span>
      </div>
    `;
  });

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  summaryHtml += `
    <div class="modal__summary-total">
      <span>Total</span>
      <span>${formatNaira(total)}</span>
    </div>
  `;

  orderSummary.innerHTML = summaryHtml;

  // Close cart first
  closeCart();

  // Show modal
  orderModal.classList.add('show-modal');
  modalOverlay.classList.add('show-overlay');
  document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
  orderModal.classList.remove('show-modal');
  modalOverlay.classList.remove('show-overlay');
  document.body.style.overflow = '';
}

modalCloseBtn.addEventListener('click', closeOrderModal);
modalOverlay.addEventListener('click', closeOrderModal);

// Checkout button
checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('Your cart is empty!');
    return;
  }
  openOrderModal();
});

// Form submission -> WhatsApp
orderForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('order-name').value;
  const phone = document.getElementById('order-phone').value;
  const address = document.getElementById('order-address').value;
  const date = document.getElementById('order-date').value;
  const notes = document.getElementById('order-notes').value;

  // Build WhatsApp message
  let message = `🎂 *NEW CAKE ORDER - Delizia NG*\n\n`;
  message += `👤 *Customer:* ${name}\n`;
  message += `📱 *Phone:* ${phone}\n`;
  message += `📍 *Delivery Address:* ${address}\n`;
  message += `📅 *Delivery Date:* ${date}\n`;
  
  if (notes) {
    message += `📝 *Special Instructions:* ${notes}\n`;
  }

  message += `\n🛒 *ORDER ITEMS:*\n`;
  message += `────────────────\n`;

  cart.forEach(item => {
    message += `• ${item.name} x${item.qty} — ${formatNaira(item.price * item.qty)}\n`;
  });

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  message += `────────────────\n`;
  message += `💰 *TOTAL: ${formatNaira(total)}*\n\n`;
  message += `Thank you! 🙏`;

  // Open WhatsApp
  const whatsappUrl = `https://api.whatsapp.com/send?phone=2348012345678&text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');

  // Clear cart
  cart = [];
  saveCart();
  renderCart();

  // Close modal
  closeOrderModal();
  orderForm.reset();
  showToast('Order sent! Check WhatsApp 🎉');
});

// Set minimum date to today for delivery date
const dateInput = document.getElementById('order-date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}
