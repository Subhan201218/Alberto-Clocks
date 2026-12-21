const indexDatabase = [
  {
    "name": "The Aurelian Skeleton Chronograph",
    "description": "An openworked dial and crisp chronograph styling give this new arrival a confident mechanical look.",
    "price": "$1,250",
    "rating": 5,
    "image": "images/watch 1.jfif",
    "alt": "The Aurelian Skeleton Chronograph",
    "link": "buy/product-255.html"
  },
  {
    "name": "The Sterling Classic",
    "description": "A balanced steel case and clear dial make this an understated everyday watch.",
    "price": "$890",
    "rating": 4,
    "image": "images/watch 2.jfif",
    "alt": "The Sterling Classic",
    "link": "buy/product-256.html"
  },
  {
    "name": "The Aurum Automatic",
    "description": "Warm gold tones and a refined dial bring a polished finish to this standout arrival.",
    "price": "$2,100",
    "rating": 5,
    "image": "images/watch 3.jfif",
    "alt": "The Aurum Automatic",
    "link": "buy/product-257.html"
  },
  {
    "name": "The Meridian Sport Chronograph",
    "description": "A confident chronograph profile pairs timing details with a versatile steel finish.",
    "price": "$1,575",
    "rating": 4,
    "image": "images/watch 4.jfif",
    "alt": "The Meridian Sport Chronograph",
    "link": "buy/product-258.html"
  },
  {
    "name": "The Heritage Steel",
    "description": "A timeless steel bracelet and uncluttered face make this easy to wear from day to evening.",
    "price": "$980",
    "rating": 5,
    "image": "images/watch p1.jfif",
    "alt": "The Heritage Steel",
    "link": "buy/product-259.html"
  },
  {
    "name": "The Solstice Gold Reserve",
    "description": "Classic proportions and a rich gold finish give this latest arrival a dressier edge.",
    "price": "$2,350",
    "rating": 5,
    "image": "images/watch p2.jfif",
    "alt": "The Solstice Gold Reserve",
    "link": "buy/product-260.html"
  }
];

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[character]));
}

function createIndexProductCard(item) {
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
if (productGrid) {
  productGrid.innerHTML = indexDatabase.map(createIndexProductCard).join("\n");
}
