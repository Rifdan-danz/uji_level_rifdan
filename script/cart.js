// Simple cart utility using localStorage
(function () {
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem("cart") || "[]");
    } catch (e) {
      return [];
    }
  }
  function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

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
      price: parsePrice(item.price),
      image: item.image || item.image_url || "",
      qty: 1,
    };
  }

  async function addToCart(itemOrId, redirect) {
    let item = itemOrId;
    if (typeof itemOrId === "number" || typeof itemOrId === "string") {
      const res = await fetch("../script/API.json");
      const data = await res.json();
      const products = Array.isArray(data) ? data : data.products || [];
      const found = products.find(
        (product) => String(product.id) === String(itemOrId),
      );
      if (!found) throw new Error("Product not found");
      item = normalizeProduct(found);
    } else {
      item = normalizeProduct(itemOrId);
    }
    const cart = getCart();
    const existing = cart.find((c) => c.id == item.id);
    if (existing) {
      existing.qty = (existing.qty || 1) + 1;
    } else {
      cart.push({
        id: item.id,
        title: item.title,
        price: item.price,
        image: item.image,
        qty: 1,
      });
    }
    saveCart(cart);
    updateCartBadge();
    // brief UI feedback
    try {
      if (window.toast) toast("Added to cart");
      else console.log("Added to cart");
    } catch (e) {}
    if (redirect) {
      try {
        const user = localStorage.getItem("user");
        if (!user) {
          // mark pending checkout and ask user to login first
          localStorage.setItem("pendingCheckout", "1");
          window.location.href = "login.html";
        } else {
          window.location.href = "kerangjang.html";
        }
      } catch (e) {
        window.location.href = "kerangjang.html";
      }
    }
  }

  function clearCart() {
    localStorage.removeItem("cart");
    updateCartBadge();
  }

  function getCartTotal() {
    const c = getCart();
    return c.reduce((s, i) => s + (Number(i.price) || 0) * (i.qty || 1), 0);
  }

  function updateCartBadge() {
    const el = document.getElementById("cart-count");
    if (el) el.textContent = getCart().reduce((s, i) => s + (i.qty || 1), 0);
  }

  // Render cart items into a container element (by id)
  function renderCartTo(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const cart = getCart();
    if (cart.length === 0) {
      container.innerHTML =
        '<div class="small muted">Your cart is empty.</div>';
      return;
    }

    const list = document.createElement("div");
    list.innerHTML = "";
    cart.forEach((item) => {
      const itemRow = document.createElement("div");
      itemRow.style.display = "flex";
      itemRow.style.alignItems = "center";
      itemRow.style.gap = "10px";
      itemRow.style.marginBottom = "10px";
      itemRow.innerHTML = `
        <img src="${item.image}" alt="${escapeHtml(item.title)}" style="width:56px;height:56px;object-fit:contain;border-radius:8px;border:1px solid #eee;background:#fff;padding:6px">
        <div style="flex:1">
          <div style="font-weight:600;font-size:14px">${escapeHtml(item.title)}</div>
          <div style="color:#667085;font-size:13px">${item.qty} × $${Number(item.price).toFixed(2)}</div>
        </div>
        <div style="font-weight:700">$${(item.qty * item.price).toFixed(2)}</div>
      `;
      list.appendChild(itemRow);
    });

    const totalRow = document.createElement("div");
    totalRow.style.marginTop = "12px";
    totalRow.style.display = "flex";
    totalRow.style.justifyContent = "space-between";
    totalRow.style.fontWeight = "700";
    totalRow.innerHTML = `<div>Total</div><div>$${getCartTotal().toFixed(2)}</div>`;

    container.innerHTML = "";
    container.appendChild(list);
    container.appendChild(totalRow);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (s) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[s];
    });
  }

  // expose API globally
  window.cart = {
    getCart,
    saveCart,
    addToCart,
    clearCart,
    getCartTotal,
    updateCartBadge,
    renderCartTo,
  };

  // initial badge update
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", updateCartBadge);
  else updateCartBadge();
})();
