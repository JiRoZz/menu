  // ----------------------------------- DEFAULT MENU (unchanged)
  const DEFAULT_MENU = {
    categories: [
      {
        id: "beers",
        name: "🍺 Draft Beers",
        items: [
          { id: "b1", name: "Angkor Premium", price: 2.5, description: "Smooth Cambodian lager, 5%", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Angkor" },
          { id: "b2", name: "Tiger Crystal", price: 2.8, description: "Light & refreshing, 4.6%", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Tiger" },
          { id: "b3", name: "Stout Dark", price: 3.2, description: "Rich roasted notes, 6.2%", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Stout" },
          { id: "b4", name: "IPA Session", price: 3.5, description: "Hoppy & crisp, local craft", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=IPA" }
        ]
      },
      {
        id: "cocktails",
        name: "🍸 Signature Cocktails",
        items: [
          { id: "c1", name: "Mekong Mojito", price: 4.5, description: "Rum, mint, lime, soda", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Mojito" },
          { id: "c2", name: "Nom Pen Margarita", price: 5.0, description: "Tequila, triple sec, lime", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Margarita" },
          { id: "c3", name: "Passion Fruit Spritz", price: 4.8, description: "Aperol, passion fruit, prosecco", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Spritz" },
          { id: "c4", name: "Khmer Sling", price: 5.5, description: "Gin, cherry brandy, pineapple", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Sling" }
        ]
      },
      {
        id: "food",
        name: "🍔 Street Bites",
        items: [
          { id: "f1", name: "Fish & Chips", price: 7.5, description: "Beer battered fish, crispy fries", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Fish+%26+Chips" },
          { id: "f2", name: "Khmer Burger", price: 6.0, description: "Beef patty, pickled veg, chili jam", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Burger" },
          { id: "f3", name: "Spring Rolls", price: 3.9, description: "Fresh veg & herbs, dip", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Spring+Rolls" },
          { id: "f4", name: "Chicken Satay", price: 4.5, description: "Grilled skewers, peanut sauce", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Satay" }
        ]
      },
      {
        id: "spirits",
        name: "🥃 Premium Spirits",
        items: [
          { id: "s1", name: "Johnnie Walker Black", price: 6.0, description: "12yr blended scotch", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=JW+Black" },
          { id: "s2", name: "Bombay Sapphire", price: 5.5, description: "London dry gin", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Bombay" },
          { id: "s3", name: "Hennessy VS", price: 7.0, description: "Cognac, rich & smooth", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Hennessy" },
          { id: "s4", name: "Absolut Vodka", price: 4.8, description: "Swedish vodka, premium", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Absolut" }
        ]
      },
      {
        id: "soft",
        name: "🧃 Non-Alcoholic",
        items: [
          { id: "n1", name: "Fresh Lime Soda", price: 2.0, description: "Refreshing lime & soda", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Lime+Soda" },
          { id: "n2", name: "Coconut Water", price: 2.5, description: "Fresh young coconut", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Coconut" },
          { id: "n3", name: "Mango Lassi", price: 3.0, description: "Yogurt, mango, cardamom", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Mango+Lassi" },
          { id: "n4", name: "Iced Thai Tea", price: 2.2, description: "Sweet & creamy", imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=Thai+Tea" }
        ]
      }
    ]
  };

  // global state
  let currentMenu = JSON.parse(JSON.stringify(DEFAULT_MENU));
  let activeCategoryId = currentMenu.categories[0]?.id || "beers";

  const ADMIN_CREDENTIALS = { username: "admin", password: "pub123" };

  function saveMenuToLocal() {
    localStorage.setItem("pub_menu_data", JSON.stringify(currentMenu));
  }

  function loadMenuFromLocal() {
    const stored = localStorage.getItem("pub_menu_data");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.categories && Array.isArray(parsed.categories)) {
          currentMenu = parsed;
          if (!currentMenu.categories.find(c => c.id === activeCategoryId) && currentMenu.categories.length) {
            activeCategoryId = currentMenu.categories[0].id;
          }
          return;
        }
      } catch(e) {}
    }
    currentMenu = JSON.parse(JSON.stringify(DEFAULT_MENU));
    activeCategoryId = currentMenu.categories[0].id;
  }

  function renderTabs() {
    const container = document.getElementById("categoryTabs");
    if (!container) return;
    container.innerHTML = "";
    currentMenu.categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.className = `cat-btn ${activeCategoryId === cat.id ? "active" : ""}`;
      btn.textContent = cat.name;
      btn.addEventListener("click", () => {
        activeCategoryId = cat.id;
        renderTabs();
        renderItems();
      });
      container.appendChild(btn);
    });
  }

  // Show product detail modal
  function showProductDetail(item) {
    const modal = document.getElementById("productModal");
    const modalImg = document.getElementById("modalImg");
    const modalName = document.getElementById("modalName");
    const modalPrice = document.getElementById("modalPrice");
    const modalDesc = document.getElementById("modalDesc");
    const modalMeta = document.getElementById("modalMeta");

    modalImg.src = item.imageUrl && item.imageUrl.trim() !== "" ? item.imageUrl : "https://placehold.co/400x250/2a241e/7f6b5a?text=Pub+Delight";
    modalName.textContent = item.name;
    modalPrice.textContent = `$${item.price.toFixed(2)}`;
    modalDesc.textContent = item.description || "Fresh & tasty";
    // optional: add category or extra info
    modalMeta.textContent = "✨ Enjoy your meal! Ask our staff for recommendations";
    modal.style.display = "flex";
  }

  function closeProductModal() {
    document.getElementById("productModal").style.display = "none";
  }

  function renderItems() {
    const container = document.getElementById("itemsContainer");
    if (!container) return;
    const activeCat = currentMenu.categories.find(c => c.id === activeCategoryId);
    if (!activeCat || activeCat.items.length === 0) {
      container.innerHTML = `<div class="empty-message">✨ No items in this category. Use "Edit Menu" to add delicious items! ✨</div>`;
      return;
    }
    container.innerHTML = "";
    activeCat.items.forEach(item => {
      const card = document.createElement("div");
      card.className = "menu-card";
      const imgUrl = item.imageUrl && item.imageUrl.trim() !== "" ? item.imageUrl : "https://placehold.co/400x250/2a241e/7f6b5a?text=Pub+Delight";
      card.innerHTML = `
        <img class="card-img" src="${escapeHtml(imgUrl)}" alt="${escapeHtml(item.name)}" onerror="this.src='https://placehold.co/400x250/2a241e/7f6b5a?text=Image+Error'">
        <div class="card-content">
          <div class="item-name">
            <span>${escapeHtml(item.name)}</span>
            <span class="item-price">$${item.price.toFixed(2)}</span>
          </div>
          <div class="item-desc">${escapeHtml(item.description || "Fresh & tasty")}</div>
        </div>
      `;
      // Add click event to show product detail
      card.addEventListener("click", (e) => {
        e.stopPropagation();
        showProductDetail(item);
      });
      container.appendChild(card);
    });
  }

  function escapeHtml(str) { 
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
      if (m === '&') return '&amp;';
      if (m === '<') return '&lt;';
      if (m === '>') return '&gt;';
      return m;
    });
  }

  function refreshUI() {
    renderTabs();
    renderItems();
  }

  // Admin panel logic (unchanged from previous working version)
  let workingMenu = null;
  function rebuildAdminUI() {
    const adminContainer = document.getElementById("adminPanelDynamic");
    if (!adminContainer) return;
    if (!workingMenu) workingMenu = JSON.parse(JSON.stringify(currentMenu));
    adminContainer.innerHTML = "";

    workingMenu.categories.forEach((category, catIdx) => {
      const catDiv = document.createElement("div");
      catDiv.className = "category-editor";
      const headerDiv = document.createElement("div");
      headerDiv.className = "cat-header";
      const catNameInput = document.createElement("input");
      catNameInput.type = "text";
      catNameInput.value = category.name;
      catNameInput.className = "cat-name-input";
      catNameInput.addEventListener("change", (e) => {
        workingMenu.categories[catIdx].name = e.target.value;
        rebuildAdminUI();
      });
      const delCatBtn = document.createElement("button");
      delCatBtn.textContent = "🗑 Delete category";
      delCatBtn.className = "delete-cat-btn";
      delCatBtn.addEventListener("click", () => {
        if (workingMenu.categories.length <= 1) {
          alert("At least one category is required.");
          return;
        }
        workingMenu.categories.splice(catIdx, 1);
        if (workingMenu.categories.length > 0 && activeCategoryId === category.id) {
          activeCategoryId = workingMenu.categories[0].id;
        }
        rebuildAdminUI();
      });
      const addItemBtn = document.createElement("button");
      addItemBtn.textContent = "+ Add Item";
      addItemBtn.className = "add-item-btn";
      addItemBtn.addEventListener("click", () => {
        const newItem = {
          id: Date.now() + "-" + Math.random(),
          name: "New Dish",
          price: 5.0,
          description: "Delicious special",
          imageUrl: "https://placehold.co/400x250/2a241e/f5b042?text=New+Item"
        };
        workingMenu.categories[catIdx].items.push(newItem);
        rebuildAdminUI();
      });
      headerDiv.appendChild(catNameInput);
      headerDiv.appendChild(delCatBtn);
      headerDiv.appendChild(addItemBtn);
      catDiv.appendChild(headerDiv);

      const itemsListDiv = document.createElement("div");
      itemsListDiv.className = "items-list";
      category.items.forEach((item, itemIdx) => {
        const itemEditor = document.createElement("div");
        itemEditor.className = "item-editor";
        const nameField = document.createElement("div");
        nameField.className = "item-field";
        nameField.innerHTML = `<label>🍽️ Name</label><input type="text" value="${escapeHtml(item.name)}">`;
        const nameInput = nameField.querySelector("input");
        nameInput.addEventListener("change", (e) => { workingMenu.categories[catIdx].items[itemIdx].name = e.target.value; rebuildAdminUI(); });

        const priceField = document.createElement("div");
        priceField.className = "item-field";
        priceField.innerHTML = `<label>💰 Price ($)</label><input type="number" step="0.1" value="${item.price}">`;
        const priceInput = priceField.querySelector("input");
        priceInput.addEventListener("change", (e) => { workingMenu.categories[catIdx].items[itemIdx].price = parseFloat(e.target.value) || 0; rebuildAdminUI(); });

        const descField = document.createElement("div");
        descField.className = "item-field";
        descField.innerHTML = `<label>📝 Description</label><textarea rows="1">${escapeHtml(item.description || "")}</textarea>`;
        const descTextarea = descField.querySelector("textarea");
        descTextarea.addEventListener("change", (e) => { workingMenu.categories[catIdx].items[itemIdx].description = e.target.value; rebuildAdminUI(); });

        const imgField = document.createElement("div");
        imgField.className = "item-field";
        const imgPreview = document.createElement("img");
        imgPreview.className = "img-preview";
        imgPreview.src = item.imageUrl && item.imageUrl !== "" ? item.imageUrl : "https://placehold.co/55x55/3a2c22/ffb468?text=img";
        const imgUrlInput = document.createElement("input");
        imgUrlInput.type = "text";
        imgUrlInput.placeholder = "Image URL or base64";
        imgUrlInput.value = item.imageUrl || "";
        imgUrlInput.style.width = "100%";
        imgUrlInput.style.marginTop = "5px";
        imgUrlInput.addEventListener("change", (e) => {
          workingMenu.categories[catIdx].items[itemIdx].imageUrl = e.target.value;
          imgPreview.src = e.target.value || "https://placehold.co/55x55/3a2c22/ffb468?text=img";
        });
        const fileUploadLabel = document.createElement("label");
        fileUploadLabel.className = "file-upload-btn";
        fileUploadLabel.innerHTML = "📷 Upload image";
        const fileInput = document.createElement("input");
        fileInput.type = "file";
        fileInput.accept = "image/*";
        fileInput.style.display = "none";
        fileInput.addEventListener("change", (e) => {
          const file = e.target.files[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = function(ev) {
              const dataUrl = ev.target.result;
              workingMenu.categories[catIdx].items[itemIdx].imageUrl = dataUrl;
              imgUrlInput.value = dataUrl;
              imgPreview.src = dataUrl;
              rebuildAdminUI();
            };
            reader.readAsDataURL(file);
          }
        });
        fileUploadLabel.appendChild(fileInput);
        imgField.appendChild(imgPreview);
        imgField.appendChild(imgUrlInput);
        imgField.appendChild(fileUploadLabel);

        const deleteItemBtn = document.createElement("button");
        deleteItemBtn.textContent = "❌ Delete";
        deleteItemBtn.className = "delete-item-btn";
        deleteItemBtn.addEventListener("click", () => {
          workingMenu.categories[catIdx].items.splice(itemIdx, 1);
          rebuildAdminUI();
        });

        itemEditor.appendChild(nameField);
        itemEditor.appendChild(priceField);
        itemEditor.appendChild(descField);
        itemEditor.appendChild(imgField);
        itemEditor.appendChild(deleteItemBtn);
        itemsListDiv.appendChild(itemEditor);
      });
      catDiv.appendChild(itemsListDiv);
      adminContainer.appendChild(catDiv);
    });

    const addCategoryBtn = document.createElement("button");
    addCategoryBtn.className = "admin-btn";
    addCategoryBtn.style.marginTop = "20px";
    addCategoryBtn.textContent = "+ Add new category";
    addCategoryBtn.addEventListener("click", () => {
      const newId = "cat_" + Date.now();
      workingMenu.categories.push({
        id: newId,
        name: "New Category",
        items: []
      });
      rebuildAdminUI();
    });
    adminContainer.appendChild(addCategoryBtn);
  }

  function openAdmin() {
    workingMenu = JSON.parse(JSON.stringify(currentMenu));
    rebuildAdminUI();
    document.getElementById("adminModal").style.display = "flex";
  }
  function closeAdmin() { document.getElementById("adminModal").style.display = "none"; workingMenu = null; }
  function applyAndSaveAdmin() {
    if (!workingMenu) return;
    for (let cat of workingMenu.categories) {
      if (!cat.id) cat.id = "cat_" + Date.now() + Math.random();
      for (let it of cat.items) {
        if (!it.id) it.id = "item_" + Date.now() + "_" + Math.random();
        if (typeof it.price !== "number") it.price = parseFloat(it.price) || 0;
      }
    }
    currentMenu = JSON.parse(JSON.stringify(workingMenu));
    if (!currentMenu.categories.find(c => c.id === activeCategoryId) && currentMenu.categories.length) {
      activeCategoryId = currentMenu.categories[0].id;
    }
    saveMenuToLocal();
    refreshUI();
    closeAdmin();
  }
  function resetToDefault() {
    if (confirm("Reset all menu items, categories and images to default pub menu?")) {
      currentMenu = JSON.parse(JSON.stringify(DEFAULT_MENU));
      activeCategoryId = currentMenu.categories[0].id;
      saveMenuToLocal();
      refreshUI();
      if (document.getElementById("adminModal").style.display === "flex") {
        workingMenu = JSON.parse(JSON.stringify(currentMenu));
        rebuildAdminUI();
      }
    }
  }
  function exportMenuJSON() {
    const dataStr = JSON.stringify(currentMenu, null, 2);
    const blob = new Blob([dataStr], {type: "application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pub_menu_backup.json";
    a.click();
    URL.revokeObjectURL(url);
  }
  function importMenuJSON(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        if (imported.categories && Array.isArray(imported.categories)) {
          currentMenu = imported;
          if (!currentMenu.categories.length) throw new Error("No categories");
          activeCategoryId = currentMenu.categories[0].id;
          saveMenuToLocal();
          refreshUI();
          alert("Menu imported successfully!");
          if (document.getElementById("adminModal").style.display === "flex") closeAdmin();
        } else alert("Invalid menu format: missing categories array.");
      } catch(err) { alert("Error parsing JSON: " + err.message); }
    };
    reader.readAsText(file);
  }

  function showLoginModal() {
    document.getElementById("loginModal").style.display = "flex";
    document.getElementById("loginUsername").value = "";
    document.getElementById("loginPassword").value = "";
    document.getElementById("loginError").innerText = "";
  }
  function closeLoginModal() { document.getElementById("loginModal").style.display = "none"; }
  function attemptLogin() {
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      closeLoginModal();
      openAdmin();
    } else {
      document.getElementById("loginError").innerText = "Invalid username or password";
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadMenuFromLocal();
    refreshUI();

    document.getElementById("openAdminBtn").addEventListener("click", showLoginModal);
    document.getElementById("closeLoginBtn").addEventListener("click", closeLoginModal);
    document.getElementById("submitLoginBtn").addEventListener("click", attemptLogin);
    document.getElementById("closeModalBtn").addEventListener("click", closeAdmin);
    document.getElementById("saveMenuBtn").addEventListener("click", applyAndSaveAdmin);
    document.getElementById("resetDefaultBtn").addEventListener("click", resetToDefault);
    document.getElementById("exportBtn").addEventListener("click", exportMenuJSON);
    document.getElementById("importBtn").addEventListener("click", () => {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "application/json";
      input.onchange = (e) => { if (input.files && input.files[0]) importMenuJSON(input.files[0]); };
      input.click();
    });
    // product modal close
    document.getElementById("closeProductModalBtn").addEventListener("click", closeProductModal);
    window.addEventListener("click", (e) => {
      if (e.target === document.getElementById("adminModal")) closeAdmin();
      if (e.target === document.getElementById("loginModal")) closeLoginModal();
      if (e.target === document.getElementById("productModal")) closeProductModal();
    });
    // allow enter key in login
    const loginPass = document.getElementById("loginPassword");
    loginPass.addEventListener("keypress", (e) => { if (e.key === "Enter") attemptLogin(); });
    const loginUser = document.getElementById("loginUsername");
    loginUser.addEventListener("keypress", (e) => { if (e.key === "Enter") attemptLogin(); });
  });