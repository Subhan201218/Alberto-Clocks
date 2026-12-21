const database = [
  {
    "name": "Patek Philippe Grandmaster Chime â€œThe Only Oneâ€",
    "description": "Unique stainless-steel Grandmaster Chime ref. 6300A-010, sold at the Only Watch 2019 auction for CHF 31 million (about US$31.19 million).",
    "price": "$31,190,000",
    "rating": 5,
    "image": "images/Limited Watches/limited watch 2.webp",
    "alt": "Patek Philippe Grandmaster Chime â€œThe Only Oneâ€",
    "link": "buy/product-249.html"
  },
  {
    "name": "Graff The Fascination",
    "description": "Graff's transformable diamond watch, reported with a US million price tag; this is a published valuation, not a confirmed sale price.",
    "price": "$40,000,000",
    "rating": 5,
    "image": "images/Limited Watches/The Fascination Limited watch.jfif",
    "alt": "Graff The Fascination",
    "link": "buy/product-250.html"
  },
  {
    "name": "Patek Philippe Sky Moon Tourbillon 6002R",
    "description": "The rose-gold Sky Moon Tourbillon ref. 6002R-001, listed by Patek Philippe at US$2,081,836.",
    "price": "$2,081,836",
    "rating": 5,
    "image": "images/Limited Watches/Tourbillon 6002R Limited watch.jfif",
    "alt": "Patek Philippe Sky Moon Tourbillon 6002R",
    "link": "buy/product-251.html"
  },
  {
    "name": "Richard Mille RM 27-04 Rafael Nadal",
    "description": "The limited-edition Rafael Nadal tourbillon, originally priced at US$1,050,000 and produced in 50 pieces.",
    "price": "$1,050,000",
    "rating": 4,
    "image": "images/Limited Watches/Richard Mille RM 27-04 Tourbillon Rafael Nadal Limited watch.jfif",
    "alt": "Richard Mille RM 27-04 Rafael Nadal",
    "link": "buy/product-252.html"
  },
  {
    "name": "Richard Mille RM 52-05 Pharrell Williams",
    "description": "The Pharrell Williams tourbillon, a 30-piece limited edition with an original retail price of US$969,000.",
    "price": "$969,000",
    "rating": 4,
    "image": "images/Limited Watches/Richard Mille RM 52-05 Pharrell Williams Limited watch.jfif",
    "alt": "Richard Mille RM 52-05 Pharrell Williams",
    "link": "buy/product-253.html"
  },
  {
    "name": "Patek Philippe Nautilus 5711/1A-010",
    "description": "Blue-dial stainless-steel Nautilus ref. 5711/1A-010. US$34,893 was its last US retail price before discontinuation; current resale prices vary.",
    "price": "$34,893",
    "rating": 4,
    "image": "images/Limited Watches/Patek Philippe Limited watch.jfif",
    "alt": "Patek Philippe Nautilus 5711/1A-010",
    "link": "buy/product-254.html"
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
