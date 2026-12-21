const database = [
  {
    "name": "The Aurum Classic",
    "description": "A warm gold-tone finish gives this watch a refined look for dinners and special occasions.",
    "price": "$649",
    "rating": 4,
    "image": "images/gold watches/gold (1).jpg",
    "alt": "",
    "link": "buy/product-086.html"
  },
  {
    "name": "The Aurum Regent",
    "description": "A polished golden look brings a classic touch to both formal and everyday outfits.",
    "price": "$732",
    "rating": 5,
    "image": "images/gold watches/gold (1).png",
    "alt": "",
    "link": "buy/product-087.html"
  },
  {
    "name": "The Aurum Reserve",
    "description": "A statement-making gold finish with a timeless profile for your collection.",
    "price": "$815",
    "rating": 4,
    "image": "images/gold watches/gold (2).jpg",
    "alt": "",
    "link": "buy/product-088.html"
  },
  {
    "name": "The Aurum Chronograph",
    "description": "A refined gold-tone design that adds a little shine to special moments.",
    "price": "$898",
    "rating": 5,
    "image": "images/gold watches/gold (2).png",
    "alt": "",
    "link": "buy/product-089.html"
  },
  {
    "name": "The Aurum Heritage",
    "description": "A warm gold-tone finish gives this watch a refined look for dinners and special occasions.",
    "price": "$981",
    "rating": 4,
    "image": "images/gold watches/gold (3).jpg",
    "alt": "",
    "link": "buy/product-090.html"
  },
  {
    "name": "The Gilded Classic",
    "description": "A polished golden look brings a classic touch to both formal and everyday outfits.",
    "price": "$1,064",
    "rating": 5,
    "image": "images/gold watches/gold (3).png",
    "alt": "",
    "link": "buy/product-091.html"
  },
  {
    "name": "The Gilded Regent",
    "description": "A statement-making gold finish with a timeless profile for your collection.",
    "price": "$1,147",
    "rating": 4,
    "image": "images/gold watches/gold (4).jpg",
    "alt": "",
    "link": "buy/product-092.html"
  },
  {
    "name": "The Gilded Reserve",
    "description": "A refined gold-tone design that adds a little shine to special moments.",
    "price": "$1,230",
    "rating": 5,
    "image": "images/gold watches/gold (4).png",
    "alt": "",
    "link": "buy/product-093.html"
  },
  {
    "name": "The Gilded Chronograph",
    "description": "A warm gold-tone finish gives this watch a refined look for dinners and special occasions.",
    "price": "$1,313",
    "rating": 4,
    "image": "images/gold watches/gold (5).jpg",
    "alt": "",
    "link": "buy/product-094.html"
  },
  {
    "name": "The Gilded Heritage",
    "description": "A polished golden look brings a classic touch to both formal and everyday outfits.",
    "price": "$1,396",
    "rating": 5,
    "image": "images/gold watches/gold (6).jpg",
    "alt": "",
    "link": "buy/product-095.html"
  },
  {
    "name": "The Sovereign Classic",
    "description": "A statement-making gold finish with a timeless profile for your collection.",
    "price": "$1,479",
    "rating": 4,
    "image": "images/gold watches/gold (7).jpg",
    "alt": "",
    "link": "buy/product-096.html"
  },
  {
    "name": "The Sovereign Regent",
    "description": "A refined gold-tone design that adds a little shine to special moments.",
    "price": "$711",
    "rating": 5,
    "image": "images/gold watches/gold (8).jpg",
    "alt": "",
    "link": "buy/product-097.html"
  },
  {
    "name": "The Sovereign Reserve",
    "description": "A warm gold-tone finish gives this watch a refined look for dinners and special occasions.",
    "price": "$794",
    "rating": 4,
    "image": "images/gold watches/gold (9).jpg",
    "alt": "",
    "link": "buy/product-098.html"
  },
  {
    "name": "The Sovereign Chronograph",
    "description": "A polished golden look brings a classic touch to both formal and everyday outfits.",
    "price": "$877",
    "rating": 5,
    "image": "images/gold watches/gold (10).jpg",
    "alt": "",
    "link": "buy/product-099.html"
  },
  {
    "name": "The Sovereign Heritage",
    "description": "A statement-making gold finish with a timeless profile for your collection.",
    "price": "$960",
    "rating": 4,
    "image": "images/gold watches/gold (11).jpg",
    "alt": "",
    "link": "buy/product-100.html"
  },
  {
    "name": "The Regalia Classic",
    "description": "A refined gold-tone design that adds a little shine to special moments.",
    "price": "$1,043",
    "rating": 5,
    "image": "images/gold watches/gold (12).jpg",
    "alt": "",
    "link": "buy/product-101.html"
  },
  {
    "name": "The Regalia Regent",
    "description": "A warm gold-tone finish gives this watch a refined look for dinners and special occasions.",
    "price": "$1,126",
    "rating": 4,
    "image": "images/gold watches/gold (13).jpg",
    "alt": "",
    "link": "buy/product-102.html"
  },
  {
    "name": "The Regalia Reserve",
    "description": "A polished golden look brings a classic touch to both formal and everyday outfits.",
    "price": "$1,209",
    "rating": 5,
    "image": "images/gold watches/gold (14).jpg",
    "alt": "",
    "link": "buy/product-103.html"
  },
  {
    "name": "The Regalia Chronograph",
    "description": "A statement-making gold finish with a timeless profile for your collection.",
    "price": "$1,292",
    "rating": 4,
    "image": "images/gold watches/gold (15).jpg",
    "alt": "",
    "link": "buy/product-104.html"
  },
  {
    "name": "The Regalia Heritage",
    "description": "A refined gold-tone design that adds a little shine to special moments.",
    "price": "$1,375",
    "rating": 5,
    "image": "images/gold watches/gold (16).jpg",
    "alt": "",
    "link": "buy/product-105.html"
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
