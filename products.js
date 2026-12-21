function show() {
  const content = document.querySelector(".content-wrapper");
  const products = document.querySelector(".start");
  if (!content || !products) return;
  content.classList.toggle("hide");
  products.classList.toggle("grid");
}
var database = [
  { id: 1, name: "The Aurelian Classic", description: "A versatile casual design with a clean look for everyday wear.", price: 129, rating: 3, image: "images/Casual Watches/casual watches (1).jpg", link: "buy/product-001.html" },
  { id: 2, name: "The Aurelian Chronograph", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 166, rating: 4, image: "images/Casual Watches/casual watches (1).webp", link: "buy/product-002.html" },
  { id: 3, name: "The Aurelian Automatic", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 203, rating: 5, image: "images/Casual Watches/casual watches (2).jpg", link: "buy/product-003.html" },
  { id: 4, name: "The Aurelian Field Watch", description: "A modern everyday look designed to move easily from work to weekends.", price: 240, rating: 3, image: "images/Casual Watches/casual watches (2).webp", link: "buy/product-004.html" },
  { id: 5, name: "The Aurelian Date", description: "A simple, polished style for adding a classic finishing touch.", price: 277, rating: 4, image: "images/Casual Watches/casual watches (3).jpg", link: "buy/product-005.html" },
  { id: 6, name: "The Aurelian Heritage", description: "A versatile casual design with a clean look for everyday wear.", price: 314, rating: 5, image: "images/Casual Watches/casual watches (3).webp", link: "buy/product-006.html" },
  { id: 7, name: "The Aurelian Voyager", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 351, rating: 3, image: "images/Casual Watches/casual watches (4).jpg", link: "buy/product-007.html" },
  { id: 8, name: "The Aurelian Reserve", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 388, rating: 4, image: "images/Casual Watches/casual watches (4).webp", link: "buy/product-008.html" },
  { id: 9, name: "The Aurelian Prestige", description: "A modern everyday look designed to move easily from work to weekends.", price: 425, rating: 5, image: "images/Casual Watches/casual watches (5).jpg", link: "buy/product-009.html" },
  { id: 10, name: "The Aurelian Signature", description: "A simple, polished style for adding a classic finishing touch.", price: 462, rating: 3, image: "images/Casual Watches/casual watches (5).webp", link: "buy/product-010.html" },
  { id: 11, name: "The Meridian Classic", description: "A versatile casual design with a clean look for everyday wear.", price: 499, rating: 4, image: "images/Casual Watches/casual watches (6).jpg", link: "buy/product-011.html" },
  { id: 12, name: "The Meridian Chronograph", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 536, rating: 5, image: "images/Casual Watches/casual watches (6).webp", link: "buy/product-012.html" },
  { id: 13, name: "The Meridian Automatic", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 142, rating: 3, image: "images/Casual Watches/casual watches (7).jpg", link: "buy/product-013.html" },
  { id: 14, name: "The Meridian Field Watch", description: "A modern everyday look designed to move easily from work to weekends.", price: 179, rating: 4, image: "images/Casual Watches/casual watches (7).webp", link: "buy/product-014.html" },
  { id: 15, name: "The Meridian Date", description: "A simple, polished style for adding a classic finishing touch.", price: 216, rating: 5, image: "images/Casual Watches/casual watches (8).jpg", link: "buy/product-015.html" },
  { id: 16, name: "The Meridian Heritage", description: "A versatile casual design with a clean look for everyday wear.", price: 253, rating: 3, image: "images/Casual Watches/casual watches (8).webp", link: "buy/product-016.html" },
  { id: 17, name: "The Meridian Voyager", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 290, rating: 4, image: "images/Casual Watches/casual watches (9).jpg", link: "buy/product-017.html" },
  { id: 18, name: "The Meridian Reserve", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 327, rating: 5, image: "images/Casual Watches/casual watches (9).webp", link: "buy/product-018.html" },
  { id: 19, name: "The Meridian Prestige", description: "A modern everyday look designed to move easily from work to weekends.", price: 364, rating: 3, image: "images/Casual Watches/casual watches (10).jpg", link: "buy/product-019.html" },
  { id: 20, name: "The Meridian Signature", description: "A simple, polished style for adding a classic finishing touch.", price: 401, rating: 4, image: "images/Casual Watches/casual watches (11).webp", link: "buy/product-020.html" },
  { id: 21, name: "The Solstice Classic", description: "A versatile casual design with a clean look for everyday wear.", price: 438, rating: 5, image: "images/Casual Watches/casual watches (12).jpg", link: "buy/product-021.html" },
  { id: 22, name: "The Solstice Chronograph", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 475, rating: 3, image: "images/Casual Watches/casual watches (12).webp", link: "buy/product-022.html" },
  { id: 23, name: "The Solstice Automatic", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 512, rating: 4, image: "images/Casual Watches/casual watches (13).jpg", link: "buy/product-023.html" },
  { id: 24, name: "The Solstice Field Watch", description: "A modern everyday look designed to move easily from work to weekends.", price: 549, rating: 5, image: "images/Casual Watches/casual watches (13).webp", link: "buy/product-024.html" },
  { id: 25, name: "The Solstice Date", description: "A simple, polished style for adding a classic finishing touch.", price: 155, rating: 3, image: "images/Casual Watches/casual watches (14).webp", link: "buy/product-025.html" },
  { id: 26, name: "The Solstice Heritage", description: "A versatile casual design with a clean look for everyday wear.", price: 192, rating: 4, image: "images/Casual Watches/casual watches (15).jpg", link: "buy/product-026.html" },
  { id: 27, name: "The Solstice Voyager", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 229, rating: 5, image: "images/Casual Watches/casual watches (15).webp", link: "buy/product-027.html" },
  { id: 28, name: "The Solstice Reserve", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 266, rating: 3, image: "images/Casual Watches/casual watches (16).jpg", link: "buy/product-028.html" },
  { id: 29, name: "The Solstice Prestige", description: "A modern everyday look designed to move easily from work to weekends.", price: 303, rating: 4, image: "images/Casual Watches/casual watches (16).webp", link: "buy/product-029.html" },
  { id: 30, name: "The Solstice Signature", description: "A simple, polished style for adding a classic finishing touch.", price: 340, rating: 5, image: "images/Casual Watches/casual watches (17).webp", link: "buy/product-030.html" },
  { id: 31, name: "The Vesper Classic", description: "A versatile casual design with a clean look for everyday wear.", price: 377, rating: 3, image: "images/Casual Watches/casual watches (18).webp", link: "buy/product-031.html" },
  { id: 32, name: "The Vesper Chronograph", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 414, rating: 4, image: "images/Casual Watches/casual watches (19).webp", link: "buy/product-032.html" },
  { id: 33, name: "The Vesper Automatic", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 451, rating: 5, image: "images/Casual Watches/casual watches (20).webp", link: "buy/product-033.html" },
  { id: 34, name: "The Vesper Field Watch", description: "A modern everyday look designed to move easily from work to weekends.", price: 488, rating: 3, image: "images/Casual Watches/casual watches (21).webp", link: "buy/product-034.html" },
  { id: 35, name: "The Vesper Date", description: "A simple, polished style for adding a classic finishing touch.", price: 525, rating: 4, image: "images/Casual Watches/casual watches (22).webp", link: "buy/product-035.html" },
  { id: 36, name: "The Vesper Heritage", description: "A versatile casual design with a clean look for everyday wear.", price: 131, rating: 5, image: "images/Casual Watches/casual watches (23).webp", link: "buy/product-036.html" },
  { id: 37, name: "The Vesper Voyager", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 168, rating: 3, image: "images/Casual Watches/casual watches (24).webp", link: "buy/product-037.html" },
  { id: 38, name: "The Vesper Reserve", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 205, rating: 4, image: "images/Casual Watches/casual watches (25).webp", link: "buy/product-038.html" },
  { id: 39, name: "The Vesper Prestige", description: "A modern everyday look designed to move easily from work to weekends.", price: 242, rating: 5, image: "images/Casual Watches/casual watches (26).webp", link: "buy/product-039.html" },
  { id: 40, name: "The Vesper Signature", description: "A simple, polished style for adding a classic finishing touch.", price: 279, rating: 3, image: "images/Casual Watches/casual watches (27).webp", link: "buy/product-040.html" },
  { id: 41, name: "The Elysian Classic", description: "A versatile casual design with a clean look for everyday wear.", price: 316, rating: 4, image: "images/Casual Watches/casual watches (28).webp", link: "buy/product-041.html" },
  { id: 42, name: "The Elysian Chronograph", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 353, rating: 5, image: "images/Casual Watches/casual watches (29).webp", link: "buy/product-042.html" },
  { id: 43, name: "The Elysian Automatic", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 390, rating: 3, image: "images/Casual Watches/casual watches (30).webp", link: "buy/product-043.html" },
  { id: 44, name: "The Elysian Field Watch", description: "A modern everyday look designed to move easily from work to weekends.", price: 427, rating: 4, image: "images/Casual Watches/casual watches (31).webp", link: "buy/product-044.html" },
  { id: 45, name: "The Elysian Date", description: "A simple, polished style for adding a classic finishing touch.", price: 464, rating: 5, image: "images/Casual Watches/casual watches (32).webp", link: "buy/product-045.html" },
  { id: 46, name: "The Elysian Heritage", description: "A versatile casual design with a clean look for everyday wear.", price: 501, rating: 3, image: "images/Casual Watches/casual watches (33).webp", link: "buy/product-046.html" },
  { id: 47, name: "The Elysian Voyager", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 538, rating: 4, image: "images/Casual Watches/casual watches (34).webp", link: "buy/product-047.html" },
  { id: 48, name: "The Elysian Reserve", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 144, rating: 5, image: "images/Casual Watches/casual watches (35).webp", link: "buy/product-048.html" },
  { id: 49, name: "The Elysian Prestige", description: "A modern everyday look designed to move easily from work to weekends.", price: 181, rating: 3, image: "images/Casual Watches/casual watches (36).webp", link: "buy/product-049.html" },
  { id: 50, name: "The Elysian Signature", description: "A simple, polished style for adding a classic finishing touch.", price: 218, rating: 4, image: "images/Casual Watches/casual watches (37).webp", link: "buy/product-050.html" },
  { id: 51, name: "The Monarch Classic", description: "A versatile casual design with a clean look for everyday wear.", price: 255, rating: 5, image: "images/Casual Watches/casual watches (38).webp", link: "buy/product-051.html" },
  { id: 52, name: "The Monarch Chronograph", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 292, rating: 3, image: "images/Casual Watches/casual watches (39).webp", link: "buy/product-052.html" },
  { id: 53, name: "The Monarch Automatic", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 329, rating: 4, image: "images/Casual Watches/casual watches (40).webp", link: "buy/product-053.html" },
  { id: 54, name: "The Monarch Field Watch", description: "A modern everyday look designed to move easily from work to weekends.", price: 366, rating: 5, image: "images/Casual Watches/casual watches (41).webp", link: "buy/product-054.html" },
  { id: 55, name: "The Monarch Date", description: "A simple, polished style for adding a classic finishing touch.", price: 403, rating: 3, image: "images/Casual Watches/casual watches (42).webp", link: "buy/product-055.html" },
  { id: 56, name: "The Monarch Heritage", description: "A versatile casual design with a clean look for everyday wear.", price: 440, rating: 4, image: "images/Casual Watches/casual watches (43).webp", link: "buy/product-056.html" },
  { id: 57, name: "The Monarch Voyager", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 477, rating: 5, image: "images/Casual Watches/casual watches (44).webp", link: "buy/product-057.html" },
  { id: 58, name: "The Monarch Reserve", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 514, rating: 3, image: "images/Casual Watches/casual watches (45).webp", link: "buy/product-058.html" },
  { id: 59, name: "The Monarch Prestige", description: "A modern everyday look designed to move easily from work to weekends.", price: 551, rating: 4, image: "images/Casual Watches/casual watches (46).webp", link: "buy/product-059.html" },
  { id: 60, name: "The Monarch Signature", description: "A simple, polished style for adding a classic finishing touch.", price: 157, rating: 5, image: "images/Casual Watches/casual watches (47).webp", link: "buy/product-060.html" },
  { id: 61, name: "The Celestine Classic", description: "A versatile casual design with a clean look for everyday wear.", price: 194, rating: 3, image: "images/Casual Watches/casual watches (48).webp", link: "buy/product-061.html" },
  { id: 62, name: "The Celestine Chronograph", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 231, rating: 4, image: "images/Casual Watches/casual watches (49).webp", link: "buy/product-062.html" },
  { id: 63, name: "The Celestine Automatic", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 268, rating: 5, image: "images/Casual Watches/casual watches (50).webp", link: "buy/product-063.html" },
  { id: 64, name: "The Celestine Field Watch", description: "A modern everyday look designed to move easily from work to weekends.", price: 305, rating: 3, image: "images/Casual Watches/casual watches (51).webp", link: "buy/product-064.html" },
  { id: 65, name: "The Celestine Date", description: "A simple, polished style for adding a classic finishing touch.", price: 342, rating: 4, image: "images/Casual Watches/casual watches (52).webp", link: "buy/product-065.html" },
  { id: 66, name: "The Celestine Heritage", description: "A versatile casual design with a clean look for everyday wear.", price: 379, rating: 5, image: "images/Casual Watches/casual watches (53).webp", link: "buy/product-066.html" },
  { id: 67, name: "The Celestine Voyager", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 416, rating: 3, image: "images/Casual Watches/casual watches (54).webp", link: "buy/product-067.html" },
  { id: 68, name: "The Celestine Reserve", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 453, rating: 4, image: "images/Casual Watches/casual watches (55).webp", link: "buy/product-068.html" },
  { id: 69, name: "The Celestine Prestige", description: "A modern everyday look designed to move easily from work to weekends.", price: 490, rating: 5, image: "images/Casual Watches/casual watches (56).webp", link: "buy/product-069.html" },
  { id: 70, name: "The Celestine Signature", description: "A simple, polished style for adding a classic finishing touch.", price: 527, rating: 3, image: "images/Casual Watches/casual watches (57).webp", link: "buy/product-070.html" },
  { id: 71, name: "The Sterling Classic", description: "A versatile casual design with a clean look for everyday wear.", price: 133, rating: 4, image: "images/Casual Watches/casual watches (58).webp", link: "buy/product-071.html" },
  { id: 72, name: "The Sterling Chronograph", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 170, rating: 5, image: "images/Casual Watches/casual watches (59).webp", link: "buy/product-072.html" },
  { id: 73, name: "The Sterling Automatic", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 207, rating: 3, image: "images/Casual Watches/casual watches (60).webp", link: "buy/product-073.html" },
  { id: 74, name: "The Sterling Field Watch", description: "A modern everyday look designed to move easily from work to weekends.", price: 244, rating: 4, image: "images/Casual Watches/casual watches (61).webp", link: "buy/product-074.html" },
  { id: 75, name: "The Sterling Date", description: "A simple, polished style for adding a classic finishing touch.", price: 281, rating: 5, image: "images/Casual Watches/casual watches (62).webp", link: "buy/product-075.html" },
  { id: 76, name: "The Sterling Heritage", description: "A versatile casual design with a clean look for everyday wear.", price: 318, rating: 3, image: "images/Casual Watches/casual watches (63).webp", link: "buy/product-076.html" },
  { id: 77, name: "The Sterling Voyager", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 355, rating: 4, image: "images/Casual Watches/casual watches (64).webp", link: "buy/product-077.html" },
  { id: 78, name: "The Sterling Reserve", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 392, rating: 5, image: "images/Casual Watches/casual watches (65).webp", link: "buy/product-078.html" },
  { id: 79, name: "The Sterling Prestige", description: "A modern everyday look designed to move easily from work to weekends.", price: 429, rating: 3, image: "images/Casual Watches/casual watches (66).webp", link: "buy/product-079.html" },
  { id: 80, name: "The Sterling Signature", description: "A simple, polished style for adding a classic finishing touch.", price: 466, rating: 4, image: "images/Casual Watches/casual watches (67).webp", link: "buy/product-080.html" },
  { id: 81, name: "The Arden Classic", description: "A versatile casual design with a clean look for everyday wear.", price: 503, rating: 5, image: "images/Casual Watches/casual watches (68).webp", link: "buy/product-081.html" },
  { id: 82, name: "The Arden Chronograph", description: "An easy-to-style watch that pairs well with relaxed and smart-casual outfits.", price: 540, rating: 3, image: "images/Casual Watches/casual watches (69).webp", link: "buy/product-082.html" },
  { id: 83, name: "The Arden Automatic", description: "A balanced dial and timeless profile make this a dependable daily choice.", price: 146, rating: 4, image: "images/Casual Watches/casual watches (70).webp", link: "buy/product-083.html" },
  { id: 84, name: "The Arden Field Watch", description: "A modern everyday look designed to move easily from work to weekends.", price: 183, rating: 5, image: "images/Casual Watches/casual watches (71).webp", link: "buy/product-084.html" },
  { id: 85, name: "The Arden Date", description: "A simple, polished style for adding a classic finishing touch.", price: 220, rating: 3, image: "images/Casual Watches/casual watches (72).webp", link: "buy/product-085.html" },
  { id: 86, name: "The Aurum Classic", description: "A warm gold-tone finish gives this watch a refined look for dinners and special occasions.", price: 649, rating: 4, image: "images/gold watches/gold (1).jpg", link: "buy/product-086.html" },
  { id: 87, name: "The Aurum Regent", description: "A polished golden look brings a classic touch to both formal and everyday outfits.", price: 732, rating: 5, image: "images/gold watches/gold (1).png", link: "buy/product-087.html" },
  { id: 88, name: "The Aurum Reserve", description: "A statement-making gold finish with a timeless profile for your collection.", price: 815, rating: 4, image: "images/gold watches/gold (2).jpg", link: "buy/product-088.html" },
  { id: 89, name: "The Aurum Chronograph", description: "A refined gold-tone design that adds a little shine to special moments.", price: 898, rating: 5, image: "images/gold watches/gold (2).png", link: "buy/product-089.html" },
  { id: 90, name: "The Aurum Heritage", description: "A warm gold-tone finish gives this watch a refined look for dinners and special occasions.", price: 981, rating: 4, image: "images/gold watches/gold (3).jpg", link: "buy/product-090.html" },
  { id: 91, name: "The Gilded Classic", description: "A polished golden look brings a classic touch to both formal and everyday outfits.", price: 1064, rating: 5, image: "images/gold watches/gold (3).png", link: "buy/product-091.html" },
  { id: 92, name: "The Gilded Regent", description: "A statement-making gold finish with a timeless profile for your collection.", price: 1147, rating: 4, image: "images/gold watches/gold (4).jpg", link: "buy/product-092.html" },
  { id: 93, name: "The Gilded Reserve", description: "A refined gold-tone design that adds a little shine to special moments.", price: 1230, rating: 5, image: "images/gold watches/gold (4).png", link: "buy/product-093.html" },
  { id: 94, name: "The Gilded Chronograph", description: "A warm gold-tone finish gives this watch a refined look for dinners and special occasions.", price: 1313, rating: 4, image: "images/gold watches/gold (5).jpg", link: "buy/product-094.html" },
  { id: 95, name: "The Gilded Heritage", description: "A polished golden look brings a classic touch to both formal and everyday outfits.", price: 1396, rating: 5, image: "images/gold watches/gold (6).jpg", link: "buy/product-095.html" },
  { id: 96, name: "The Sovereign Classic", description: "A statement-making gold finish with a timeless profile for your collection.", price: 1479, rating: 4, image: "images/gold watches/gold (7).jpg", link: "buy/product-096.html" },
  { id: 97, name: "The Sovereign Regent", description: "A refined gold-tone design that adds a little shine to special moments.", price: 711, rating: 5, image: "images/gold watches/gold (8).jpg", link: "buy/product-097.html" },
  { id: 98, name: "The Sovereign Reserve", description: "A warm gold-tone finish gives this watch a refined look for dinners and special occasions.", price: 794, rating: 4, image: "images/gold watches/gold (9).jpg", link: "buy/product-098.html" },
  { id: 99, name: "The Sovereign Chronograph", description: "A polished golden look brings a classic touch to both formal and everyday outfits.", price: 877, rating: 5, image: "images/gold watches/gold (10).jpg", link: "buy/product-099.html" },
  { id: 100, name: "The Sovereign Heritage", description: "A statement-making gold finish with a timeless profile for your collection.", price: 960, rating: 4, image: "images/gold watches/gold (11).jpg", link: "buy/product-100.html" },
  { id: 101, name: "The Regalia Classic", description: "A refined gold-tone design that adds a little shine to special moments.", price: 1043, rating: 5, image: "images/gold watches/gold (12).jpg", link: "buy/product-101.html" },
  { id: 102, name: "The Regalia Regent", description: "A warm gold-tone finish gives this watch a refined look for dinners and special occasions.", price: 1126, rating: 4, image: "images/gold watches/gold (13).jpg", link: "buy/product-102.html" },
  { id: 103, name: "The Regalia Reserve", description: "A polished golden look brings a classic touch to both formal and everyday outfits.", price: 1209, rating: 5, image: "images/gold watches/gold (14).jpg", link: "buy/product-103.html" },
  { id: 104, name: "The Regalia Chronograph", description: "A statement-making gold finish with a timeless profile for your collection.", price: 1292, rating: 4, image: "images/gold watches/gold (15).jpg", link: "buy/product-104.html" },
  { id: 105, name: "The Regalia Heritage", description: "A refined gold-tone design that adds a little shine to special moments.", price: 1375, rating: 5, image: "images/gold watches/gold (16).jpg", link: "buy/product-105.html" },
  { id: 106, name: "Étoile Brillante", description: "A diamond-accented design adds a bright, refined detail for special occasions.", price: 1199, rating: 4, image: "images/Diamond Watches/Diamond watch1.png", link: "buy/product-106.html" },
  { id: 107, name: "Celestial Diamond", description: "A luminous look with diamond detailing, made to stand out at celebrations.", price: 1336, rating: 5, image: "images/Diamond Watches/Diamond watch2.png", link: "buy/product-107.html" },
  { id: 108, name: "Radiant Élan", description: "Elegant diamond accents give this timepiece a distinctive, polished finish.", price: 1473, rating: 4, image: "images/Diamond Watches/Diamond watch3.png", link: "buy/product-108.html" },
  { id: 109, name: "Lumière Royale", description: "A striking choice for evening wear, with a bright design and refined details.", price: 1610, rating: 5, image: "images/Diamond Watches/Diamond watch4.png", link: "buy/product-109.html" },
  { id: 110, name: "Maison Éclat", description: "A diamond-accented design adds a bright, refined detail for special occasions.", price: 1747, rating: 4, image: "images/Diamond Watches/Diamond watch5.png", link: "buy/product-110.html" },
  { id: 111, name: "The Brilliant Heirloom", description: "A luminous look with diamond detailing, made to stand out at celebrations.", price: 1884, rating: 5, image: "images/Diamond Watches/Diamond watch6.png", link: "buy/product-111.html" },
  { id: 112, name: "Céleste Prestige", description: "Elegant diamond accents give this timepiece a distinctive, polished finish.", price: 2021, rating: 4, image: "images/Diamond Watches/Diamond watch7.jfif", link: "buy/product-112.html" },
  { id: 113, name: "The Aureate Classic", description: "A warm gold-tone finish gives this watch a refined look for dinners and special occasions.", price: 1458, rating: 4, image: "images/gold watches/gold (1).jpg", link: "buy/product-113.html" },
  { id: 114, name: "The Aureate Regent", description: "A polished golden look brings a classic touch to both formal and everyday outfits.", price: 690, rating: 5, image: "images/gold watches/gold (1).png", link: "buy/product-114.html" },
  { id: 115, name: "The Aureate Reserve", description: "A statement-making gold finish with a timeless profile for your collection.", price: 773, rating: 4, image: "images/gold watches/gold (2).jpg", link: "buy/product-115.html" },
  { id: 116, name: "The Aureate Chronograph", description: "A refined gold-tone design that adds a little shine to special moments.", price: 856, rating: 5, image: "images/gold watches/gold (2).png", link: "buy/product-116.html" },
  { id: 117, name: "The Aureate Heritage", description: "A warm gold-tone finish gives this watch a refined look for dinners and special occasions.", price: 939, rating: 4, image: "images/gold watches/gold (3).jpg", link: "buy/product-117.html" },
  { id: 118, name: "The Crown Classic", description: "A polished golden look brings a classic touch to both formal and everyday outfits.", price: 1022, rating: 5, image: "images/gold watches/gold (3).png", link: "buy/product-118.html" },
  { id: 119, name: "The Crown Regent", description: "A statement-making gold finish with a timeless profile for your collection.", price: 1105, rating: 4, image: "images/gold watches/gold (4).jpg", link: "buy/product-119.html" },
  { id: 120, name: "The Crown Reserve", description: "A refined gold-tone design that adds a little shine to special moments.", price: 1188, rating: 5, image: "images/gold watches/gold (4).png", link: "buy/product-120.html" },
  { id: 121, name: "The Crown Chronograph", description: "A warm gold-tone finish gives this watch a refined look for dinners and special occasions.", price: 1271, rating: 4, image: "images/gold watches/gold (5).jpg", link: "buy/product-121.html" },
  { id: 122, name: "The Crown Heritage", description: "A polished golden look brings a classic touch to both formal and everyday outfits.", price: 1354, rating: 5, image: "images/gold watches/gold (6).jpg", link: "buy/product-122.html" },
  { id: 123, name: "The Imperial Classic", description: "A statement-making gold finish with a timeless profile for your collection.", price: 1437, rating: 4, image: "images/gold watches/gold (7).jpg", link: "buy/product-123.html" }
];
const productGrid = document.getElementById("product");
let html = "";

