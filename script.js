const INTERVAL = 4000; // 4 seconds
const hero = document.querySelector(".hero");
const slides = hero ? hero.querySelectorAll("img") : [];

// Keep the glass navigation highlight in sync with the current page and visible section.
const menuLinks = [...document.querySelectorAll(".menu a")];
const setActiveLink = (link) => {
  menuLinks.forEach((item) => {
    const active = item === link;
    item.classList.toggle("active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
};

const currentPageLink = menuLinks.find((link) => {
  const url = new URL(link.href, window.location.href);
  return url.origin === window.location.origin && url.pathname === window.location.pathname && !url.hash;
});
if (currentPageLink) setActiveLink(currentPageLink);

menuLinks.forEach((link) => {
  link.addEventListener("click", () => setActiveLink(link));
});

const sectionLinks = menuLinks
  .map((link) => ({ link, section: document.getElementById(link.dataset.section) }))
  .filter(({ section }) => section);

if ("IntersectionObserver" in window && sectionLinks.length) {
  const visibleSections = new Map();
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => visibleSections.set(entry.target, entry.isIntersecting));
    const current = [...sectionLinks].reverse().find(({ section }) => visibleSections.get(section));
    if (current) setActiveLink(current.link);
  }, { rootMargin: "-20% 0px -55% 0px" });
  sectionLinks.forEach(({ section }) => sectionObserver.observe(section));
}

if (hero && slides.length) {

// Build the position dots (display only, not clickable)
const dotsWrap = document.createElement("div");
dotsWrap.className = "dots";
dotsWrap.setAttribute("aria-hidden", "true");

slides.forEach((_, i) => {
  const dot = document.createElement("span");
  if (i === 0) dot.classList.add("active");
  dotsWrap.appendChild(dot);
});

hero.appendChild(dotsWrap);
const dots = dotsWrap.querySelectorAll("span");

let current = 0;

setInterval(() => {
  if (document.hidden) return; // Don't advance in background tabs
  
  slides[current].classList.remove("active");
  dots[current].classList.remove("active");
  
  current = (current + 1) % slides.length;
  
  slides[current].classList.add("active");
  dots[current].classList.add("active");
}, INTERVAL);
}

function w2(params) {
  document.querySelector("")
  
}
