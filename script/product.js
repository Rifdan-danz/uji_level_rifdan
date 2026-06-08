const api = "../script/API.json";

function parsePrice(value) {
  if (typeof value === "number") return value;
  if (typeof value !== "string") return 0;
  const cleaned = value
    .replace(/[^0-9,.-]/g, "")
    .replace(/\./g, "")
    .replace(/,/g, ".");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatPrice(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  }
  return value || "";
}

function normalizeProduct(item) {
  const priceValue = parsePrice(item.price);
  return {
    id: item.id,
    title: item.title || item.name || "Produk",
    category: item.category || "",
    image: item.image || item.image_url || "",
    priceValue,
    priceLabel:
      typeof item.price === "string" ? item.price : formatPrice(priceValue),
  };
}

fetch(api)
  .then((respon) => respon.json())
  .then((data) => {
    console.log(data);
    const products = Array.isArray(data) ? data : data.products || [];
    let hasil = "";
    products.forEach((element) => {
      const product = normalizeProduct(element);
      hasil += `
        <div class="w-full bg-white p-6 border border-default rounded-base shadow-xs flex flex-col h-full">
            <div class="w-full h-52 p-0 mb-6 flex items-center justify-center">
            <img class="max-h-48 w-auto object-contain rounded-lg shadow-lg" src="${product.image}" alt="${product.title}" />
          </div>

          <p class="text-sm text-muted mb-2 text-center">${product.category || ""}</p>

          <h3 class="text-lg text-heading font-semibold tracking-tight text-center line-clamp-2">${product.title}</h3>

          <div class="flex items-center justify-center space-x-2 mt-3">
            <div class="flex items-center space-x-1">
              <svg class="w-5 h-5 text-fg-yellow" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
              <svg class="w-5 h-5 text-fg-yellow" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
              <svg class="w-5 h-5 text-fg-yellow" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
              <svg class="w-5 h-5 text-fg-yellow" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
              <svg class="w-5 h-5 text-fg-yellow" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
            </div>
            <span class="bg-brand-softer border border-brand-subtle text-fg-brand-strong text-xs font-medium px-1.5 py-0.5 rounded-sm">5.0</span>
          </div>

          <div class="text-center mt-6">
            <div class="text-xl font-semibold text-heading">${product.priceLabel}</div>
          </div>

          <div class="mt-auto flex items-center justify-between gap-3 pt-6">
            <a href="detail.html?id=${product.id}" class="flex-1 inline-flex items-center justify-center text-heading bg-neutral-secondary-soft hover:bg-neutral-tertiary border border-default rounded-base text-base px-4 py-3">Detail</a>
            <button type="button" onclick="cart.addToCart(${product.id}, true)" class="w-12 h-12 inline-flex items-center justify-center text-heading hover:text-brand hover:bg-brand/10 bg-neutral-secondary-soft hover:bg-neutral-tertiary border border-default rounded-base transition-colors duration-200" title="Add to Cart">
              <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
            </button>
          </div>
        </div>
      `;
    });
    document.getElementById("container").innerHTML = hasil;
  });
