let currentUser = null;
let allListings = [];
let selectedCategory = "All";
let uploadedPhoto = "";

const LISTINGS_KEY = "campusswap_listings";
const USERS_KEY = "campusswap_users";
const CURRENT_USER_KEY = "campusswap_current_user";
const REPORTS_KEY = "campusswap_reports";

// Default sample listings shown on first load
const SAMPLE_ADS = [
  {
    id: "sample-1",
    title: "Casio fx-991EX Scientific Calculator",
    price: 4200,
    category: "Electronics",
    courseCode: "AS1104",
    faculty: "Applied Sciences",
    condition: "Like new",
    description: "Original Casio scientific calculator with slide cover and working battery.",
    phone: "0712345603",
    sellerName: "Kasun",
    status: "available",
    photoBase64: "assets/Cal.jpg",
    featured: true,
    createdAt: 1765450000000
  },
  {
    id: "sample-2",
    title: "Fullscape Paper Pack (200 Ruled Sheets)",
    price: 650,
    category: "Other",
    courseCode: "",
    faculty: "Management Studies",
    condition: "New",
    description: "Unused bundle of full scape / foolscap writing papers for assignments and exams.",
    phone: "0774567810",
    sellerName: "Nimali",
    status: "available",
    photoBase64: "assets/Paper pack.jpg",
    featured: false,
    createdAt: 1765446400000
  },
  {
    id: "sample-3",
    title: "IS1101 Information Systems Textbook",
    price: 1800,
    category: "Books",
    courseCode: "IS1101",
    faculty: "Computing",
    condition: "Like new",
    description: "Clean copy used for one semester. Handover near main library.",
    phone: "0771234501",
    sellerName: "Tharindu",
    status: "available",
    photoBase64: "assets/Textbook.jpg",
    featured: true,
    createdAt: 1765442800000
  },
  {
    id: "sample-4",
    title: "IS2105 Past Papers & Revision Pack",
    price: 450,
    category: "Past papers",
    courseCode: "IS2105",
    faculty: "Computing",
    condition: "Used",
    description: "Spiral-bound 2019-2024 past papers with short notes.",
    phone: "0771234502",
    sellerName: "Hiruni",
    status: "available",
    photoBase64: "assets/Past paper .jpg",
    featured: false,
    createdAt: 1765439200000
  },
  {
    id: "sample-5",
    title: "White Cotton Lab Coat (Medium)",
    price: 1200,
    category: "Lab gear",
    courseCode: "AG1102",
    faculty: "Agricultural Sciences",
    condition: "Used",
    description: "Freshly washed, no stains or tears. Medium size.",
    phone: "0763456704",
    sellerName: "Dinithi",
    status: "available",
    photoBase64: "assest/ LAB COAT.jpg",
    featured: false,
    createdAt: 1765435600000
  },
  {
    id: "sample-6",
    title: "Electric Kettle 1.5L Stainless Steel",
    price: 2800,
    category: "Hostel stuff",
    courseCode: "",
    faculty: "Management Studies",
    condition: "Used",
    description: "Boils water fast. Moving out of the hostel this week.",
    phone: "0774567805",
    sellerName: "Sahan",
    status: "available",
    photoBase64: "assets/Jug .jpg",
    featured: false,
    createdAt: 1765432000000
  },
  {
    id: "sample-7",
    title: "12-inch Table Fan (3 Speed)",
    price: 4900,
    category: "Hostel stuff",
    courseCode: "",
    faculty: "Social Sciences & Languages",
    condition: "Like new",
    description: "Quiet motor and strong airflow. Great for hostel rooms.",
    phone: "0705678906",
    sellerName: "Kavindi",
    status: "available",
    photoBase64: "assets/Fan.jpg",
    featured: false,
    createdAt: 1765428400000
  },
  {
    id: "sample-8",
    title: "Financial Accounting Principles 5th Ed.",
    price: 2100,
    category: "Books",
    courseCode: "MG1201",
    faculty: "Management Studies",
    condition: "Used",
    description: "Good binding and clean pages for first-year management.",
    phone: "0776789007",
    sellerName: "Chathura",
    status: "available",
    photoBase64: "assets/Financial Accounting with International Financial Reporting Standards(5th edition)Weygandt, Kimmel.jpg",
    featured: false,
    createdAt: 1765424800000
  },
  {
    id: "sample-9",
    title: "Arduino Uno Starter Kit",
    price: 3600,
    category: "Electronics",
    courseCode: "TE2104",
    faculty: "Technology",
    condition: "Like new",
    description: "Includes USB cable, breadboard, jumper wires, and sensors.",
    phone: "0717890108",
    sellerName: "Pasindu",
    status: "available",
    photoBase64: "assets/Arduino uno starter kit.jpg",
    featured: true,
    createdAt: 1765421200000
  },
  {
    id: "sample-10",
    title: "Surveying Drawing Instrument Box",
    price: 1650,
    category: "Lab gear",
    courseCode: "GM2201",
    faculty: "Geomatics",
    condition: "New",
    description: "Complete geometry and drafting kit, unopened spare.",
    phone: "0758901209",
    sellerName: "Malith",
    status: "available",
    photoBase64: "assets/surveying drawing instrument box .jpg",
    featured: false,
    createdAt: 1765417600000
  },
  {
    id: "sample-11",
    title: "Anatomy Flashcards & Past MCQ Bundle",
    price: 950,
    category: "Past papers",
    courseCode: "MD1102",
    faculty: "Medicine",
    condition: "Like new",
    description: "Laminated flashcards plus printed past MCQ sets.",
    phone: "0779012310",
    sellerName: "Senuri",
    status: "available",
    photoBase64: "assets/Past mcq.jpg",
    featured: false,
    createdAt: 1765414000000
  },
  {
    id: "sample-12",
    title: "Graph Book & A4 Assignment File Bundle",
    price: 550,
    category: "Other",
    courseCode: "",
    faculty: "Applied Sciences",
    condition: "New",
    description: "2 unused graph books and 4 clear-pocket assignment files.",
    phone: "0771122312",
    sellerName: "Dilshan",
    status: "available",
    photoBase64: "assets/Graph book.jpg",
    featured: false,
    createdAt: 1765410400000
  }
];

