const database = [
  {
    "name": "Diamond Prestige",
    "description": "A diamond-accented look selected for the Alberto collection.",
    "price": "$1,599",
    "rating": 4,
    "image": "images/Diamond Watches/Diamond watch1.png",
    "alt": "Diamond Prestige",
    "link": "buy/product-144.html"
  },
  {
    "name": "Radiant Heirloom",
    "description": "Bright detailing gives this design a refined finish for special occasions.",
    "price": "$1,724",
    "rating": 5,
    "image": "images/Diamond Watches/Diamond watch2.png",
    "alt": "Radiant Heirloom",
    "link": "buy/product-145.html"
  },
  {
    "name": "Celestial Brilliance",
    "description": "A polished statement piece with a luminous, elegant profile.",
    "price": "$1,849",
    "rating": 4,
    "image": "images/Diamond Watches/Diamond watch3.png",
    "alt": "Celestial Brilliance",
    "link": "buy/product-146.html"
  },
  {
    "name": "Lumiere Royale",
    "description": "A distinctive design for moments worth celebrating.",
    "price": "$1,974",
    "rating": 5,
    "image": "images/Diamond Watches/Diamond watch4.png",
    "alt": "Lumiere Royale",
    "link": "buy/product-147.html"
  },
  {
    "name": "Diamond Reserve",
    "description": "A refined timepiece with sparkling details and a classic silhouette.",
    "price": "$2,099",
    "rating": 4,
    "image": "images/Diamond Watches/Diamond watch5.png",
    "alt": "Diamond Reserve",
    "link": "buy/product-148.html"
  },
  {
    "name": "Etoile Signature",
    "description": "A diamond-accented look selected for the Alberto collection.",
    "price": "$2,224",
    "rating": 5,
    "image": "images/Diamond Watches/Diamond watch6.png",
    "alt": "Etoile Signature",
    "link": "buy/product-149.html"
  },
  {
    "name": "Crown of Light",
    "description": "Bright detailing gives this design a refined finish for special occasions.",
    "price": "$2,349",
    "rating": 4,
    "image": "images/Diamond Watches/Diamond watch7.jfif",
    "alt": "Crown of Light",
    "link": "buy/product-150.html"
  },
  {
    "name": "Brilliant No. 8",
    "description": "A polished statement piece with a luminous, elegant profile.",
    "price": "$2,474",
    "rating": 5,
    "image": "images/Diamond Watches/Diamond watch1.png",
    "alt": "Brilliant No. 8",
    "link": "buy/product-151.html"
  },
  {
    "name": "Starlight Edition",
    "description": "A distinctive design for moments worth celebrating.",
    "price": "$2,599",
    "rating": 4,
    "image": "images/Diamond Watches/Diamond watch2.png",
    "alt": "Starlight Edition",
    "link": "buy/product-152.html"
  },
  {
    "name": "Eternal Facet",
    "description": "A refined timepiece with sparkling details and a classic silhouette.",
    "price": "$2,724",
    "rating": 5,
    "image": "images/Diamond Watches/Diamond watch3.png",
    "alt": "Eternal Facet",
    "link": "buy/product-153.html"
  }
];

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[character]));
}

function createProductCard(item) {
  const stars = Array.from({ length: 5 }, (_, index) => '<i class="' + (index < item.rating ? 'fa-solid' : 'fa-regular') + ' fa-star fa-2xs" aria-hidden="true"></i>').join("");
  const priceNote = item.priceNote ? '<small class="price-note">' + escapeHTML(item.priceNote) + '</small>' : "";
  const price = escapeHTML(item.price);
  return '<a class="card" href="' + escapeHTML(item.link) + '" aria-label="View ' + escapeHTML(item.name) + '">' +
    '<div class="img-wrapper"><img src="' + escapeHTML(item.image) + '" alt="' + escapeHTML(item.alt || item.name) + '" loading="lazy" /></div>' +
    '<h1 class="title">' + escapeHTML(item.name) + '</h1>' +
    '<p class="description">' + escapeHTML(item.description) + '</p>' +
    '<div class="price">' + price + priceNote + '</div>' +
    '<div class="rating" aria-label="Rated ' + item.rating + ' out of 5 stars">' + stars + '<span>' + item.rating + '.0</span></div>' +
    '<span class="buy-button" data-tooltip="Price: ' + price + '" aria-hidden="true"><span class="buy-button-wrapper"><span class="buy-button-text">Buy Now</span>' +
    '<span class="buy-button-icon" aria-hidden="true"><svg viewBox="0 0 16 16" fill="currentColor" width="20" height="20" xmlns="http://www.w3.org/2000/svg"><path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5zM3.14 5l1.25 5h8.22l1.25-5H3.14zM5 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0zm9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"></path></svg></span></span></span></a>';
}

const productGrid = document.getElementById("product");
if (productGrid) productGrid.innerHTML = database.map(createProductCard).join("\n");
