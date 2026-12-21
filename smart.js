const database = [
  {
    "name": "Nova One",
    "description": "A minimalist smart-watch silhouette with an easy-to-read display.",
    "price": "$319",
    "rating": 4,
    "image": "images/Smart Watches/smart watch07.png",
    "alt": "Nova One",
    "link": "buy/product-130.html"
  },
  {
    "name": "Stride Pro",
    "description": "A sport-inspired wearable with a practical look for movement and daily use.",
    "price": "$339",
    "rating": 5,
    "image": "images/Smart Watches/smart watch08.png",
    "alt": "Stride Pro",
    "link": "buy/product-131.html"
  },
  {
    "name": "Tide Tracker",
    "description": "A modern activity-watch style with a bright, information-rich display.",
    "price": "$359",
    "rating": 4,
    "image": "images/Smart Watches/smart watch09.png",
    "alt": "Tide Tracker",
    "link": "buy/product-132.html"
  },
  {
    "name": "Verde Time",
    "description": "A contemporary smartwatch profile designed to fit naturally into everyday wear.",
    "price": "$379",
    "rating": 5,
    "image": "images/Smart Watches/smart watch10.png",
    "alt": "Verde Time",
    "link": "buy/product-133.html"
  },
  {
    "name": "Aether Pulse",
    "description": "A connected everyday watch with a clear display and a sleek, versatile profile.",
    "price": "$199",
    "rating": 4,
    "image": "images/Smart Watches/smart watch01.png",
    "alt": "Aether Pulse",
    "link": "buy/product-124.html"
  },
  {
    "name": "Meridian Connect",
    "description": "A modern wearable design for checking your day at a glance.",
    "price": "$219",
    "rating": 5,
    "image": "images/Smart Watches/smart watch02.png",
    "alt": "Meridian Connect",
    "link": "buy/product-125.html"
  },
  {
    "name": "Vanguard Active",
    "description": "A bold smartwatch look made for active days, with a crisp digital face.",
    "price": "$239",
    "rating": 4,
    "image": "images/Smart Watches/smart watch03.png",
    "alt": "Vanguard Active",
    "link": "buy/product-126.html"
  },
  {
    "name": "Apex Sport",
    "description": "A performance-inspired design with a striking display and confident profile.",
    "price": "$259",
    "rating": 5,
    "image": "images/Smart Watches/smart watch04.png",
    "alt": "Apex Sport",
    "link": "buy/product-127.html"
  },
  {
    "name": "Lucent Display",
    "description": "A polished wearable with a bright screen and streamlined everyday style.",
    "price": "$279",
    "rating": 4,
    "image": "images/Smart Watches/smart watch05.png",
    "alt": "Lucent Display",
    "link": "buy/product-128.html"
  },
  {
    "name": "Atlas Fit",
    "description": "A clean sport-watch profile for an active, on-the-go routine.",
    "price": "$299",
    "rating": 5,
    "image": "images/Smart Watches/smart watch06.png",
    "alt": "Atlas Fit",
    "link": "buy/product-129.html"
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
