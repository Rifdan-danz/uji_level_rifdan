// Ambil ID produk dari URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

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

function normalizeProduct(item) {
  return {
    id: item.id,
    title: item.title || item.name || "Produk",
    description: item.description || item.desc || "",
    category: item.category || "",
    image: item.image || item.image_url || "",
    price: item.price,
    priceValue: parsePrice(item.price),
    rating: item.rating?.rate || item.rating || "",
    reviewCount: item.rating?.count || item.reviewCount || "",
  };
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

function renderProductDetail(element) {
  const detailContainer = document.getElementById("detail-product");
  const reviewText = element.reviewCount
    ? `${element.reviewCount} reviews`
    : "No reviews";
  const displayPrice =
    typeof element.price === "string"
      ? element.price
      : formatPrice(element.priceValue);

  detailContainer.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
            <!-- Image Column -->
            <div class="flex items-center justify-center p-0">
                <img class="max-h-80 md:max-h-96 w-auto object-contain drop-shadow-xl transition-transform hover:scale-105" src="${element.image}" alt="${element.title}">
            </div>

            <!-- Content Column -->
            <div class="flex flex-col">
                <div class="mb-4">
                    <span class="bg-brand-softer border border-brand-subtle text-fg-brand-strong text-sm font-medium px-2.5 py-0.5 rounded-base uppercase tracking-wider">${element.category}</span>
                </div>
                
                <h1 class="text-3xl md:text-4xl text-heading font-bold mb-4">${element.title}</h1>
                
                <div class="flex items-center space-x-4 mb-6">
                    <div class="flex items-center">
                        <svg class="w-5 h-5 text-fg-yellow" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
                        </svg>
                        <span class="ml-2 text-heading font-semibold">${element.rating}</span>
                    </div>
                    <span class="text-body">(${reviewText})</span>
                </div>

                <div class="text-4xl font-bold text-heading mb-8">${displayPrice}</div>

                <div class="prose prose-neutral mb-8">
                    <h3 class="text-lg font-semibold text-heading mb-2">Description</h3>
                    <p class="text-body leading-relaxed">${element.description}</p>
                </div>

                <div class="mt-auto flex flex-col sm:flex-row gap-4">
                    <button type="button" onclick="cart.addToCart(${element.id}, true)" class="flex-1 text-white bg-brand hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium font-bold rounded-base text-lg px-8 py-4 text-center transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                        Add to Cart
                    </button> 
                    <a href="product.html" class="flex-1 text-heading bg-neutral-secondary-medium hover:bg-neutral-tertiary-medium border border-default-medium font-bold rounded-base text-lg px-8 py-4 text-center transition-all">
                        Back to Shop
                    </a>
                </div>
            </div>
        </div>
      `;
}

function renderRecommendations(allProducts, currentId, limit = 4) {
  const recContainer = document.getElementById("recommendations-container");
  if (!recContainer) return;

  // Pilih produk selain produk saat ini, prioritaskan yang se-kategori jika tersedia
  const currentCategory = allProducts.find(
    (x) => String(x.id) === String(currentId),
  )?.category;
  const others = allProducts.filter((p) => String(p.id) !== String(currentId));
  const sameCategory = others.filter((p) => p.category === currentCategory);

  let picks = sameCategory.slice(0, limit);
  if (picks.length < limit) {
    const extra = others
      .filter(
        (p) => !picks.some((picked) => String(picked.id) === String(p.id)),
      )
      .slice(0, limit - picks.length);
    picks = picks.concat(extra);
  }

  picks = picks.slice(0, limit);

  if (!picks.length) {
    recContainer.innerHTML = "";
    return;
  }

  let html = "";

  picks.forEach((p) => {
    const prod = normalizeProduct(p);
    const priceLabel =
      typeof p.price === "string" ? p.price : formatPrice(prod.priceValue);
    html += `
      <a href="detail.html?id=${prod.id}" class="flex flex-col bg-white border border-default rounded-base shadow-xs overflow-hidden hover:shadow-md transition-all duration-300 h-full p-4 group">
        <div class="w-full h-48 flex items-center justify-center mb-4 overflow-hidden">
          <img src="${prod.image}" alt="${prod.title}" class="max-h-40 w-auto object-contain group-hover:scale-110 transition-transform" />
        </div>
        <div class="flex-1 flex flex-col">
          <p class="text-sm text-muted mb-2 text-center">${prod.category || ""}</p>
          <h3 class="text-base font-semibold text-heading text-center line-clamp-2">${prod.title}</h3>
          
          <div class="text-center text-lg font-extrabold text-heading mt-4">${priceLabel}</div>
          <div class="mt-auto flex items-center gap-2 pt-4">
            <span class="flex-1 inline-flex items-center justify-center text-heading bg-neutral-secondary-soft hover:bg-neutral-tertiary border border-default rounded-base text-xs font-bold px-3 py-2 transition-colors">Detail</span>
            <button type="button" onclick="cart.addToCart(${p.id}, true)" class="w-10 h-10 inline-flex items-center justify-center text-heading hover:text-brand hover:bg-brand/10 bg-neutral-secondary-soft border border-default rounded-base transition-colors" title="Add to Cart">
              <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
            </button>
          </div>
        </div>
      </a>
    `;
  });

  recContainer.innerHTML = html;
}

if (productId) {
  fetch("../script/API.json")
    .then((respon) => respon.json())
    .then((data) => {
      const products = Array.isArray(data) ? data : data.products || [];
      const element = products.find(
        (product) => String(product.id) === String(productId),
      );
      if (!element) {
        throw new Error("Product not found");
      }
      renderProductDetail(normalizeProduct(element));
      // render rekomendasi berdasarkan daftar produk yang sama
      renderRecommendations(products, element.id, 4);
    })
    .catch((error) => {
      console.error("Error loading product detail:", error);
      document.getElementById("detail-product").innerHTML = `
            <div class="text-center py-10 text-red-500">
                Gagal memuat detail produk. Silakan coba lagi nanti.
            </div>
        `;
    });
} else {
  document.getElementById("detail-product").innerHTML = `
        <div class="text-center py-10 text-heading">
            ID Produk tidak ditemukan.
            <br>
            <a href="product.html" class="text-brand hover:underline mt-4 inline-block">Kembali ke Produk</a>
        </div>
    `;
}
