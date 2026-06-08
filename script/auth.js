(function () {
  const USER_KEY = "user";
  const PENDING_CHECKOUT_KEY = "pendingCheckout";

  function qs(id) {
    return document.getElementById(id);
  }

  function parseUser() {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (err) {
      localStorage.removeItem(USER_KEY);
      return null;
    }
  }

  function getUser() {
    return parseUser();
  }

  function setUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  function clearUser() {
    localStorage.removeItem(USER_KEY);
  }

  function getUserName() {
    const user = getUser();
    return user?.name || user?.username || "User";
  }

  function isAuthenticated() {
    return !!getUser();
  }

  function setPendingCheckout() {
    localStorage.setItem(PENDING_CHECKOUT_KEY, "1");
  }

  function clearPendingCheckout() {
    localStorage.removeItem(PENDING_CHECKOUT_KEY);
  }

  function hasPendingCheckout() {
    return !!localStorage.getItem(PENDING_CHECKOUT_KEY);
  }

  function updateAuthUI() {
    const welcome = qs("welcome");
    const nameSpan = qs("user-name");
    const loginBtn = qs("login-btn");
    const logoutBtn = qs("logout-btn");
    if (isAuthenticated()) {
      if (welcome) welcome.classList.remove("hidden");
      if (nameSpan) nameSpan.textContent = getUserName();
      if (loginBtn) loginBtn.classList.add("hidden");
      if (logoutBtn) logoutBtn.classList.remove("hidden");
    } else {
      if (welcome) welcome.classList.add("hidden");
      if (loginBtn) loginBtn.classList.remove("hidden");
      if (logoutBtn) logoutBtn.classList.add("hidden");
    }
  }
  
  document.addEventListener("DOMContentLoaded", function () {
    updateAuthUI();

    const loginBtn = qs("login-btn");
    const logoutBtn = qs("logout-btn");

    if (loginBtn) {
      loginBtn.addEventListener("click", function (event) {
        event.preventDefault();
        window.location.href = "login.html";
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        clearUser();
        updateAuthUI();
      });
    }
  });

  window.auth = {
    getUser,
    setUser,
    clearUser,
    isAuthenticated,
    getUserName,
    setPendingCheckout,
    clearPendingCheckout,
    hasPendingCheckout,
    updateAuthUI,
  };
})();