// Category icons using Font Awesome classes
const CATEGORY_ICONS = {
  "Books": "fa-solid fa-book",
  "Past papers": "fa-solid fa-file-lines",
  "Lab gear": "fa-solid fa-flask",
  "Electronics": "fa-solid fa-laptop",
  "Hostel stuff": "fa-solid fa-house",
  "Other": "fa-solid fa-box"
};

// Local storage helper functions
function getStoredListings() {
  try {
    const saved = localStorage.getItem(LISTINGS_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (err) {
    // Fallback to sample ads if storage is unreadable
  }
  localStorage.setItem(LISTINGS_KEY, JSON.stringify(SAMPLE_ADS));
  return SAMPLE_ADS.slice();
}

function saveListings(list) {
  localStorage.setItem(LISTINGS_KEY, JSON.stringify(list));
}

function getStoredUsers() {
  try {
    const saved = localStorage.getItem(USERS_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (err) {
    return [];
  }
  return [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  try {
    const saved = localStorage.getItem(CURRENT_USER_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (err) {
    return null;
  }
  return null;
}

function setCurrentUser(user) {
  currentUser = user;
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
}

// Helper functions
function safeText(text) {
  return String(text || "").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function formatPrice(num) {
  return "Rs. " + Number(num || 0).toLocaleString("en-LK");
}

function getTint(category) {
  const name = (category || "Other").toLowerCase().replaceAll(" ", "-");
  return "tint-" + name;
}

function formatDate(ms) {
  if (!ms) {
    return "Recently";
  }
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function showMsg(el, text, isError) {
  if (!el) {
    return;
  }
  el.textContent = text;
  if (isError) {
    el.className = "msg msg-error";
  } else {
    el.className = "msg msg-ok";
  }
}

function waLink(phone, title) {
  let digits = String(phone || "").replaceAll(" ", "").replaceAll("-", "");
  if (digits.startsWith("+")) {
    digits = digits.slice(1);
  }
  if (digits.startsWith("0")) {
    digits = "94" + digits.slice(1);
  }
  const message = encodeURIComponent("Hi, I saw your ad on CampusSwap: " + title);
  return "https://wa.me/" + digits + "?text=" + message;
}

function getCategoryIcon(category) {
  const iconClass = CATEGORY_ICONS[category] || CATEGORY_ICONS["Other"];
  return `<div class="cat-icon"><i class="${iconClass}"></i></div>`;
}

// Render navbar and footer
function renderLayout(user) {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");

  if (header) {
    let authHtml = `<a href="login.html" class="btn btn-secondary btn-sm">Login</a>`;
    if (user) {
      const name = user.displayName || user.email.split("@")[0];
      authHtml = `
        <span class="nav-user">${safeText(name)}</span>
        <button type="button" id="logout-btn" class="btn btn-secondary btn-sm">Logout</button>
      `;
    }

    header.innerHTML = `
      <div class="container nav-bar">
        <a href="index.html" class="logo">
          <img src="assets/logo.png" alt="CampusSwap">
        </a>
        <div class="nav-actions">
          <a href="post.html" class="btn btn-primary btn-sm">Post ad</a>
          ${authHtml}
        </div>
      </div>
    `;

    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
      logoutBtn.onclick = function () {
        setCurrentUser(null);
        location.href = "index.html";
      };
    }
  }

  if (footer) {
    footer.innerHTML = `
      <div class="container">
        <p>Your Campus-Your Marketplace. &copy; 2026 CampusSwap</p>
      </div>
    `;
  }
}

// Filter and display listings
function renderListings() {
  const grid = document.getElementById("listings-grid");
  const emptyMsg = document.getElementById("empty-msg");
  if (!grid) {
    return;
  }

  const query = document.getElementById("search-input").value.trim().toLowerCase();
  const faculty = document.getElementById("filter-faculty").value;
  const condition = document.getElementById("filter-condition").value;
  const minPrice = document.getElementById("filter-min").value;
  const maxPrice = document.getElementById("filter-max").value;
  const sortBy = document.getElementById("filter-sort").value;

  const matches = [];
  for (let i = 0; i < allListings.length; i++) {
    const item = allListings[i];
    if (selectedCategory !== "All" && item.category !== selectedCategory) {
      continue;
    }
    if (faculty && item.faculty !== faculty) {
      continue;
    }
    if (condition && item.condition !== condition) {
      continue;
    }
    if (minPrice !== "" && Number(item.price) < Number(minPrice)) {
      continue;
    }
    if (maxPrice !== "" && Number(item.price) > Number(maxPrice)) {
      continue;
    }

    if (query) {
      const text = (
        item.title + " " +
        item.courseCode + " " +
        item.description + " " +
        item.category + " " +
        item.faculty
      ).toLowerCase();
      if (!text.includes(query)) {
        continue;
      }
    }

    matches.push(item);
  }

  matches.sort(function (a, b) {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    if (sortBy === "low") return Number(a.price) - Number(b.price);
    if (sortBy === "high") return Number(b.price) - Number(a.price);
    return Number(b.createdAt || 0) - Number(a.createdAt || 0);
  });

  if (matches.length === 0) {
    grid.innerHTML = "";
    emptyMsg.classList.remove("hidden");
    return;
  }

  emptyMsg.classList.add("hidden");
  let html = "";

  for (let i = 0; i < matches.length; i++) {
    const item = matches[i];
    let thumbHtml = getCategoryIcon(item.category);
    if (item.photoBase64) {
      thumbHtml = `<img src="${item.photoBase64}" alt="${safeText(item.title)}">`;
    }

    let tagsHtml = "";
    if (item.featured) {
      tagsHtml += `<span class="tag-featured">Featured</span>`;
    }
    if (item.status === "sold") {
      tagsHtml += `<span class="tag-sold">Sold</span>`;
    }

    const metaParts = [];
    if (item.courseCode) metaParts.push(item.courseCode);
    if (item.faculty) metaParts.push(item.faculty);
    if (item.condition) metaParts.push(item.condition);

    html += `
      <a href="item.html?id=${encodeURIComponent(item.id)}" class="card ad-card">
        <div class="ad-thumb ${getTint(item.category)}">
          ${thumbHtml}
          ${tagsHtml}
        </div>
        <div class="ad-body">
          <div class="ad-price">${formatPrice(item.price)}</div>
          <div class="ad-title">${safeText(item.title)}</div>
          <div class="ad-meta">${safeText(metaParts.join(" · "))}</div>
        </div>
      </a>
    `;
  }

  grid.innerHTML = html;
}

// Load listings from localStorage
function loadListings() {
  const grid = document.getElementById("listings-grid");
  if (!grid) {
    return;
  }

  allListings = getStoredListings();
  renderListings();
}

// Setup search and filter events on home page
function initBrowse() {
  if (!document.getElementById("listings-grid")) {
    return;
  }

  document.getElementById("search-input").addEventListener("input", renderListings);
  document.getElementById("filter-min").addEventListener("input", renderListings);
  document.getElementById("filter-max").addEventListener("input", renderListings);
  document.getElementById("filter-faculty").addEventListener("change", renderListings);
  document.getElementById("filter-condition").addEventListener("change", renderListings);
  document.getElementById("filter-sort").addEventListener("change", renderListings);
  document.getElementById("search-btn").onclick = renderListings;

  const chips = document.querySelectorAll("#category-chips .chip");
  for (let i = 0; i < chips.length; i++) {
    chips[i].onclick = function () {
      for (let j = 0; j < chips.length; j++) {
        chips[j].classList.remove("active");
      }
      this.classList.add("active");
      selectedCategory = this.dataset.cat;
      renderListings();
    };
  }

  loadListings();
}

// Load single item page
function loadItemPage() {
  const box = document.getElementById("item-box");
  const msgEl = document.getElementById("item-msg");
  if (!box) {
    return;
  }

  const id = new URLSearchParams(location.search).get("id");
  if (!id) {
    box.innerHTML = `<div class="card empty-state">Item not found.</div>`;
    return;
  }

  const listings = getStoredListings();
  let item = null;
  for (let i = 0; i < listings.length; i++) {
    if (listings[i].id === id) {
      item = listings[i];
      break;
    }
  }

  if (!item) {
    box.innerHTML = `<div class="card empty-state">This item is no longer available.</div>`;
    return;
  }

  const isOwner = currentUser && currentUser.uid === item.sellerId;

  let photoHtml = getCategoryIcon(item.category);
  if (item.photoBase64) {
    photoHtml = `<img src="${item.photoBase64}" alt="${safeText(item.title)}">`;
  }

  let badgesHtml = "";
  if (item.featured) {
    badgesHtml += `<span class="badge badge-featured">Featured</span>`;
  }
  if (item.status === "sold") {
    badgesHtml += `<span class="badge badge-sold">Sold</span>`;
  }
  badgesHtml += `<span class="badge">${safeText(item.category)}</span>`;
  if (item.courseCode) {
    badgesHtml += `<span class="badge">${safeText(item.courseCode)}</span>`;
  }

  let ownerHtml = "";
  if (isOwner) {
    let soldBtnHtml = "";
    if (item.status !== "sold") {
      soldBtnHtml = `<button type="button" id="sold-btn" class="btn btn-secondary">Mark as sold</button>`;
    }
    ownerHtml = `
      <div class="card owner-box">
        <strong>Manage your ad</strong>
        ${soldBtnHtml}
        <button type="button" id="delete-btn" class="btn btn-danger">Delete</button>
      </div>
    `;
  }

  box.innerHTML = `
    <div class="item-layout">
      <div class="card item-main">
        <div class="item-photo ${getTint(item.category)}">
          ${photoHtml}
        </div>
        <div class="item-content">
          <div class="item-badges">${badgesHtml}</div>
          <h1>${safeText(item.title)}</h1>
          <div class="item-price">${formatPrice(item.price)}</div>
          <div class="detail-list">
            <div><span>Condition</span>${safeText(item.condition)}</div>
            <div><span>Faculty</span>${safeText(item.faculty)}</div>
            <div><span>Course code</span>${safeText(item.courseCode || "Not specified")}</div>
            <div><span>Posted</span>${formatDate(item.createdAt)}</div>
          </div>
          <p class="item-desc">${safeText(item.description)}</p>
        </div>
      </div>

      <div class="item-side">
        <div class="card seller-card">
          <div>
            <div class="seller-name">${safeText(item.sellerName || "Campus student")}</div>
            <span class="badge badge-verified">Verified student</span>
          </div>
          <div class="action-stack">
            <a href="${waLink(item.phone, item.title)}" target="_blank" rel="noopener" class="btn btn-primary">Contact seller</a>
            <button type="button" id="report-btn" class="btn btn-secondary">Report listing</button>
          </div>
        </div>
        ${ownerHtml}
      </div>
    </div>
  `;

  const reportBtn = document.getElementById("report-btn");
  reportBtn.onclick = function () {
    if (!currentUser) {
      showMsg(msgEl, "Please login to report a listing.", true);
      return;
    }
    reportBtn.disabled = true;
    try {
      const saved = localStorage.getItem(REPORTS_KEY);
      const reports = saved ? JSON.parse(saved) : [];
      reports.push({
        listingId: id,
        listingTitle: item.title,
        reportedBy: currentUser.uid,
        createdAt: Date.now()
      });
      localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
      showMsg(msgEl, "Listing reported. Thank you.", false);
    } catch (err) {
      showMsg(msgEl, "Could not send report.", true);
      reportBtn.disabled = false;
    }
  };

  const soldBtn = document.getElementById("sold-btn");
  if (soldBtn) {
    soldBtn.onclick = function () {
      const list = getStoredListings();
      for (let i = 0; i < list.length; i++) {
        if (list[i].id === id) {
          list[i].status = "sold";
          break;
        }
      }
      saveListings(list);
      showMsg(msgEl, "Marked as sold.", false);
      loadItemPage();
    };
  }

  const deleteBtn = document.getElementById("delete-btn");
  if (deleteBtn) {
    deleteBtn.onclick = function () {
      if (!confirm("Delete this ad?")) {
        return;
      }
      const list = getStoredListings();
      const updated = [];
      for (let i = 0; i < list.length; i++) {
        if (list[i].id !== id) {
          updated.push(list[i]);
        }
      }
      saveListings(updated);
      location.href = "index.html";
    };
  }
}

// Resize and compress uploaded photo
function compressImage(file) {
  return new Promise(function (resolve, reject) {
    const reader = new FileReader();
    reader.onload = function () {
      const img = new Image();
      img.onload = function () {
        let width = img.width;
        let height = img.height;

        if (width > 800 || height > 800) {
          if (width > height) {
            height = Math.round((height * 800) / width);
            width = 800;
          } else {
            width = Math.round((width * 800) / height);
            height = 800;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        resolve(canvas.toDataURL("image/jpeg", 0.6));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Handle post ad form
function initPost() {
  const form = document.getElementById("post-form");
  if (!form) {
    return;
  }

  if (!currentUser) {
    location.href = "login.html";
    return;
  }

  const photoInput = document.getElementById("p-photo");
  const preview = document.getElementById("photo-preview");
  const msgEl = document.getElementById("post-msg");
  const submitBtn = document.getElementById("post-submit");

  photoInput.onchange = async function () {
    const file = photoInput.files[0];
    if (!file) {
      uploadedPhoto = "";
      preview.classList.add("hidden");
      return;
    }
    try {
      uploadedPhoto = await compressImage(file);
      preview.src = uploadedPhoto;
      preview.classList.remove("hidden");
    } catch (err) {
      showMsg(msgEl, "Could not read that photo.", true);
    }
  };

  form.onsubmit = function (e) {
    e.preventDefault();
    if (!currentUser) {
      location.href = "login.html";
      return;
    }

    const title = document.getElementById("p-title").value.trim();
    const price = Number(document.getElementById("p-price").value);
    const phone = document.getElementById("p-phone").value.trim();
    const description = document.getElementById("p-desc").value.trim();

    if (!title || isNaN(price) || price < 0 || !description) {
      showMsg(msgEl, "Please fill in all required fields.", true);
      return;
    }
    if (phone.length < 9) {
      showMsg(msgEl, "Please enter a valid WhatsApp number.", true);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Publishing...";

    try {
      const sellerName = currentUser.displayName || currentUser.email.split("@")[0];
      const newId = "ad-" + Date.now();
      const newAd = {
        id: newId,
        title: title,
        price: price,
        category: document.getElementById("p-category").value,
        courseCode: document.getElementById("p-course").value.trim().toUpperCase(),
        faculty: document.getElementById("p-faculty").value,
        condition: document.getElementById("p-condition").value,
        phone: phone,
        description: description,
        photoBase64: uploadedPhoto,
        featured: document.getElementById("p-featured").checked,
        status: "available",
        sellerId: currentUser.uid,
        sellerName: sellerName,
        sellerEmail: currentUser.email,
        createdAt: Date.now()
      };

      const list = getStoredListings();
      list.unshift(newAd);
      saveListings(list);

      showMsg(msgEl, "Ad published! Opening your listing...", false);
      setTimeout(function () {
        location.href = "item.html?id=" + encodeURIComponent(newId);
      }, 600);
    } catch (err) {
      showMsg(msgEl, "Could not save ad. Try using a smaller photo.", true);
      submitBtn.disabled = false;
      submitBtn.textContent = "Publish ad";
    }
  };
}

// Handle login and register
function initAuth() {
  const loginForm = document.getElementById("login-form");
  const regForm = document.getElementById("register-form");
  if (!loginForm || !regForm) {
    return;
  }

  const tabLogin = document.getElementById("tab-login");
  const tabReg = document.getElementById("tab-register");
  const msgEl = document.getElementById("auth-msg");

  tabLogin.onclick = function () {
    tabLogin.classList.add("active");
    tabReg.classList.remove("active");
    loginForm.classList.remove("hidden");
    regForm.classList.add("hidden");
    msgEl.classList.add("hidden");
  };

  tabReg.onclick = function () {
    tabReg.classList.add("active");
    tabLogin.classList.remove("active");
    regForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    msgEl.classList.add("hidden");
  };

  loginForm.onsubmit = function (e) {
    e.preventDefault();
    const email = document.getElementById("l-email").value.trim().toLowerCase();
    const pass = document.getElementById("l-pass").value;

    const users = getStoredUsers();
    let found = null;
    for (let i = 0; i < users.length; i++) {
      if (users[i].email === email && users[i].password === pass) {
        found = users[i];
        break;
      }
    }

    if (!found) {
      showMsg(msgEl, "Wrong email or password.", true);
      return;
    }

    setCurrentUser({
      uid: found.uid,
      displayName: found.name,
      email: found.email
    });
    location.href = "index.html";
  };

  regForm.onsubmit = function (e) {
    e.preventDefault();
    const name = document.getElementById("r-name").value.trim();
    const email = document.getElementById("r-email").value.trim().toLowerCase();
    const pass = document.getElementById("r-pass").value;

    if (!name) {
      showMsg(msgEl, "Please enter your name.", true);
      return;
    }
    if (!email.endsWith("@std.sab.ac.lk")) {
      showMsg(msgEl, "Only @std.sab.ac.lk university emails are allowed.", true);
      return;
    }
    if (pass.length < 6) {
      showMsg(msgEl, "Password must be at least 6 characters.", true);
      return;
    }

    const users = getStoredUsers();
    for (let i = 0; i < users.length; i++) {
      if (users[i].email === email) {
        showMsg(msgEl, "This university email is already registered.", true);
        return;
      }
    }

    const newUser = {
      uid: "user-" + Date.now(),
      name: name,
      email: email,
      password: pass
    };
    users.push(newUser);
    saveUsers(users);

    setCurrentUser({
      uid: newUser.uid,
      displayName: newUser.name,
      email: newUser.email
    });
    location.href = "index.html";
  };
}

// Start app
currentUser = getCurrentUser();
renderLayout(currentUser);
initBrowse();
initPost();
initAuth();
if (document.getElementById("item-box")) {
  loadItemPage();
}