// Collection pages contain their own curated cards. Only populate the empty
// All Watches grid here so this shared script cannot replace those sections.
if (productGrid && productGrid.classList.contains("all-watches")) {
for (const item of database) {
  let stars = "";
  for (let s = 1; s <= 5; s++) {
    stars += `<i class="${s <= item.rating ? "fa-solid" : "fa-regular"} fa-star fa-2xs" aria-hidden="true"></i>`;
  }

  html += `
  <a class="card" href="${item.link}" aria-label="View ${item.name}">
    <div class="img-wrapper"><img src="${item.image}" alt="" /></div>
    <h1 class="title">${item.name}</h1>
    <p class="description">${item.description}</p>
    <div class="price">$${item.price.toLocaleString()}</div>
    <div class="rating" aria-label="Rated ${item.rating} out of 5 stars">${stars}<span>${item.rating}.0</span></div>
    <span class="buy-button" data-tooltip="Price: $${item.price.toLocaleString()}" aria-hidden="true">
      <span class="buy-button-wrapper">
        <span class="buy-button-text">Buy Now</span>
        <span class="buy-button-icon" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="currentColor" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5zM3.14 5l1.25 5h8.22l1.25-5H3.14zM5 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0zm9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"></path>
          </svg>
        </span>
      </span>
    </span>
  </a>`;
}
productGrid.innerHTML = html;
}
