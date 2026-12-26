document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "shopify_preview_d36vhz_2s_v1";
  const defaultState = {
    view: "Home",
    unlocked: false,
    storeName: "My Store",
    tasks: {
      product: false,
      theme: false,
      payments: false,
      domain: false,
      pakistan: false
    },
    prompts: []
  };

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!parsed) return structuredClone(defaultState);
      return {
        ...defaultState,
        ...parsed,
        tasks: { ...defaultState.tasks, ...(parsed.tasks || {}) },
        prompts: Array.isArray(parsed.prompts) ? parsed.prompts : []
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  const saveState = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  };

  const sidebar = document.getElementById("sidebar");
  const homeView = document.getElementById("homeView");
  const subView = document.getElementById("subView");
  const subViewTitle = document.getElementById("subViewTitle");
  const subViewBody = document.getElementById("subViewBody");

  const viewCopy = {
    Orders: "No orders yet for d36vhz-2s. Publish products to start receiving orders.",
    Products: "Catalog is empty. Use 'Add product' on Home to create a draft.",
    Customers: "No customer profiles yet.",
    Growth: "Track channels, promos, and Sidekick recommendations here.",
    Discounts: "Create percentage, fixed, or free-shipping discount codes.",
    Content: "Upload product photography and brand files into your image slots.",
    Markets: "Primary region: Pakistan (PKR). Add international markets anytime.",
    Analytics: "Sessions: 0 · Conversion rate: 0% · Total sales: $0.00",
    "Online Store": "Theme: Dawn (Draft) · Store URL: d36vhz-2s.myshopify.com",
    Agentic: "Configure AI storefront assistants and automated workflows.",
    Apps: "Manage installed apps and integrations for d36vhz-2s.",
    Settings: "Store handle: d36vhz-2s · Billing: Trial"
  };

  function render() {
    document.querySelectorAll(".nav-link[data-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });

    const isHome = state.view === "Home";
    homeView.hidden = !isHome;
    subView.hidden = isHome;
    if (!isHome) {
      subViewTitle.textContent = state.view;
      subViewBody.textContent = viewCopy[state.view] || `${state.view} view`;
    }

    document.getElementById("sidebarStoreName").textContent = state.storeName;
    document.getElementById("storeRenameBtn").textContent = state.storeName;

    const dot = document.getElementById("statusDot");
    const statusText = document.getElementById("statusText");
    const trialLabel = document.getElementById("trialLabel");
    const unlockBtn = document.getElementById("unlockBtn");
    const subscribeBtn = document.getElementById("subscribeBtn");

    dot.classList.toggle("unlocked", state.unlocked);
    statusText.textContent = state.unlocked ? "Selling active ($1 plan)" : "Selling locked";
    trialLabel.textContent = state.unlocked ? "Plan active: Starter $1" : "Trial ends in 2 days";
    unlockBtn.textContent = state.unlocked ? "Plan active" : "Unlock for $1";
    subscribeBtn.textContent = state.unlocked ? "Manage plan" : "Subscribe for $1";

    let completed = 0;
    document.querySelectorAll(".card[data-task]").forEach((card) => {
      const key = card.dataset.task;
      const done = Boolean(state.tasks[key]);
      if (done) completed += 1;
      card.classList.toggle("done", done);
      const toggle = card.querySelector(".task-toggle");
      if (toggle) toggle.textContent = done ? "Completed" : "Mark done";
    });
    document.getElementById("progressText").textContent = `${completed} / 5 completed`;
  }

  document.querySelectorAll(".nav-link[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      saveState();
      render();
      sidebar.classList.remove("mobile-open");
    });
  });

  document.getElementById("brandHome").addEventListener("click", (e) => {
    e.preventDefault();
    state.view = "Home";
    saveState();
    render();
  });

  document.getElementById("backHomeBtn").addEventListener("click", () => {
    state.view = "Home";
    saveState();
    render();
  });

  document.getElementById("collapseBtn").addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
  });

  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    sidebar.classList.toggle("mobile-open");
  });

  // Action modal
  const actionOverlay = document.getElementById("actionOverlay");
  const actionTitle = document.getElementById("actionTitle");
  const actionBody = document.getElementById("actionBody");

  function openAction(title, html) {
    actionTitle.textContent = title;
    actionBody.innerHTML = html;
    actionOverlay.hidden = false;
  }

  document.getElementById("closeActionBtn").addEventListener("click", () => {
    actionOverlay.hidden = true;
  });
  actionOverlay.addEventListener("click", (e) => {
    if (e.target === actionOverlay) actionOverlay.hidden = true;
  });

  function openBilling() {
    openAction(
      "Subscribe — d36vhz-2s",
      `
        <p>Activate selling for <strong>${state.storeName}</strong>.</p>
        <button type="button" class="btn-primary" id="confirmBilling">Confirm $1 Plan</button>
      `
    );
    document.getElementById("confirmBilling").addEventListener("click", () => {
      state.unlocked = true;
      saveState();
      render();
      actionOverlay.hidden = true;
      showToast("Selling unlocked");
    });
  }

  document.getElementById("unlockBtn").addEventListener("click", openBilling);
  document.getElementById("subscribeBtn").addEventListener("click", openBilling);

  document.getElementById("storeRenameBtn").addEventListener("click", () => {
    openAction(
      "Rename Store",
      `
        <input type="text" id="renameInput" value="${state.storeName}" style="padding:8px;border:1px solid #ccc;border-radius:8px;" />
        <button type="button" class="btn-primary" id="saveNameBtn">Save</button>
      `
    );
    document.getElementById("saveNameBtn").addEventListener("click", () => {
      const val = document.getElementById("renameInput").value.trim();
      if (val) {
        state.storeName = val;
        saveState();
        render();
        showToast("Store name updated");
      }
      actionOverlay.hidden = true;
    });
  });

  document.querySelectorAll(".task-action").forEach((btn) => {
    btn.addEventListener("click", () => {
      const task = btn.dataset.task;
      openAction(
        btn.textContent,
        `
          <p>Complete setup step for <strong>${task}</strong>.</p>
          <button type="button" class="btn-primary" id="finishTaskBtn">Mark Completed</button>
        `
      );
      document.getElementById("finishTaskBtn").addEventListener("click", () => {
        state.tasks[task] = true;
        saveState();
        render();
        actionOverlay.hidden = true;
        showToast(`${btn.textContent} completed`);
      });
    });
  });

  document.querySelectorAll(".task-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const task = btn.dataset.task;
      state.tasks[task] = !state.tasks[task];
      saveState();
      render();
    });
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state = structuredClone(defaultState);
    document.getElementById("promptOutput").hidden = true;
    render();
    showToast("State reset");
  });

  // Sidekick prompt
  const promptInput = document.getElementById("promptInput");
  const promptOutput = document.getElementById("promptOutput");

  function runPrompt() {
    const text = promptInput.value.trim() || "Help me find a business idea";
    state.prompts = [text, ...state.prompts].slice(0, 6);
    saveState();
    promptOutput.hidden = false;
    promptOutput.textContent = `Sidekick suggestion for "${text}": Start with 3 focused SKUs, clean studio photos, and clear COD/card checkout.`;
    promptInput.value = "";
  }

  document.getElementById("promptForm").addEventListener("submit", (e) => {
    e.preventDefault();
    runPrompt();
  });
  document.getElementById("runBtn").addEventListener("click", runPrompt);

  document.getElementById("recentsBtn").addEventListener("click", () => {
    const items = state.prompts.length
      ? state.prompts.map((p) => `<li>${p}</li>`).join("")
      : "<li>No recent prompts yet.</li>";
    openAction("Recent Prompts", `<ul style="padding-left:18px;">${items}</ul>`);
  });

  document.getElementById("attachBtn").addEventListener("click", () => showToast("Attachment ready"));
  document.getElementById("voiceBtn").addEventListener("click", () => showToast("Voice ready"));
  document.getElementById("bellBtn").addEventListener("click", () => showToast("No new notifications"));

  // Search modal (Ctrl + K)
  const searchOverlay = document.getElementById("searchOverlay");
  const searchInput = document.getElementById("searchInput");
  const searchList = document.getElementById("searchList");
  const routes = Object.keys(viewCopy).concat("Home");

  function renderSearch(query = "") {
    const q = query.trim().toLowerCase();
    const matches = routes.filter((r) => r.toLowerCase().includes(q));
    searchList.innerHTML = matches.length
      ? matches.map((m) => `<li data-r="${m}">${m}</li>`).join("")
      : "<li>No results</li>";
  }

  function openSearch() {
    searchOverlay.hidden = false;
    searchInput.value = "";
    renderSearch();
    searchInput.focus();
  }

  document.getElementById("searchTrigger").addEventListener("click", openSearch);
  document.getElementById("closeSearchBtn").addEventListener("click", () => {
    searchOverlay.hidden = true;
  });
  searchOverlay.addEventListener("click", (e) => {
    if (e.target === searchOverlay) searchOverlay.hidden = true;
  });
  searchInput.addEventListener("input", (e) => renderSearch(e.target.value));
  searchList.addEventListener("click", (e) => {
    const li = e.target.closest("li[data-r]");
    if (!li) return;
    state.view = li.dataset.r;
    saveState();
    render();
    searchOverlay.hidden = true;
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (e.key === "Escape") {
      searchOverlay.hidden = true;
      actionOverlay.hidden = true;
    }
  });

  render();
});



