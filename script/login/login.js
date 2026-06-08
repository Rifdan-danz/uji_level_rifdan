(function () {
  const auth = window.auth;

  function qs(id) {
    return document.getElementById(id);
  }

  function isLoginPage() {
    return location.pathname.endsWith("login.html");
  }

  function showLoginModal() {
    const modal = qs("login-modal");
    if (modal) modal.classList.remove("hidden");
  }

  function hideLoginModal() {
    const modal = qs("login-modal");
    if (modal) modal.classList.add("hidden");
  }

  function handleLoginSubmit() { 
    const usernameInput =
      qs("login-username") || qs("username") || qs("login-name") || qs("name");
    const passwordInput = qs("login-password") || qs("password");
    if (!usernameInput || !passwordInput) return;

    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    if (!username) {
      alert("Masukkan username untuk login");
      return;
    }
    if (!password) {
      alert("Masukkan password untuk login");
      return;
    }

    const hadPendingCheckout = auth.hasPendingCheckout();
    auth.setUser({ username, password });
    auth.clearPendingCheckout();
    auth.updateAuthUI();

    if (isLoginPage()) {
      if (hadPendingCheckout) {
        window.location.href = "kerangjang.html";
      } else {
        window.location.href = "product.html";
      }
    } else {
      if (hadPendingCheckout) {
        window.location.href = "kerangjang.html";
      } else {
        hideLoginModal();
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const loginCancel = qs("login-cancel");
    const loginSubmit = qs("login-submit") || qs("submit");

    if (loginCancel) {
      loginCancel.addEventListener("click", function () {
        hideLoginModal();
      });
    }

    if (loginSubmit) {
      loginSubmit.addEventListener("click", function (event) {
        event.preventDefault();
        handleLoginSubmit();
      });
    }

    if (!isLoginPage() && location.hash === "#login") {
      showLoginModal();
    }
  });
})();
