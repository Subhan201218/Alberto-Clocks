(() => {
  const links = [...document.querySelectorAll(".site-header .menu a")];
  if (!links.length) return;

  const activate = (link) => {
    links.forEach((item) => {
      const active = item === link;
      item.classList.toggle("active", active);
      if (active) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
  };

  const url = new URL(window.location.href);
  const hashLink = url.hash && links.find((link) => link.hash === url.hash && new URL(link.href, url).pathname === url.pathname);
  const pageLink = links.find((link) => {
    const target = new URL(link.href, url);
    return target.origin === url.origin && target.pathname === url.pathname;
  });
  const collectionPage = /(?:^|\/)(?:new|casual|smart|limited|diamond|gold)\.html$/i.test(url.pathname)
    || /(?:^|\/)buy\/product-\d+\.html$/i.test(url.pathname);
  const collectionLink = collectionPage
    ? links.find((link) => new URL(link.href, url).pathname.endsWith("/products.html"))
    : null;
  activate(hashLink || pageLink || collectionLink || links[0]);

  links.forEach((link) => link.addEventListener("click", () => activate(link)));

  const sections = links
    .map((link) => {
      const target = new URL(link.href, url);
      const section = document.getElementById(link.dataset.section)
        || (target.origin === url.origin && target.pathname === url.pathname && link.hash
          ? document.getElementById(decodeURIComponent(link.hash.slice(1)))
          : null);
      return { link, section };
    })
    .filter(({ section }) => section);

  if ("IntersectionObserver" in window && sections.length) {
    const visible = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => visible.set(entry.target, entry.isIntersecting));
      const current = [...sections].reverse().find(({ section }) => visible.get(section));
      if (current) activate(current.link);
    }, { rootMargin: "-20% 0px -55% 0px" });
    sections.forEach(({ section }) => observer.observe(section));
  }
})();
