// 1. Ambil data keranjang dari localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// 2. Ambil elemen tempat menampilkan daftar keranjang
const cartContainer = document.getElementById("cart-container");

// 3. Format harga menjadi IDR (contoh: Rp100.000)
function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  if (window.cart && typeof window.cart.updateCartBadge === "function") {
    window.cart.updateCartBadge();
  }
}

function getSelectedItems() {
  const selectedIndexes = Array.from(
    document.querySelectorAll(".cart-item-checkbox:checked"),
  ).map((checkbox) => Number(checkbox.value));
  return cart.filter((item, index) => selectedIndexes.includes(index));
}

function calculateTotals(selectedItems) {
  const totalQuantity = selectedItems.reduce(
9    (sum, item) => sum + (item.quantity ?? item.qty ?? 1),
    0,
  );
  const totalPrice = selectedItems.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * (item.quantity ?? item.qty ?? 1),
    0,
  );
  return { totalQuantity, totalPrice };
}

function renderCart() {
  if (!cartContainer) return;

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="bg-white p-6 rounded-[1.5rem] border border-slate-200 text-center text-slate-950 shadow-sm">
        Keranjang kosong. Silakan tambahkan produk.
      </div>
    `;
    return;
  }

  const rows = cart
    .map((item, index) => {
      const quantity = item.quantity ?? item.qty ?? 1;
      const title = item.title || "Produk";
      const price = Number(item.price || 0);
      return `
      <div class="bg-white rounded-[1.5rem] border border-slate-200 p-5 shadow-sm">
        <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div class="flex items-start gap-4">
            <label class="shrink-0 mt-1">
              <input type="checkbox" class="cart-item-checkbox h-5 w-5 text-sky-400 rounded border-slate-300 bg-white" value="${index}" checked />
            </label>
            <img src="${item.image || "https://via.placeholder.com/150"}" class="h-28 w-28 rounded-[1.25rem] object-cover border border-slate-200" alt="${title}" />
            <div>
              <h3 class="text-lg font-semibold text-slate-950">${title}</h3>
              <p class="text-sm text-slate-600 mt-2">${formatCurrency(price)} × ${quantity} = ${formatCurrency(price * quantity)}</p>
            </div>
          </div>
          <div class="flex flex-col gap-3 items-start sm:items-end">
            <div class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 p-2">
              <button type="button" class="decrease-qty inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 border border-slate-300 text-slate-950" data-item-index="${index}">-</button>
              <span class="w-12 text-center text-lg font-semibold text-slate-950">${quantity}</span>
              <button type="button" class="increase-qty inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-500 text-white hover:bg-sky-400" data-item-index="${index}">+</button>
            </div>
            <div class="flex items-center gap-4 text-sm text-slate-600">
              <span>Stok: ${item.stock ?? "-"}</span>
              <button type="button" class="remove-item text-sm text-sky-500 hover:text-sky-700" data-item-index="${index}">Hapus</button>
            </div>
          </div>
        </div>
      </div>
      `;
    })
    .join("");

  const allTotals = calculateTotals(cart);

  cartContainer.innerHTML = `
    <div class="grid gap-6 xl:grid-cols-[2fr_1fr]">
      <div class="space-y-4">
        <div class="bg-white rounded-[1.5rem] border border-slate-200 p-5 shadow-sm">
          <div class="flex items-center justify-between gap-4">
            <div>
              <p class="text-sm text-sky-500 font-semibold">Kirim Pesanan</p>
              <h2 class="mt-2 text-2xl font-semibold text-slate-950">Pilih item yang akan dikirim</h2>
            </div>
            <button id="select-all-btn" class="text-sm text-slate-950 bg-slate-100 border border-slate-200 px-4 py-2 rounded-full hover:bg-slate-50 transition">Pilih Semua</button>
          </div>
        </div>
        ${rows}
      </div>
      <aside class="space-y-4">
        <div class="bg-white rounded-[1.5rem] border border-slate-200 p-5 shadow-sm">
          <h3 class="text-lg font-semibold text-slate-950 mb-4">Ringkasan Pesanan</h3>
          <div class="space-y-3 text-sm text-slate-700">
            <div class="flex items-center justify-between">
              <span>Subtotal dipilih</span>
              <span id="selected-total-items" class="font-semibold text-slate-950">${allTotals.totalQuantity} barang</span>
            </div>
            <div class="flex items-center justify-between">
              <span>Total Harga</span>
              <span id="selected-total-price" class="font-semibold text-slate-950">${formatCurrency(allTotals.totalPrice)}</span>
            </div>
            <div class="flex items-center justify-between">
              <span>Ongkir</span>
              <span class="font-semibold text-sky-500">Gratis</span>
            </div>
          </div>
          <div class="mt-5 space-y-3">
            <button id="checkout-selected" class="w-full rounded-full bg-sky-500 px-4 py-3 text-white font-semibold hover:bg-sky-400 transition">Checkout Terpilih</button>
            <button id="checkout-all" class="w-full rounded-full border border-slate-200 bg-slate-100 px-4 py-3 text-slate-950 text-sm font-semibold hover:bg-slate-50 transition">Checkout Semua</button>
          </div>
        </div>
        <div class="bg-white rounded-[1.5rem] border border-slate-200 p-5 shadow-sm">
          <h3 class="text-lg font-semibold text-slate-950 mb-3">Alamat Pengiriman</h3>
          <p class="text-sm text-slate-700 mb-4">Pilih alamat pengiriman dan periksa kembali informasi pesanan sebelum checkout.</p>
          <div class="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            Jalan Contoh No. 123<br />Jakarta, Indonesia
          </div>
        </div>
      </aside>
    </div>
  `;

  attachCartEvents();
  updateSummary();
}

function updateSummary() {
  const selectedItems = getSelectedItems();
  const { totalQuantity, totalPrice } = calculateTotals(selectedItems);
  const selectedLabel = `${totalQuantity} barang`;

  const totalPriceEl = document.getElementById("selected-total-price");
  const totalItemsEl = document.getElementById("selected-total-items");
  if (totalPriceEl) totalPriceEl.textContent = formatCurrency(totalPrice);
  if (totalItemsEl) totalItemsEl.textContent = selectedLabel;
}

function attachCartEvents() {
  const checkboxes = Array.from(
    document.querySelectorAll(".cart-item-checkbox"),
  );
  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", updateSummary);
  });

  const selectAllBtn = document.getElementById("select-all-btn");
  if (selectAllBtn) {
    selectAllBtn.addEventListener("click", () => {
      const allChecked =
        Array.from(document.querySelectorAll(".cart-item-checkbox:checked"))
          .length === cart.length;
      document.querySelectorAll(".cart-item-checkbox").forEach((checkbox) => {
        checkbox.checked = !allChecked;
      });
      selectAllBtn.textContent = allChecked
        ? "Pilih Semua"
        : "Batal Pilih Semua";
      updateSummary();
    });
  }

  document.querySelectorAll(".increase-qty").forEach((button) => {
    button.addEventListener("click", () => {
      const itemIndex = Number(button.dataset.itemIndex);
      if (!Number.isFinite(itemIndex) || !cart[itemIndex]) return;
      cart[itemIndex].quantity =
        (cart[itemIndex].quantity ?? cart[itemIndex].qty ?? 1) + 1;
      saveCart();
      renderCart();
    });
  });

  document.querySelectorAll(".decrease-qty").forEach((button) => {
    button.addEventListener("click", () => {
      const itemIndex = Number(button.dataset.itemIndex);
      if (!Number.isFinite(itemIndex) || !cart[itemIndex]) return;
      const current = cart[itemIndex].quantity ?? cart[itemIndex].qty ?? 1;
      cart[itemIndex].quantity = Math.max(1, current - 1);
      saveCart();
      renderCart();
    });
  });

  document.querySelectorAll(".remove-item").forEach((button) => {
    button.addEventListener("click", () => {
      const itemIndex = Number(button.dataset.itemIndex);
      if (!Number.isFinite(itemIndex)) return;
      cart = cart.filter((_, index) => index !== itemIndex);
      saveCart();
      renderCart();
    });
  });

  const checkoutSelected = document.getElementById("checkout-selected");
  if (checkoutSelected) {
    checkoutSelected.addEventListener("click", () => {
      const selectedIndexes = Array.from(
        document.querySelectorAll(".cart-item-checkbox:checked"),
      ).map((checkbox) => Number(checkbox.value));
      if (selectedIndexes.length === 0) {
        alert("Pilih minimal satu item untuk checkout.");
        return;
      }
      const userRaw = localStorage.getItem("user");
      if (!userRaw) {
        localStorage.setItem("pendingCheckout", "1");
        window.location.href = "login.html";
        return;
      }
      cart = cart.filter((_, index) => !selectedIndexes.includes(index));
      saveCart();
      alert(
        "Checkout terpilih berhasil. Barang yang dicentang telah diproses.",
      );
      renderCart();
    });
  }

  const checkoutAll = document.getElementById("checkout-all");
  if (checkoutAll) {
    checkoutAll.addEventListener("click", () => {
      if (cart.length === 0) {
        alert("Tidak ada barang untuk checkout.");
        return;
      }
      const userRaw = localStorage.getItem("user");
      if (!userRaw) {
        localStorage.setItem("pendingCheckout", "1");
        window.location.href = "login.html";
        return;
      }
      cart = [];
      saveCart();
      alert("Checkout semua barang berhasil.");
      renderCart();
    });
  }

  const clearButton = document.getElementById("clear-cart");
  if (clearButton) {
    clearButton.addEventListener("click", () => {
      cart = [];
      saveCart();
      renderCart();
    });
  }
}

renderCart();
