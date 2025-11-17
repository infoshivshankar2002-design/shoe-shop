// script.js - Provides product data, interactivity (modal, cart), and simple filtering
const products = [
  { id: 1, title: "Aero Runner", price: 4999, tag: "Running", color: "#ffb86b", desc: "Featherlight running shoe with breathable mesh." },
  { id: 2, title: "Urban Slip-On", price: 3499, tag: "Casual", color: "#6bd1ff", desc: "Comfort-first slip-on for everyday wear." },
  { id: 3, title: "Heritage Derby", price: 6999, tag: "Formal", color: "#d6a8ff", desc: "Classic leather derby with stitched welt." },
  { id: 4, title: "Court Classic", price: 4299, tag: "Sneakers", color: "#a8ffb8", desc: "Timeless low-top with padded collar." },
  { id: 5, title: "Trail Blazer Pro", price: 5999, tag: "Boots", color: "#ffc2d9", desc: "Rugged outsole, built for uneven terrain." },
  { id: 6, title: "Velvet Loafer", price: 5599, tag: "Formal", color: "#ffd9a8", desc: "Velvety finish with cushioned footbed." },
  { id: 7, title: "Sprint Elite", price: 6299, tag: "Running", color: "#b1aaff", desc: "High performance midsole for sprints." },
  { id: 8, title: "Canvas Low", price: 2799, tag: "Casual", color: "#9bd6ff", desc: "Lightweight canvas, breathable and chic." }
];

const grid = document.getElementById('productGrid');
const modal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const closeModalBtn = document.getElementById('closeModal');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
let cart = [];

function formatRupee(n) { return '₹' + n.toLocaleString('en-IN'); }

function makeCard(p) {
  const el = document.createElement('div');
  el.className = 'card';
  el.innerHTML = `
    <div class="card-visual" aria-hidden="true">
      <svg width="220" height="120" viewBox="0 0 220 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="220" height="120" rx="10" fill="${p.color}" />
        <g transform="translate(12,18)" fill="#041126" opacity="0.95">
          <path d="M20 60c30-40 140-20 170 6v14c-40-10-120-26-170-6z" fill="#041126"/>
          <circle cx="40" cy="78" r="5" fill="#ffffff" opacity="0.15"></circle>
        </g>
      </svg>
    </div>
    <div class="meta">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <strong>${p.title}</strong>
        <div class="tag">${p.tag}</div>
      </div>
      <div class="price-row">
        <div class="price">${formatRupee(p.price)}</div>
        <button class="btn ghost" data-id="${p.id}">View</button>
      </div>
    </div>
  `;
  const viewBtn = el.querySelector('button');
  viewBtn.addEventListener('click', () => openModal(p));
  return el;
}

function renderProducts(list) {
  grid.innerHTML = '';
  list.forEach(p => grid.appendChild(makeCard(p)));
}

// Modal
function openModal(p) {
  modal.setAttribute('aria-hidden', 'false');
  modalBody.innerHTML = `
    <div style="display:flex;gap:18px;flex-wrap:wrap">
      <div style="flex:1;min-width:220px">
        <svg viewBox="0 0 360 240" style="width:100%;border-radius:12px">
          <rect width="360" height="240" rx="14" fill="${p.color}"></rect>
        </svg>
      </div>
      <div style="flex:1.2;min-width:260px">
        <h2 id="modalTitle">${p.title}</h2>
        <p class="muted">${p.tag} • ${formatRupee(p.price)}</p>
        <p style="margin-top:12px">${p.desc}</p>
        <div style="margin-top:18px;display:flex;gap:8px">
          <button class="btn primary" id="addToCart" data-id="${p.id}">Add to cart</button>
          <button class="btn ghost" id="closeSecondary">Close</button>
        </div>
      </div>
    </div>
  `;
  document.getElementById('addToCart').addEventListener('click', () => { addToCart(p); });
  document.getElementById('closeSecondary').addEventListener('click', closeModal);
}

function closeModal() {
  modal.setAttribute('aria-hidden', 'true');
  modalBody.innerHTML = '';
}

closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

// Cart
function addToCart(p) {
  cart.push(p);
  cartCount.textContent = cart.length;
  alert(p.title + " added to cart — " + formatRupee(p.price));
  closeModal();
}

// Simple filter behavior
document.querySelectorAll('.filter-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.filter-pill').forEach(x => x.classList.remove('active'));
    pill.classList.add('active');
    const tag = pill.textContent.trim();
    if (tag === 'All') renderProducts(products);
    else renderProducts(products.filter(x => x.tag === tag));
  });
});

// Search
document.getElementById('search').addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase().trim();
  if (!q) renderProducts(products);
  else renderProducts(products.filter(p => p.title.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q)));
});

// Newsletter form small interaction
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;
  if (email) alert('Thanks — ' + email + ' — you are on the list!');
  document.getElementById('email').value = '';
});

// Initial render
renderProducts(products);
