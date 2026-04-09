const body = document.body;
const topbar = document.querySelector(".topbar");
const navToggle = document.getElementById("nav-toggle");
const themeToggle = document.getElementById("theme-toggle");
const loginLink = document.querySelector(".login-link");
const adminLink = document.getElementById("admin-link");
const userPill = document.getElementById("user-pill");
const authStatus = document.getElementById("auth-status");
const logoutBtn = document.getElementById("logout-btn");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const authTabs = document.querySelectorAll(".auth-tab");
const authForms = document.querySelectorAll(".auth-form");
const typeTabs = document.querySelectorAll(".type-tab");
const regionChips = document.querySelectorAll(".region-chip");
const uniCards = document.querySelectorAll(".uni-card");
const detailsButtons = document.querySelectorAll(".details-btn");
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-btn");
const detailsModal = document.getElementById("details-modal");
const modalClose = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalType = document.getElementById("modal-type");
const modalRegion = document.getElementById("modal-region");
const modalDirections = document.getElementById("modal-directions");
const modalContract = document.getElementById("modal-contract");
const modalAcceptance = document.getElementById("modal-acceptance");
const modalDescription = document.getElementById("modal-description");
const modalExtra = document.getElementById("modal-extra");
const modalWebsite = document.getElementById("modal-website");
const modalPhone = document.getElementById("modal-phone");
const modalEmail = document.getElementById("modal-email");
const modalAddress = document.getElementById("modal-address");
const modalFactsList = document.getElementById("modal-facts-list");
const modalScoresBody = document.getElementById("modal-scores-body");
const newsFeed = document.getElementById("news-feed");
const newsStatusLabel = document.getElementById("news-status-label");
const newsUpdatedAt = document.getElementById("news-updated-at");
const refreshNewsButton = document.getElementById("refresh-news-btn");
const registryGrid = document.getElementById("universities-grid");
const registrySearchInput = document.getElementById("registry-search");
const registrySearchButton = document.getElementById("registry-search-btn");
const registryRegionFilters = document.getElementById("registry-region-filters");
const registryCount = document.getElementById("universities-count");
const registryEmptyState = document.getElementById("universities-empty");
const registrySuggestions = document.getElementById("registry-suggestions");
const heroQuickQueries = document.querySelectorAll("[data-home-query]");
const advisorForm = document.getElementById("advisor-form");
const advisorScore = document.getElementById("advisor-score");
const advisorRegion = document.getElementById("advisor-region");
const advisorOwnership = document.getElementById("advisor-ownership");
const advisorResults = document.getElementById("advisor-results");
const manualNewsFeed = document.getElementById("manual-news-feed");
const manualContestsFeed = document.getElementById("manual-contests-feed");
const manualContestsHead = document.getElementById("manual-contests-head");
const manualScoresFeed = document.getElementById("manual-scores-feed");
const manualScoresHead = document.getElementById("manual-scores-head");
const adminNewsForm = document.getElementById("admin-news-form");
const adminContestForm = document.getElementById("admin-contest-form");
const adminScoreForm = document.getElementById("admin-score-form");
const adminNewsList = document.getElementById("admin-news-list");
const adminContestsList = document.getElementById("admin-contests-list");
const adminScoresList = document.getElementById("admin-scores-list");
const adminUsersList = document.getElementById("admin-users-list");
const adminUsersCount = document.getElementById("admin-users-count");
const adminPaymentForm = document.getElementById("admin-payment-form");
const paymentLinksStatus = document.getElementById("payment-links-status");
const adminTop100Form = document.getElementById("admin-top100-form");
const adminTop100Name = document.getElementById("admin-top100-name");
const adminTop100List = document.getElementById("admin-top100-list");
const favoritesGrid = document.getElementById("favorites-grid");
const favoritesEmpty = document.getElementById("favorites-empty");
const compareTable = document.getElementById("compare-table");
const compareEmpty = document.getElementById("compare-empty");
const detailPage = document.getElementById("detail-page");
const premiumStatusText = document.getElementById("premium-status-text");
const premiumCards = document.querySelectorAll("[data-premium-card]");
const paymentButtons = document.querySelectorAll("[data-payment-provider]");
const premiumPaymentSection = document.getElementById("premium-payment-section");
const premiumActiveNote = document.getElementById("premium-active-note");
const top100Grid = document.getElementById("top100-grid");
const top100Empty = document.getElementById("top100-empty");
const top100Search = document.getElementById("top100-search");
const top100RegionFilter = document.getElementById("top100-region-filter");
const top100DirectionFilter = document.getElementById("top100-direction-filter");
const top100RankFilter = document.getElementById("top100-rank-filter");
const top100FilterForm = document.getElementById("top100-filter-form");
const top100Reset = document.getElementById("top100-reset");
const applyUniversityInput = document.getElementById("apply-university");

const USERS_KEY = "admithub-users";
const SESSION_KEY = "admithub-session";
const THEME_KEY = "admithub-theme";
const NEWS_REFRESH_MS = 15 * 60 * 1000;
const MANUAL_NEWS_KEY = "university-manual-news";
const MANUAL_CONTESTS_KEY = "university-manual-contests";
const MANUAL_SCORES_KEY = "university-manual-scores";
const ADMIN_EMAIL = "asadbekbahriddinov77777@gmail.com";
const FAVORITES_KEY = "university-favorites";
const COMPARE_KEY = "university-compare";
const PAYMENT_LINKS_KEY = "university-payment-links";
const TOP100_LINKS_KEY = "university-top100-links";

const UNIVERSITY_NEWS_FEEDS = [
  {
    label: "Oliy ta'lim",
    source: "https://news.google.com/rss/search?q=site%3Agov.uz%2Foz%2Fedu%20OR%20site%3Aedu.uz%20universitet&hl=uz&gl=UZ&ceid=UZ%3Auz",
  },
  {
    label: "Qabul",
    source: "https://news.google.com/rss/search?q=site%3Agov.uz%2Foz%2Fedu%20qabul%20OR%20site%3Aedu.uz%20qabul%20OR%20site%3Aabt.uz%20qabul&hl=uz&gl=UZ&ceid=UZ%3Auz",
  },
  {
    label: "Abituriyent",
    source: "https://news.google.com/rss/search?q=site%3Agov.uz%2Foz%2Fedu%20abituriyent%20OR%20site%3Aedu.uz%20abituriyent%20OR%20site%3Akun.uz%20abituriyent%20universitet&hl=uz&gl=UZ&ceid=UZ%3Auz",
  },
];

const REGION_LABELS = {
  1: "Andijon",
  2: "Buxoro",
  3: "Jizzax",
  4: "Qashqadaryo",
  5: "Navoiy",
  6: "Namangan",
  7: "Samarqand",
  8: "Surxondaryo",
  9: "Sirdaryo",
  10: "Toshkent shahri",
  11: "Toshkent viloyati",
  12: "Farg'ona",
  13: "Xorazm",
  14: "Qoraqalpog'iston",
};

const OWNERSHIP_LABELS = {
  11: "Davlat",
  12: "Xususiy",
  13: "Xalqaro",
};

const ORG_TYPE_LABELS = {
  2: "Filial",
  3: "Institut",
  4: "Universitet",
};

let registryUniversities = [];
let activeRegistryRegion = "all";

const PUBLIC_UNIVERSITY_DATA = {
  "Nordic University": {
    website: "https://nordicuniversity.org/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Toshkent, Uzbekistan",
    facts: [
      "Rasmiy materiallarda universitet Nordic mamlakatlari, ayniqsa Finlandiya modeli asosida tashkil etilgani aytiladi.",
      "Public manbalarda Karelia UAS va Finlandiya ta'lim hamkorlari bilan ishlash yo'nalishi tilga olinadi.",
      "Universitet o'zini xususiy oliy ta'lim muassasasi sifatida taqdim etadi."
    ]
  },
  "Central Asian University": {
    website: "https://camu.uz/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Toshkent, Uzbekistan",
    facts: [
      "Public sahifalarda universitet tibbiyot, biznes va zamonaviy kasb yo'nalishlariga urg'u berishi ko'rinadi.",
      "Ingliz tilidagi va xalqaro formatga yaqin dasturlar marketingida faol ko'rinadi.",
      "Toshkentdagi xususiy oliygohlar orasida premium segmentda pozitsiyalanadi."
    ]
  },
  "PDP University": {
    website: "https://pdp.uz/",
    phone: "PDP ekotizimi orqali bog'laniladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Toshkent, Uzbekistan",
    facts: [
      "Public sahifalarda PDP brendi dasturlash va IT ta'limi bilan kuchli bog'langan.",
      "Software engineering va amaliy ko'nikmaga yo'naltirilgan o'qitish uslubi bilan tanilgan.",
      "IT sohasi uchun skill-based yondashuv asosiy afzallik sifatida ko'rsatiladi."
    ]
  },
  "Samarqand davlat universiteti": {
    website: "https://samdu.uz/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Samarqand, Uzbekistan",
    facts: [
      "O'zbekistondagi tarixiy va yirik klassik universitetlardan biri sifatida tanilgan.",
      "Ko'plab bakalavr va magistratura yo'nalishlarini qamrab oladi.",
      "Hududiy va respublika miqyosida akademik nufuzi yuqori."
    ]
  },
  TATU: {
    website: "https://tuit.uz/",
    phone: "+998 71 238 64 89",
    email: "info@tuit.uz",
    address: "Toshkent 100084, Amir Temur Avenue 108",
    facts: [
      "Rasmiy saytda universitetda 34 000 dan ortiq talabalar borligi ko'rsatilgan.",
      "Muhammad al-Xorazmiy nomidagi TUIT axborot texnologiyalari va telekommunikatsiya bo'yicha yetakchi oliygoh sifatida ko'rsatiladi.",
      "Rasmiy sahifada stipendiyalar, scholarship va onlayn resurslar bo'limlari mavjud."
    ]
  },
  "Farg'ona davlat universiteti": {
    website: "https://fdu.uz/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Farg'ona viloyati, Uzbekistan",
    facts: [
      "Farg'ona vodiysidagi yirik davlat universitetlaridan biri sifatida taniladi.",
      "Klassik fanlar, pedagogika va ijtimoiy yo'nalishlarni qamrab oladi.",
      "Hududdagi keng talabalar oqimiga ega davlat oliygohlaridan biri."
    ]
  },
  "IT Park University": {
    website: "https://itpu.uz/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Toshkent, Uzbekistan",
    facts: [
      "University public sahifalarda IT va digital sohalarga fokus qilingan yangi avlod universiteti sifatida ko'rsatiladi.",
      "Industry-aligned va amaliy yondashuv asosiy afzallik sifatida beriladi.",
      "Texnologik ekotizim bilan yaqin aloqador formatda pozitsiyalanadi."
    ]
  },
  "Namangan davlat universiteti": {
    website: "https://namdu.uz/",
    phone: "+998692288502",
    email: "Rasmiy saytda bo'limlar kesimida beriladi",
    address: "Namangan viloyati, Uzbekistan",
    facts: [
      "Rasmiy saytda fakultetlar, kafedralar, bakalavriat, magistratura va sirtqi ta'lim bo'limlari mavjud.",
      "Qabul, doktorantura va xorijiy abituriyentlar uchun alohida sahifalar bor.",
      "NamDU rasmiy sahifasida 'Green University' va kengash bo'limlari ham ko'rsatilgan."
    ]
  },
  "Andijon davlat universiteti": {
    website: "https://adu.uz/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Andijon viloyati, Uzbekistan",
    facts: [
      "Andijon viloyatidagi asosiy davlat universitetlaridan biri.",
      "Klassik ta'lim yo'nalishlari va hududiy talabalar oqimi bilan tanilgan.",
      "Public sahifalarda fakultetlar va qabul ma'lumotlari keng yoritiladi."
    ]
  },
  "Buxoro davlat universiteti": {
    website: "https://buxdu.uz/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Buxoro viloyati, Uzbekistan",
    facts: [
      "Buxoro hududidagi eng muhim davlat oliygohlaridan biri hisoblanadi.",
      "Gumanitar, tabiiy va ijtimoiy fanlar yo'nalishlari bo'yicha keng qamrovga ega.",
      "Hududiy abituriyentlar orasida eng ko'p tanlanadigan universitetlardan biri."
    ]
  },
  "O'zMU": {
    website: "https://nuu.uz/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Toshkent shahri, Uzbekistan",
    facts: [
      "O'zbekiston Milliy universiteti mamlakatdagi eng yirik va nufuzli klassik universitetlardan biri.",
      "Fundamental fanlar va ko'plab bakalavr-magistratura yo'nalishlarini qamrab oladi.",
      "Toshkentdagi markaziy davlat universitetlaridan biri sifatida tanilgan."
    ]
  }
};

function readUsers() {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  let changed = false;

  const normalized = users.map((user) => {
    const isAdmin = user.email === ADMIN_EMAIL;
    const premium = isAdmin ? true : Boolean(user.premium);
    const plan = user.plan || (premium ? "premium" : "free");
    const nextUser = { ...user, premium, plan };

    if (user.premium !== premium || user.plan !== plan) {
      changed = true;
    }

    return nextUser;
  });

  if (changed) {
    saveUsers(normalized);
  }

  return normalized;
}

function readCollection(key) {
  return JSON.parse(localStorage.getItem(key) || "[]");
}

function saveCollection(key, items) {
  localStorage.setItem(key, JSON.stringify(items));
}

function getAllUniversityData() {
  if (Array.isArray(window.ABT_UNIVERSITIES) && window.ABT_UNIVERSITIES.length) {
    return window.ABT_UNIVERSITIES;
  }
  if (Array.isArray(window.UNIVERSITIES_DATA) && window.UNIVERSITIES_DATA.length) {
    return window.UNIVERSITIES_DATA;
  }
  return [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function readPaymentLinks() {
  return {
    click: "",
    payme: "",
    ...JSON.parse(localStorage.getItem(PAYMENT_LINKS_KEY) || "{}"),
  };
}

function savePaymentLinks(links) {
  localStorage.setItem(PAYMENT_LINKS_KEY, JSON.stringify(links));
}

function readTop100Links() {
  return {
    ...JSON.parse(localStorage.getItem(TOP100_LINKS_KEY) || "{}"),
  };
}

function saveTop100Links(links) {
  localStorage.setItem(TOP100_LINKS_KEY, JSON.stringify(links));
}

async function getFirebaseService() {
  if (window.supabaseReady) {
    try {
      const supabaseService = await window.supabaseReady;
      if (supabaseService?.available) {
        return supabaseService;
      }
    } catch (error) {
      console.error("Supabase service error:", error);
    }
  }

  if (!window.firebaseReady) {
    return null;
  }

  try {
    return await window.firebaseReady;
  } catch (error) {
    console.error("Firebase service error:", error);
    return null;
  }
}

function readSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
}

function saveSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function getCurrentUserRecord() {
  const session = readSession();

  if (!session?.email) {
    return null;
  }

  return readUsers().find((user) => user.email === session.email) || null;
}

function syncSessionFromUsers() {
  const session = readSession();

  if (!session?.email) {
    return null;
  }

  const user = getCurrentUserRecord();

  if (!user) {
    return session;
  }

  const nextSession = {
    name: user.name,
    email: user.email,
    premium: Boolean(user.premium),
    plan: user.plan || (user.premium ? "premium" : "free"),
  };

  saveSession(nextSession);
  return nextSession;
}

async function refreshSessionFromService() {
  const session = readSession();

  if (!session?.email) {
    return null;
  }

  const service = await getFirebaseService();
  if (!service?.available || typeof service.getCurrentSessionProfile !== "function") {
    return syncSessionFromUsers();
  }

  try {
    const remoteProfile = await service.getCurrentSessionProfile();
    if (!remoteProfile?.email) {
      return syncSessionFromUsers();
    }

    const nextSession = {
      name: remoteProfile.name,
      email: remoteProfile.email,
      premium: Boolean(remoteProfile.premium),
      plan: remoteProfile.plan || (remoteProfile.premium ? "premium" : "free"),
    };

    saveSession(nextSession);
    return nextSession;
  } catch (error) {
    console.error("Session refresh error:", error);
    return syncSessionFromUsers();
  }
}

function isPremiumUser() {
  return Boolean(syncSessionFromUsers()?.premium);
}

function isLoginPage() {
  const path = window.location.pathname.toLowerCase();
  return path.endsWith("/login.html") || path.endsWith("login.html");
}

function enforceAuthGate() {
  if (isLoginPage()) {
    return;
  }

  if (!readSession()) {
    window.location.href = "login.html";
  }
}

function setActiveTab(tabName) {
  authTabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.tab === tabName);
  });

  authForms.forEach((form) => {
    form.classList.toggle("is-active", form.dataset.form === tabName);
  });
}

function updateAuthUi() {
  const session = syncSessionFromUsers();

  if (session) {
    if (loginLink) {
      loginLink.style.display = "none";
    }
    if (adminLink) {
      adminLink.style.display = session.email === ADMIN_EMAIL ? "inline-flex" : "none";
    }
    if (userPill) {
      const initial = (session.name || "A").trim().charAt(0).toUpperCase() || "A";
      userPill.textContent = initial;
      userPill.setAttribute("title", session.premium ? `${session.name} Premium` : session.name);
      userPill.setAttribute("aria-label", session.premium ? `${session.name} Premium` : session.name);
      userPill.classList.add("avatar-pill");
      userPill.classList.toggle("is-premium", Boolean(session.premium));
    }
    if (authStatus) {
      authStatus.textContent = `${session.name} sifatida kirilgan. Email: ${session.email}. Tarif: ${session.premium ? "Premium" : "Free"}`;
    }
    if (logoutBtn) {
      logoutBtn.style.display = "inline-flex";
    }
    applyPremiumUi();
    return;
  }

  if (loginLink) {
    loginLink.style.display = "inline-flex";
  }
  if (adminLink) {
    adminLink.style.display = "none";
  }
  if (userPill) {
    userPill.textContent = "";
    userPill.removeAttribute("title");
    userPill.removeAttribute("aria-label");
    userPill.classList.remove("avatar-pill");
    userPill.classList.remove("is-premium");
  }
  if (authStatus) {
    authStatus.textContent = "Hozircha tizimga kirilmagan.";
  }
  if (logoutBtn) {
    logoutBtn.style.display = "none";
  }

  applyPremiumUi();
}

function applyTheme(theme) {
  body.classList.toggle("dark", theme === "dark");
  localStorage.setItem(THEME_KEY, theme);
}

function filterUniversities() {
  if (!searchInput || !uniCards.length) {
    return;
  }

  const activeType = document.querySelector(".type-tab.is-active")?.dataset.type || "all";
  const activeRegion = document.querySelector(".region-chip.is-active")?.dataset.region || "all";
  const query = searchInput.value.trim().toLowerCase();

  uniCards.forEach((card) => {
    const typeMatch = activeType === "all" || card.dataset.type === activeType;
    const regionMatch = activeRegion === "all" || card.dataset.region === activeRegion;
    const textMatch = !query || card.dataset.search.includes(query);

    card.classList.toggle("is-hidden", !(typeMatch && regionMatch && textMatch));
  });
}

function normalizeText(value = "") {
  const cyrillicMap = {
    а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z", и: "i", й: "y",
    к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f",
    х: "x", ц: "s", ч: "ch", ш: "sh", щ: "sh", ъ: "", ы: "i", ь: "", э: "e", ю: "yu", я: "ya",
    қ: "q", ғ: "g", ў: "o", ҳ: "h"
  };

  const transliterated = value
    .toString()
    .toLowerCase()
    .split("")
    .map((char) => cyrillicMap[char] ?? char)
    .join("");

  return transliterated
    .toString()
    .toLowerCase()
    .replace(/o['`‘’]?/g, "o")
    .replace(/g['`‘’]?/g, "g")
    .replace(/sh/g, "sh")
    .replace(/ch/g, "ch")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function levenshteinDistance(left, right) {
  const leftValue = normalizeText(left);
  const rightValue = normalizeText(right);

  if (leftValue === rightValue) {
    return 0;
  }

  if (!leftValue.length) {
    return rightValue.length;
  }

  if (!rightValue.length) {
    return leftValue.length;
  }

  const matrix = Array.from({ length: leftValue.length + 1 }, () => []);

  for (let row = 0; row <= leftValue.length; row += 1) {
    matrix[row][0] = row;
  }

  for (let column = 0; column <= rightValue.length; column += 1) {
    matrix[0][column] = column;
  }

  for (let row = 1; row <= leftValue.length; row += 1) {
    for (let column = 1; column <= rightValue.length; column += 1) {
      const substitutionCost = leftValue[row - 1] === rightValue[column - 1] ? 0 : 1;
      matrix[row][column] = Math.min(
        matrix[row - 1][column] + 1,
        matrix[row][column - 1] + 1,
        matrix[row - 1][column - 1] + substitutionCost
      );
    }
  }

  return matrix[leftValue.length][rightValue.length];
}

function getRegionLabel(regionId) {
  return REGION_LABELS[regionId] || "Hudud ko'rsatilmagan";
}

function getUniversityName(item) {
  return item.name_uz || item.name_en || "Noma'lum universitet";
}

function getUniversityRegion(item) {
  return item.region_name || getRegionLabel(item.region_id);
}

function getOwnershipLabel(ownershipId) {
  return OWNERSHIP_LABELS[ownershipId] || "Boshqa";
}

function getOrgTypeLabel(orgTypeId) {
  return ORG_TYPE_LABELS[orgTypeId] || "Oliy ta'lim muassasasi";
}

function buildAbtUniversityUrl(item) {
  if (item.abt_url) {
    return item.abt_url;
  }

  const slug = (item.name_uz || "")
    .toLowerCase()
    .replace(/["']/g, "")
    .replace(/oʻ|o‘|o'/g, "o")
    .replace(/gʻ|g‘|g'/g, "g")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `https://abt.uz/university/view?slug=${slug}&year=2024`;
}

function setupTopbarScrollBehavior() {
  if (!topbar) {
    return;
  }

  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY <= 24) {
      topbar.classList.remove("is-hidden");
      lastScrollY = currentScrollY;
      return;
    }

    if (currentScrollY > lastScrollY + 8) {
      topbar.classList.add("is-hidden");
    } else if (currentScrollY < lastScrollY - 8) {
      topbar.classList.remove("is-hidden");
    }

    lastScrollY = currentScrollY;
  }, { passive: true });
}

function setupNavMenu() {
  if (!topbar || !navToggle) {
    return;
  }

  const closeMenu = () => {
    topbar.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const nextState = !topbar.classList.contains("nav-open");
    topbar.classList.toggle("nav-open", nextState);
    navToggle.setAttribute("aria-expanded", String(nextState));
  });

  document.addEventListener("click", (event) => {
    if (!topbar.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

function buildExternalSearchUrl(query) {
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

function getNavIconSvg(key) {
  const icons = {
    home: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 5l8 6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 10.5V19h11v-8.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    universities: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9.5 12 5l9 4.5-9 4.5-9-4.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M7 12.5V16c0 1.7 2.2 3 5 3s5-1.3 5-3v-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    top100: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 14.6 9.2 20 10l-4 3.9.9 5.5L12 16.8 7.1 19.4 8 13.9 4 10l5.4-.8L12 4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    scholarship: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9.5 12 5l9 4.5-9 4.5-9-4.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 14v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M8 18.5h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    news: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6.5h11A2.5 2.5 0 0 1 18.5 9v8.5H7.5A2.5 2.5 0 0 1 5 15V6.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 10h7M8 13h7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M18.5 8.5h1v8a1 1 0 0 1-1 1h-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    scores: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18.5h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M8 18V10m4 8V6m4 12v-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    contests: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5h8v2a4 4 0 0 1-8 0v-2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 17.5h6M10 13.5h4M12 9.5v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M6 7.5H4a2 2 0 0 0 2 2M18 7.5h2a2 2 0 0 1-2 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    favorites: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5.5h10a1 1 0 0 1 1 1v12l-6-3-6 3v-12a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    compare: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6.5h4v11H7zM13 6.5h4v11h-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    apply: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="m11 7 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  };

  return icons[key] || icons.home;
}

function getNavIconKey(href) {
  const file = (href || "").split("/").pop().split("?")[0].toLowerCase();
  const map = {
    "index.html": "home",
    "universities.html": "universities",
    "top100.html": "top100",
    "scholarships.html": "scholarship",
    "news.html": "news",
    "scores.html": "scores",
    "contests.html": "contests",
    "favorites.html": "favorites",
    "compare.html": "compare",
    "apply.html": "apply",
  };

  return map[file] || "home";
}

function enhanceNavLinks() {
  document.querySelectorAll(".main-nav a, .nav-menu-panel a").forEach((link) => {
    if (link.querySelector(".nav-link-inner")) {
      return;
    }

    const label = link.textContent.trim();
    const iconKey = getNavIconKey(link.getAttribute("href"));
    link.innerHTML = `
      <span class="nav-link-inner">
        <span class="nav-link-icon" aria-hidden="true">${getNavIconSvg(iconKey)}</span>
        <span class="nav-link-text">${label}</span>
      </span>
    `;
  });
}

function getProfileMenu() {
  let menu = document.querySelector(".profile-menu");

  if (!menu && topbar) {
    menu = document.createElement("div");
    menu.className = "profile-menu";
    menu.innerHTML = `
      <a href="favorites.html" class="profile-menu-link">Kabinet</a>
      <button type="button" class="profile-menu-link profile-logout-btn">Chiqish</button>
    `;
    topbar.appendChild(menu);
  }

  return menu;
}

function setupProfileMenu() {
  if (!userPill || !topbar) {
    return;
  }

  const menu = getProfileMenu();
  if (!menu) {
    return;
  }

  userPill.addEventListener("click", (event) => {
    if (!readSession()) {
      return;
    }

    event.stopPropagation();
    menu.classList.toggle("is-open");
  });

  menu.addEventListener("click", async (event) => {
    const logoutTrigger = event.target.closest(".profile-logout-btn");
    if (!logoutTrigger) {
      return;
    }

    const firebaseService = await getFirebaseService();
    if (firebaseService?.available) {
      try {
        await firebaseService.logout();
      } catch (error) {
        console.error(error);
      }
    }

    localStorage.removeItem(SESSION_KEY);
    menu.classList.remove("is-open");
    updateAuthUi();
    window.location.href = "login.html";
  });

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) && event.target !== userPill) {
      menu.classList.remove("is-open");
    }
  });
}

function getClosestUniversityMatches(query, items) {
  const normalizedQuery = normalizeText(query);

  if (!normalizedQuery) {
    return [];
  }

  return items
    .map((item) => {
      const nameUz = item.name_uz || "";
      const nameEn = item.name_en || "";
      const normalizedUz = normalizeText(nameUz);
      const normalizedEn = normalizeText(nameEn);
      const startsBoost = normalizedUz.startsWith(normalizedQuery) || normalizedEn.startsWith(normalizedQuery) ? -3 : 0;
      const includesBoost = normalizedUz.includes(normalizedQuery) || normalizedEn.includes(normalizedQuery) ? -2 : 0;
      const distance = Math.min(
        levenshteinDistance(normalizedQuery, normalizedUz),
        nameEn && nameEn !== "-" ? levenshteinDistance(normalizedQuery, normalizedEn) : Number.MAX_SAFE_INTEGER
      );

      return {
        item,
        score: distance + startsBoost + includesBoost,
      };
    })
    .sort((left, right) => left.score - right.score || getUniversityName(left.item).localeCompare(getUniversityName(right.item), "uz"))
    .slice(0, 5)
    .map((entry) => entry.item);
}

function renderRegistrySuggestions(query, exactMatchFound, visibleItems) {
  if (!registrySuggestions) {
    return;
  }

  const normalizedQuery = normalizeText(query);

  if (!normalizedQuery || exactMatchFound || visibleItems.length) {
    registrySuggestions.hidden = true;
    registrySuggestions.innerHTML = "";
    return;
  }

  const suggestions = getClosestUniversityMatches(query, registryUniversities);

  if (!suggestions.length) {
    registrySuggestions.hidden = true;
    registrySuggestions.innerHTML = "";
    return;
  }

  registrySuggestions.innerHTML = `
    <span class="suggestion-label">Shunga yaqin nomlar:</span>
    ${suggestions
      .map(
        (item) => `
          <button type="button" class="suggestion-chip" data-suggestion="${getUniversityName(item)}">
            ${getUniversityName(item)}
          </button>
        `
      )
      .join("")}
  `;
  registrySuggestions.hidden = false;

  registrySuggestions.querySelectorAll(".suggestion-chip").forEach((button) => {
    button.addEventListener("click", () => {
      if (registrySearchInput) {
        registrySearchInput.value = button.dataset.suggestion || "";
      }
      renderRegistryUniversities();
    });
  });
}

function buildRegistryCard(item) {
  const ownership = getOwnershipLabel(item.ownership_form);
  const orgType = getOrgTypeLabel(item.org_type);
  const region = getUniversityRegion(item);
  const websiteText = item.website || "Ko'rsatilmagan";
  const scoreCount = item.score_count || 0;
  const grantMax = item.grant_max ? `${item.grant_max}` : "-";
  const contractMax = item.contract_max ? `${item.contract_max}` : "-";

  return `
    <article class="uni-card registry-card" data-university-id="${item.id}">
      <span class="badge">${ownership}</span>
      <h3>${getUniversityName(item)}</h3>
      <div class="meta-row">
        <span>Turi</span>
        <strong>${orgType}</strong>
      </div>
      <div class="meta-row">
        <span>Hudud</span>
        <strong>${region}</strong>
      </div>
      <div class="meta-row">
        <span>2024 yo'nalish</span>
        <strong>${scoreCount} ta</strong>
      </div>
      <div class="meta-row">
        <span>Eng yuqori grant</span>
        <strong>${grantMax}</strong>
      </div>
      <div class="meta-row">
        <span>Eng yuqori kontrakt</span>
        <strong>${contractMax}</strong>
      </div>
      <p>${item.address || websiteText || "Manzil ko'rsatilmagan."}</p>
      <div class="card-actions">
        <button class="details-btn registry-details-btn" type="button" data-university-id="${item.id}">Batafsil</button>
        <a class="soft-link" href="university-detail.html?id=${item.id}">Sahifa</a>
        <button class="secondary-btn registry-favorite-btn" type="button" data-university-id="${item.id}">Saqlash</button>
        <button class="secondary-btn registry-compare-btn" type="button" data-university-id="${item.id}">Taqqoslash</button>
      </div>
    </article>
  `;
}

function toggleFavorite(universityId) {
  const favorites = readCollection(FAVORITES_KEY);
  const exists = favorites.includes(universityId);

  if (!exists && !isPremiumUser() && favorites.length >= 3) {
    alert("Free tarifda 3 tagacha universitet saqlash mumkin. Premium bilan limit kengayadi.");
    return;
  }

  const next = exists ? favorites.filter((id) => id !== universityId) : [...favorites, universityId];
  saveCollection(FAVORITES_KEY, next);
  renderFavoritesPage();
}

function toggleCompare(universityId) {
  const compare = readCollection(COMPARE_KEY);
  const exists = compare.includes(universityId);
  const maxCompare = isPremiumUser() ? Number.POSITIVE_INFINITY : 2;

  if (!exists && compare.length >= maxCompare) {
    alert(`Sizning tarifingizda ${maxCompare} tagacha universitetni taqqoslash mumkin. Premium bilan taqqoslash cheksiz bo'ladi.`);
    return;
  }

  let next = exists ? compare.filter((id) => id !== universityId) : [...compare, universityId];
  if (Number.isFinite(maxCompare) && next.length > maxCompare) {
    next = next.slice(next.length - maxCompare);
  }
  saveCollection(COMPARE_KEY, next);
  renderComparePage();
}

function renderFavoritesPage() {
  if (!favoritesGrid) {
    return;
  }

  const favoriteIds = readCollection(FAVORITES_KEY);
  const items = getAllUniversityData().filter((item) => favoriteIds.includes(item.id));
  favoritesGrid.innerHTML = items.map(buildRegistryCard).join("");
  if (favoritesEmpty) {
    favoritesEmpty.hidden = items.length !== 0;
  }
}

function renderComparePage() {
  if (!compareTable) {
    return;
  }

  const compareIds = readCollection(COMPARE_KEY);
  const items = getAllUniversityData().filter((item) => compareIds.includes(item.id));
  if (compareEmpty) {
    compareEmpty.hidden = items.length !== 0;
  }
  if (!items.length) {
    compareTable.innerHTML = "";
    return;
  }

  const rows = [
    ["Universitet", ...items.map((item) => getUniversityName(item))],
    ["Turi", ...items.map((item) => `${getOrgTypeLabel(item.org_type)} / ${getOwnershipLabel(item.ownership_form)}`)],
    ["Hudud", ...items.map((item) => getUniversityRegion(item))],
    ["Yo'nalishlar soni", ...items.map((item) => item.score_count || "-")],
    ["Eng yuqori grant", ...items.map((item) => item.grant_max || "-")],
    ["Eng yuqori kontrakt", ...items.map((item) => item.contract_max || "-")],
    ["Telefon", ...items.map((item) => item.phone_number || "-")],
  ];

  compareTable.innerHTML = `
    <tbody>
      ${rows.map((row) => `
        <tr>
          ${row.map((cell, index) => index === 0 ? `<th>${cell}</th>` : `<td>${cell}</td>`).join("")}
        </tr>
      `).join("")}
    </tbody>
  `;
}

function renderUniversityDetailPage() {
  if (!detailPage) {
    return;
  }

  const id = Number(new URLSearchParams(window.location.search).get("id"));
  const item = getAllUniversityData().find((entry) => entry.id === id);

  if (!item) {
    detailPage.innerHTML = `<div class="empty-registry-state">Universitet topilmadi.</div>`;
    return;
  }

  detailPage.innerHTML = `
    <div class="section-head">
      <div>
        <span class="section-kicker">Universitet</span>
        <h2>${getUniversityName(item)}</h2>
      </div>
      <p>${getUniversityRegion(item)} hududidagi ${getOrgTypeLabel(item.org_type).toLowerCase()}.</p>
    </div>
    <div class="feature-grid">
      <article class="feature-card">
        <span class="badge">${getOwnershipLabel(item.ownership_form)}</span>
        <h3>Asosiy ma'lumotlar</h3>
        <div class="meta-row"><span>Turi</span><strong>${getOrgTypeLabel(item.org_type)}</strong></div>
        <div class="meta-row"><span>Hudud</span><strong>${getUniversityRegion(item)}</strong></div>
        <div class="meta-row"><span>Telefon</span><strong>${item.phone_number || "-"}</strong></div>
        <div class="meta-row"><span>Manzil</span><strong>${item.address || "-"}</strong></div>
      </article>
      <article class="feature-card">
        <span class="badge">2024</span>
        <h3>Kirish ballari</h3>
        <div class="meta-row"><span>Yo'nalishlar</span><strong>${item.score_count || "-"}</strong></div>
        <div class="meta-row"><span>Eng yuqori grant</span><strong>${item.grant_max || "-"}</strong></div>
        <div class="meta-row"><span>Eng yuqori kontrakt</span><strong>${item.contract_max || "-"}</strong></div>
        <a class="primary-link" href="universities.html">Katalogga qaytish</a>
      </article>
    </div>
    <div class="modal-facts detail-scores">
      <h4>Yo'nalishlar bo'yicha ballar</h4>
      <div class="scores-table-wrap">
        <table class="scores-table">
          <thead><tr><th>Yo'nalish</th><th>Shifr</th><th>Grant</th><th>Kontrakt</th></tr></thead>
          <tbody>
            ${(item.scores || []).map((score) => `
              <tr>
                <td><strong>${score.direction}</strong><div class="score-detail">${score.details || "-"}</div></td>
                <td>${score.code || "-"}</td>
                <td>${score.grant || "-"}</td>
                <td>${score.contract || "-"}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function getRecommendationScore(item, userScore, regionFilter, ownershipFilter) {
  let score = 0;
  const grant = Number(item.grant_max || 0);
  const contract = Number(item.contract_max || 0);
  const baseline = grant || contract || 120;

  if (regionFilter === "all" || String(item.region_id) === regionFilter) {
    score += 40;
  }

  if (ownershipFilter === "all" || String(item.ownership_form) === ownershipFilter) {
    score += 30;
  }

  const diffToGrant = grant ? Math.abs(userScore - grant) : 999;
  const diffToContract = contract ? Math.abs(userScore - contract) : 999;
  const closest = Math.min(diffToGrant, diffToContract, Math.abs(userScore - baseline));

  score += Math.max(0, 60 - closest);
  score += Math.min(20, item.score_count || 0);

  return score;
}

function renderAdvisorRecommendations(items) {
  if (!advisorResults) {
    return;
  }

  const premium = isPremiumUser();
  const visibleItems = premium ? items : items.slice(0, 1);

  if (!items.length) {
    advisorResults.innerHTML = `
      <article class="feature-card">
        <span class="badge">Natija yo'q</span>
        <h3>Mos universitet topilmadi</h3>
        <p>Ball yoki filterlarni biroz o'zgartirib qayta urinib ko'ring.</p>
      </article>
    `;
    return;
  }

  advisorResults.innerHTML = visibleItems
    .map((item) => `
      <article class="feature-card advisor-card">
        <span class="badge">${getOwnershipLabel(item.ownership_form)}</span>
        <h3>${getUniversityName(item)}</h3>
        <div class="meta-row"><span>Hudud</span><strong>${getUniversityRegion(item)}</strong></div>
        <div class="meta-row"><span>Eng yuqori grant</span><strong>${item.grant_max || "-"}</strong></div>
        <div class="meta-row"><span>Eng yuqori kontrakt</span><strong>${item.contract_max || "-"}</strong></div>
        <div class="meta-row"><span>Yo'nalishlar</span><strong>${item.score_count || "-"}</strong></div>
        <div class="card-actions">
          <a class="soft-link" href="university-detail.html?id=${item.id}">Batafsil sahifa</a>
          <button class="secondary-btn registry-favorite-btn" type="button" data-university-id="${item.id}">Saqlash</button>
        </div>
      </article>
    `)
    .join("") + (!premium && items.length > 1 ? `
      <article class="feature-card premium-upsell-card">
        <span class="badge">Premium</span>
        <h3>Yana ${items.length - 1} ta tavsiya yopiq</h3>
        <p>Premium bilan ko'proq AI tavsiya, kengaytirilgan shortlist va yopiq bo'limlar ochiladi.</p>
        <a class="primary-link" href="premium.html">Premium olish</a>
      </article>
    ` : "");
}

function getTop100Items() {
  return Array.isArray(window.TOP100_UNIVERSITIES) ? window.TOP100_UNIVERSITIES : [];
}

function getTop100OfficialUrl(item) {
  const manualLinks = readTop100Links();
  if (manualLinks[item.name]?.official) {
    return manualLinks[item.name].official;
  }

  const officialSiteMap = {
    "Massachusetts Institute of Technology (MIT)": "https://www.mit.edu/",
    "Imperial College London": "https://www.imperial.ac.uk/",
    "Stanford University": "https://www.stanford.edu/",
    "University of Oxford": "https://www.ox.ac.uk/",
    "Harvard University": "https://www.harvard.edu/",
    "University of Cambridge": "https://www.cam.ac.uk/",
    "ETH Zurich": "https://ethz.ch/en.html",
    "National University of Singapore (NUS)": "https://www.nus.edu.sg/",
    UCL: "https://www.ucl.ac.uk/",
    "California Institute of Technology (Caltech)": "https://www.caltech.edu/",
    "The University of Hong Kong": "https://www.hku.hk/",
    "Nanyang Technological University, Singapore (NTU Singapore)": "https://www.ntu.edu.sg/",
    "University of Chicago": "https://www.uchicago.edu/",
    "Peking University": "https://english.pku.edu.cn/",
    "University of Pennsylvania": "https://www.upenn.edu/",
    "Cornell University": "https://www.cornell.edu/",
    "Tsinghua University": "https://www.tsinghua.edu.cn/en/",
    "University of California, Berkeley (UCB)": "https://www.berkeley.edu/",
    "The University of Melbourne": "https://www.unimelb.edu.au/",
    "The University of New South Wales (UNSW Sydney)": "https://www.unsw.edu.au/",
  };

  if (officialSiteMap[item.name]) {
    return officialSiteMap[item.name];
  }

  return buildExternalSearchUrl(`${item.name} official website`);
}

function getTop100ApplyUrl(item) {
  const manualLinks = readTop100Links();
  if (manualLinks[item.name]?.apply) {
    return manualLinks[item.name].apply;
  }

  const officialApplyMap = {
    "Massachusetts Institute of Technology (MIT)": "https://mitadmissions.org/apply/",
    "Imperial College London": "https://www.imperial.ac.uk/study/apply/undergraduate/",
    "Stanford University": "https://admission.stanford.edu/apply/",
    "University of Oxford": "https://www.ox.ac.uk/admissions/undergraduate/applying-to-oxford",
    "Harvard University": "https://college.harvard.edu/admissions/apply",
    "University of Cambridge": "https://www.undergraduate.study.cam.ac.uk/apply",
    "ETH Zurich": "https://ethz.ch/en/studies/bachelor/application.html",
    "National University of Singapore (NUS)": "https://www.nus.edu.sg/oam/apply-to-nus/application",
    UCL: "https://www.ucl.ac.uk/study/prospective-students/undergraduate/how-apply",
    "California Institute of Technology (Caltech)": "https://www.admissions.caltech.edu/apply",
    "The University of Hong Kong": "https://admissions.hku.hk/apply",
    "Nanyang Technological University, Singapore (NTU Singapore)": "https://www.ntu.edu.sg/admissions/undergraduate",
    "University of Chicago": "https://collegeadmissions.uchicago.edu/apply",
    "Peking University": "https://english.pku.edu.cn/Admission.htm",
    "University of Pennsylvania": "https://admissions.upenn.edu/admissions-and-financial-aid/apply-admission",
    "Cornell University": "https://admissions.cornell.edu/apply",
    "Tsinghua University": "https://www.tsinghua.edu.cn/en/Admissions.htm",
    "University of California, Berkeley (UCB)": "https://admissions.berkeley.edu/apply-to-berkeley/",
    "The University of Melbourne": "https://study.unimelb.edu.au/how-to-apply/applications",
    "The University of New South Wales (UNSW Sydney)": "https://www.unsw.edu.au/study/how-to-apply",
    "Yale University": "https://admissions.yale.edu/applying-yale-college",
    "EPFL – École polytechnique fédérale de Lausanne": "https://www.epfl.ch/education/admission/admission-2/bachelor-admission-criteria-and-application/",
    "Technical University of Munich": "https://www.tum.de/en/studies/application",
    "Johns Hopkins University": "https://apply.jhu.edu/",
    "Princeton University": "https://admission.princeton.edu/how-apply",
    "The University of Sydney": "https://www.sydney.edu.au/study/how-to-apply.html",
    "McGill University": "https://www.mcgill.ca/undergraduate-admissions/apply",
    "University of Toronto": "https://future.utoronto.ca/apply/applying/",
  };

  if (officialApplyMap[item.name]) {
    return officialApplyMap[item.name];
  }

  return buildExternalSearchUrl(`${item.name} official undergraduate admissions apply`);
}

function getTop100TopicLabel(item) {
  if (item.country.includes("United States")) {
    return "Texnologiya / Muhandislik / Fan";
  }

  if (item.country.includes("United Kingdom")) {
    return "Research / Business / Humanities";
  }

  if (item.country.includes("China") || item.country.includes("Singapore") || item.country.includes("Hong Kong")) {
    return "Engineering / AI / Business";
  }

  return "Engineering / Science / Global Studies";
}

function matchesTop100RankRange(item, range) {
  if (!range || range === "all") {
    return true;
  }

  const [start, end] = range.split("-").map(Number);
  return item.rank >= start && item.rank <= end;
}

function buildTop100Card(item) {
  const description = `${item.name} ${item.country}dagi jahonning yetakchi universitetlaridan biri. QS World University Rankings 2026 ro'yxatida ${item.rankLabel} o'rinda qayd etilgan va ${item.score} overall score bilan top universitetlar qatoridan joy olgan.`;
  const topics = getTop100TopicLabel(item);

  return `
    <article class="top100-card feature-card">
      <div class="top100-body">
        <span class="badge">Universitet reytinglari</span>
        <button class="top100-save-btn" type="button" aria-label="${item.name} saqlash">☆</button>
        <h3>${item.name}</h3>
        <p>${description}</p>
        <div class="top100-meta"><span>Davlat</span><strong>${item.country}</strong></div>
        <div class="top100-meta"><span>Shahar</span><strong>${item.city}</strong></div>
        <div class="top100-meta"><span>Jahon reytingi</span><strong>${item.rankLabel}</strong></div>
        <div class="top100-meta"><span>Overall score</span><strong>${item.score}</strong></div>
        <div class="top100-meta"><span>Asosiy yo'nalishlar</span><strong>${topics}</strong></div>
        <div class="card-actions top100-actions">
          <a class="soft-link" href="https://www.topuniversities.com/qs-top-uni-wur" target="_blank" rel="noreferrer">Reytinglar</a>
          <a class="primary-link" href="${getTop100OfficialUrl(item)}" target="_blank" rel="noreferrer">Rasmiy sayt</a>
          <a class="secondary-btn" href="${getTop100ApplyUrl(item)}" target="_blank" rel="noreferrer">Ariza topshirish</a>
        </div>
      </div>
    </article>
  `;
}

function renderTop100Universities() {
  if (!top100Grid) {
    return;
  }

  const query = normalizeText(top100Search?.value || "");
  const countryFilter = top100RegionFilter?.value || "all";
  const directionFilter = top100DirectionFilter?.value || "all";
  const rankFilter = top100RankFilter?.value || "all";

  const items = getTop100Items().filter((item) => {
    const matchesCountry = countryFilter === "all" || item.country === countryFilter;
    const matchesDirection = directionFilter === "all" || getTop100TopicLabel(item) === directionFilter;
    const matchesRank = matchesTop100RankRange(item, rankFilter);
    const haystack = normalizeText(`${item.name} ${item.country} ${item.city}`);
    const matchesQuery = !query || haystack.includes(query);
    return matchesCountry && matchesDirection && matchesRank && matchesQuery;
  });

  top100Grid.innerHTML = items.map(buildTop100Card).join("");

  if (top100Empty) {
    top100Empty.hidden = items.length !== 0;
  }
}

function setupTop100Page() {
  if (!top100Grid) {
    return;
  }

  const countries = [...new Set(getTop100Items().map((item) => item.country))].sort((a, b) => a.localeCompare(b, "en"));
  const directions = [...new Set(getTop100Items().map((item) => getTop100TopicLabel(item)))];

  if (top100RegionFilter) {
    top100RegionFilter.innerHTML = `<option value="all">Barcha davlatlar</option>${countries.map((country) => `<option value="${country}">${country}</option>`).join("")}`;
  }

  if (top100DirectionFilter) {
    top100DirectionFilter.innerHTML = `<option value="all">Barchasi</option>${directions.map((direction) => `<option value="${direction}">${direction}</option>`).join("")}`;
  }

  if (top100FilterForm) {
    top100FilterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      renderTop100Universities();
    });
  }

  renderTop100Universities();
}

function setupApplyPage() {
  if (!applyUniversityInput) {
    return;
  }

  const university = new URLSearchParams(window.location.search).get("university");
  if (university) {
    applyUniversityInput.value = university;
  }
}

function applyPremiumUi() {
  const premium = Boolean(readSession()?.premium);

  body.classList.toggle("is-premium-user", premium);

  if (premiumStatusText) {
    premiumStatusText.textContent = premium
      ? "Sizda Premium faol. Barcha premium imkoniyatlar ochilgan."
      : "Hozir Free tarifdasiz. Premium olsangiz yopiq imkoniyatlar ochiladi.";
  }

  premiumCards.forEach((card) => {
    card.classList.toggle("is-locked", !premium);
  });

  document.querySelectorAll(".premium-lock-note").forEach((note) => {
    note.textContent = premium ? "Premium faol" : "Premium bilan ochiladi";
  });

  if (premiumPaymentSection) {
    premiumPaymentSection.hidden = premium;
  }

  if (premiumActiveNote) {
    premiumActiveNote.hidden = !premium;
  }

  paymentButtons.forEach((button) => {
    button.disabled = premium;
    if (premium) {
      button.textContent = "Premium faol";
    } else {
      button.textContent = button.dataset.paymentProvider === "click"
        ? "Click bilan to'lash"
        : "Payme bilan to'lash";
    }
  });
}

function setupAdvisor() {
  if (!advisorForm || !advisorResults) {
    return;
  }

  advisorForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const userScore = Number(advisorScore?.value || 0);
    const regionFilter = advisorRegion?.value || "all";
    const ownershipFilter = advisorOwnership?.value || "all";
    const source = getAllUniversityData();

    const recommendations = source
      .map((item) => ({
        ...item,
        _recommendation: getRecommendationScore(item, userScore, regionFilter, ownershipFilter),
      }))
      .sort((left, right) => right._recommendation - left._recommendation);

    renderAdvisorRecommendations(recommendations);
  });

  advisorResults.addEventListener("click", (event) => {
    const favoriteTrigger = event.target.closest(".registry-favorite-btn");
    if (!favoriteTrigger) {
      return;
    }

    toggleFavorite(Number(favoriteTrigger.dataset.universityId));
    favoriteTrigger.textContent = "Saqlandi";
  });
}

function renderModalScores(item) {
  if (!modalScoresBody) {
    return;
  }

  const scores = Array.isArray(item.scores) ? item.scores : [];

  if (!scores.length) {
    modalScoresBody.innerHTML = `
      <tr>
        <td colspan="4">Bu universitet uchun 2024 ballar topilmadi.</td>
      </tr>
    `;
    return;
  }

  modalScoresBody.innerHTML = scores
    .map((score) => `
      <tr>
        <td>
          <strong>${score.direction || "-"}</strong>
          <div class="score-detail">${score.details || "-"}</div>
        </td>
        <td>${score.code || "-"}</td>
        <td>${score.grant || "-"}</td>
        <td>${score.contract || "-"}</td>
      </tr>
    `)
    .join("");
}

function openRegistryUniversityModal(item) {
  if (!detailsModal || !item) {
    return;
  }

  const ownership = getOwnershipLabel(item.ownership_form);
  const orgType = getOrgTypeLabel(item.org_type);
  const region = getUniversityRegion(item);
  const publicData = PUBLIC_UNIVERSITY_DATA[item.name_uz] || PUBLIC_UNIVERSITY_DATA[item.name_en] || {};
  const facts = [
    `Tashkilot turi: ${orgType}`,
    `Mulkchilik shakli: ${ownership}`,
    item.score_count ? `2024 yo'nalishlar soni: ${item.score_count} ta` : "",
    item.grant_max ? `2024 eng yuqori grant: ${item.grant_max}` : "",
    item.contract_max ? `2024 eng yuqori kontrakt: ${item.contract_max}` : "",
    item.telegram ? `Telegram: ${item.telegram}` : "",
    item.instagram ? `Instagram: ${item.instagram}` : "",
    item.facebook ? `Facebook: ${item.facebook}` : "",
    item.youtube ? `YouTube: ${item.youtube}` : "",
    item.location ? `Xarita: ${item.location}` : "",
    item.stat_link ? `Statistika/kabinet: ${item.stat_link}` : "",
    item.licence_pdf_file ? `Litsenziya fayli mavjud` : "",
    ...(publicData.facts || []),
  ].filter(Boolean);

  modalTitle.textContent = getUniversityName(item);
  modalType.textContent = `${orgType} / ${ownership}`;
  modalRegion.textContent = region;
  modalDirections.textContent = item.score_count ? `${item.score_count} ta yo'nalish mavjud` : "Yo'nalishlar topilmadi";
  modalContract.textContent = item.grant_max && item.contract_max
    ? `Grant: ${item.grant_max} gacha, kontrakt: ${item.contract_max} gacha`
    : "2024 grant va kontraktlar jadvalda ko'rsatiladi";
  modalAcceptance.textContent = "Qabul muddati rasmiy e'lonlar asosida yangilanadi";
  modalDescription.textContent = `${getUniversityName(item)} bo'yicha asosiy ochiq ma'lumotlar va 2024 kirish ballari shu oynada jamlandi.`;
  modalExtra.textContent = `Rasmiy manzil: ${item.address || "Ko'rsatilmagan"}`;

  if (modalWebsite) {
    modalWebsite.textContent = item.website || publicData.website || "Ko'rsatilmagan";
    modalWebsite.href = item.website || publicData.website || "#";
  }

  if (modalPhone) {
    modalPhone.textContent = item.phone_number || publicData.phone || "-";
  }

  if (modalEmail) {
    modalEmail.textContent = publicData.email || "Rasmiy saytda ko'rsatiladi";
  }

  if (modalAddress) {
    modalAddress.textContent = item.address || publicData.address || "-";
  }

  if (modalFactsList) {
    modalFactsList.innerHTML = "";
    facts.forEach((fact) => {
      const listItem = document.createElement("li");
      listItem.textContent = fact;
      modalFactsList.appendChild(listItem);
    });
  }

  renderModalScores(item);

  detailsModal.classList.add("is-open");
  detailsModal.setAttribute("aria-hidden", "false");
  body.style.overflow = "hidden";
}

function renderRegistryRegionFilters(items) {
  if (!registryRegionFilters) {
    return;
  }

  const countsByRegion = items.reduce((accumulator, item) => {
    const regionKey = String(item.region_id || "other");
    accumulator[regionKey] = (accumulator[regionKey] || 0) + 1;
    return accumulator;
  }, {});

  const regionButtons = Object.keys(countsByRegion)
    .sort((left, right) => getRegionLabel(Number(left)).localeCompare(getRegionLabel(Number(right)), "uz"))
    .map((regionKey) => {
      const label = getRegionLabel(Number(regionKey));
      return `
        <button
          type="button"
          class="region-chip registry-region-chip${activeRegistryRegion === regionKey ? " is-active" : ""}"
          data-registry-region="${regionKey}">
          ${label} (${countsByRegion[regionKey]})
        </button>
      `;
    })
    .join("");

  registryRegionFilters.innerHTML = `
    <button
      type="button"
      class="region-chip registry-region-chip${activeRegistryRegion === "all" ? " is-active" : ""}"
      data-registry-region="all">
      Barchasi (${items.length})
    </button>
    ${regionButtons}
  `;

  registryRegionFilters.querySelectorAll(".registry-region-chip").forEach((button) => {
    button.addEventListener("click", () => {
      activeRegistryRegion = button.dataset.registryRegion || "all";
      renderRegistryUniversities();
      renderRegistryRegionFilters(registryUniversities);
    });
  });
}

function renderRegistryUniversities() {
  if (!registryGrid) {
    return;
  }

  const query = normalizeText(registrySearchInput?.value || "");
  const regionItems = registryUniversities.filter((item) => (
    activeRegistryRegion === "all" || String(item.region_id) === activeRegistryRegion
  ));

  const exactNameMatches = query
    ? regionItems.filter((item) => (
      normalizeText(item.name_uz) === query || normalizeText(item.name_en) === query
    ))
    : [];

  const filteredItems = (exactNameMatches.length ? exactNameMatches : regionItems).filter((item) => {
    if (exactNameMatches.length) {
      return true;
    }

    const regionMatch = activeRegistryRegion === "all" || String(item.region_id) === activeRegistryRegion;
    const searchableText = normalizeText([
      item.name_uz,
      item.name_en,
      item.address,
      getUniversityRegion(item),
      getOwnershipLabel(item.ownership_form),
      getOrgTypeLabel(item.org_type),
    ].join(" "));
    const textMatch = !query || searchableText.includes(query);

    return regionMatch && textMatch;
  });

  registryGrid.innerHTML = filteredItems.map(buildRegistryCard).join("");
  renderRegistrySuggestions(registrySearchInput?.value || "", exactNameMatches.length > 0, filteredItems);

  if (registryCount) {
    registryCount.textContent = `${filteredItems.length} / ${registryUniversities.length}`;
  }

  if (registryEmptyState) {
    registryEmptyState.hidden = filteredItems.length !== 0;
  }
}

function loadRegistryUniversities() {
  if (!registryGrid) {
    return;
  }

  const sourceData = getAllUniversityData();

  if (!Array.isArray(sourceData) || !sourceData.length) {
    registryGrid.innerHTML = `
      <article class="feature-card news-card">
        <span class="badge">Xatolik</span>
        <h3>Universitetlar ro'yxatini ochib bo'lmadi</h3>
        <p>ABT universitetlar fayli topilmadi.</p>
      </article>
    `;
    if (registryCount) {
      registryCount.textContent = "Xatolik";
    }
    return;
  }

  registryUniversities = [...sourceData];
  registryUniversities.sort((left, right) => getUniversityName(left).localeCompare(getUniversityName(right), "uz"));

  const urlParams = new URLSearchParams(window.location.search);
  const initialQuery = urlParams.get("q");
  if (initialQuery && registrySearchInput) {
    registrySearchInput.value = initialQuery;
  }

  renderRegistryRegionFilters(registryUniversities);
  renderRegistryUniversities();
}

function submitHomeSearch() {
  if (!searchInput) {
    return;
  }

  const query = searchInput.value.trim();
  const targetUrl = query
    ? `universities.html?q=${encodeURIComponent(query)}`
    : "universities.html";

  window.location.href = targetUrl;
}

function setupRevealAnimations() {
  const revealItems = document.querySelectorAll(".reveal");

  if (!revealItems.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealItems.forEach((item) => observer.observe(item));
}

function openUniversityModal(card) {
  if (!detailsModal) {
    return;
  }

  modalTitle.textContent = card.dataset.title || "-";
  modalType.textContent = card.dataset.typeLabel || "-";
  modalRegion.textContent = card.dataset.regionLabel || "-";
  modalDirections.textContent = card.dataset.directions || "-";
  modalContract.textContent = card.dataset.contract || "-";
  modalAcceptance.textContent = card.dataset.acceptance || "-";
  modalDescription.textContent = card.dataset.description || "";
  modalExtra.textContent = card.dataset.extra || "";
  const publicData = PUBLIC_UNIVERSITY_DATA[card.dataset.title] || {};

  if (modalWebsite) {
    modalWebsite.textContent = publicData.website || "-";
    modalWebsite.href = publicData.website || "#";
  }

  if (modalPhone) {
    modalPhone.textContent = publicData.phone || "-";
  }

  if (modalEmail) {
    modalEmail.textContent = publicData.email || "-";
  }

  if (modalAddress) {
    modalAddress.textContent = publicData.address || "-";
  }

  if (modalFactsList) {
    modalFactsList.innerHTML = "";
    (publicData.facts || []).forEach((fact) => {
      const item = document.createElement("li");
      item.textContent = fact;
      modalFactsList.appendChild(item);
    });
  }

  detailsModal.classList.add("is-open");
  detailsModal.setAttribute("aria-hidden", "false");
  body.style.overflow = "hidden";
}

function closeUniversityModal() {
  if (!detailsModal) {
    return;
  }

  detailsModal.classList.remove("is-open");
  detailsModal.setAttribute("aria-hidden", "true");
  body.style.overflow = "";
}

function formatNewsDate(dateValue) {
  const parsed = new Date(dateValue);

  if (Number.isNaN(parsed.getTime())) {
    return "Sana mavjud emas";
  }

  return parsed.toLocaleString("uz-UZ", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function stripHtml(value = "") {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function renderNewsCards(items) {
  if (!newsFeed) {
    return;
  }

  if (!items.length) {
    newsFeed.innerHTML = `
      <article class="feature-card news-card">
        <span class="badge">Yangilik topilmadi</span>
        <h3>Hozircha yangiliklar kelmadi</h3>
        <p>Internet aloqasi yoki feed manbasi bilan bog'liq muammo bo'lishi mumkin.</p>
      </article>
    `;
    return;
  }

  newsFeed.innerHTML = items
    .map((item) => {
      const title = item.title || "Nomsiz yangilik";
      const source = item.sourceLabel || "Manba";
      const summary = stripHtml(item.description || item.content || "").slice(0, 180) || "Qisqacha tavsif mavjud emas.";
      const link = item.link || "#";
      const dateLabel = formatNewsDate(item.pubDate);

      return `
        <article class="feature-card news-card">
          <span class="badge">${source}</span>
          <h3>${title}</h3>
          <div class="news-meta">${dateLabel}</div>
          <p>${summary}${summary.length >= 180 ? "..." : ""}</p>
          <a class="news-link" href="${link}" target="_blank" rel="noreferrer">To'liq o'qish</a>
        </article>
      `;
    })
    .join("");
}

function renderManualNews() {
  if (!manualNewsFeed) {
    return;
  }

  const items = readCollection(MANUAL_NEWS_KEY);

  if (!items.length) {
    manualNewsFeed.hidden = true;
    manualNewsFeed.innerHTML = "";
    return;
  }

  manualNewsFeed.hidden = false;
  manualNewsFeed.innerHTML = items
    .slice()
    .reverse()
    .map((item) => `
      <article class="feature-card news-card">
        <span class="badge">${item.source || "University"}</span>
        <h3>${item.title}</h3>
        <div class="news-meta">${formatNewsDate(item.pubDate || new Date().toISOString())}</div>
        <p>${item.description}</p>
        <a class="news-link" href="${item.link}" target="_blank" rel="noreferrer">To'liq o'qish</a>
      </article>
    `)
    .join("");
}

function renderManualContests() {
  if (!manualContestsFeed || !manualContestsHead) {
    return;
  }

  const items = readCollection(MANUAL_CONTESTS_KEY);
  const hasItems = items.length > 0;
  manualContestsFeed.hidden = !hasItems;
  manualContestsHead.hidden = !hasItems;

  if (!hasItems) {
    manualContestsFeed.innerHTML = "";
    return;
  }

  manualContestsFeed.innerHTML = items
    .slice()
    .reverse()
    .map((item) => `
      <article class="feature-card contest-card">
        <span class="badge recommend">${item.badge}</span>
        <h3>${item.title}</h3>
        <div class="meta-row"><span>Format</span><strong>${item.format}</strong></div>
        <div class="meta-row"><span>Info</span><strong>${item.meta}</strong></div>
        <p>${item.description}</p>
        <a class="primary-link contest-link" href="${item.link}" target="_blank" rel="noreferrer">Qatnashish</a>
      </article>
    `)
    .join("");
}

function renderManualScores() {
  if (!manualScoresFeed || !manualScoresHead) {
    return;
  }

  const items = readCollection(MANUAL_SCORES_KEY);
  const hasItems = items.length > 0;
  manualScoresFeed.hidden = !hasItems;
  manualScoresHead.hidden = !hasItems;

  if (!hasItems) {
    manualScoresFeed.innerHTML = "";
    return;
  }

  manualScoresFeed.innerHTML = items
    .slice()
    .reverse()
    .map((item) => `
      <article class="feature-card">
        <span class="badge">${item.badge}</span>
        <h3>${item.title}</h3>
        <div class="meta-row"><span>Yo'nalish</span><strong>${item.direction}</strong></div>
        <div class="meta-row"><span>Grant</span><strong>${item.grant}</strong></div>
        <div class="meta-row"><span>Kontrakt</span><strong>${item.contract}</strong></div>
        <p>${item.description}</p>
        <a class="news-link" href="${item.link}" target="_blank" rel="noreferrer">Manba</a>
      </article>
    `)
    .join("");
}

function createRecord(values) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    ...values,
  };
}

function deleteRecord(key, id) {
  const items = readCollection(key).filter((item) => item.id !== id);
  saveCollection(key, items);
  renderAdminLists();
  renderManualNews();
  renderManualContests();
  renderManualScores();
}

function renderAdminList(target, items, key, titleKey) {
  if (!target) {
    return;
  }

  if (!items.length) {
    target.innerHTML = `<div class="admin-empty">Hozircha ma'lumot qo'shilmagan.</div>`;
    return;
  }

  target.innerHTML = items
    .slice()
    .reverse()
    .map((item) => `
      <article class="admin-item">
        <div>
          <strong>${item[titleKey]}</strong>
          <p>${item.description || item.direction || ""}</p>
        </div>
        <button class="secondary-btn admin-delete-btn" type="button" data-key="${key}" data-id="${item.id}">O'chirish</button>
      </article>
    `)
    .join("");
}

function renderAdminLists() {
  renderAdminListsAsync().catch((error) => {
    console.error("Admin list render error:", error);
  });
}

async function renderAdminListsAsync() {
  renderAdminList(adminNewsList, readCollection(MANUAL_NEWS_KEY), MANUAL_NEWS_KEY, "title");
  renderAdminList(adminContestsList, readCollection(MANUAL_CONTESTS_KEY), MANUAL_CONTESTS_KEY, "title");
  renderAdminList(adminScoresList, readCollection(MANUAL_SCORES_KEY), MANUAL_SCORES_KEY, "title");

  if (!adminUsersList) {
    return;
  }

  const firebaseService = await getFirebaseService();
  const users = firebaseService?.available ? await firebaseService.getUsers() : readUsers();
  const premiumUsers = users.filter((user) => user.premium).length;

  if (adminUsersCount) {
    adminUsersCount.textContent = `Jami obunachilar: ${users.length} · Premium: ${premiumUsers}`;
  }

  if (!users.length) {
    adminUsersList.innerHTML = `<div class="admin-empty">Hozircha obunachilar yo'q.</div>`;
    return;
  }

  adminUsersList.innerHTML = users
    .slice()
    .reverse()
    .map((user) => `
      <article class="admin-item admin-user-item">
        <div class="admin-user-main">
          <strong>${user.name}</strong>
          <p>${user.email}</p>
          <span class="admin-user-plan">${user.premium ? "Premium" : "Free"}</span>
        </div>
        <div class="admin-actions">
          ${user.email === ADMIN_EMAIL
            ? `<span class="premium-chip">Owner</span>`
            : `<button class="secondary-btn admin-premium-btn" type="button" data-email="${user.email}">${user.premium ? "Premiumni yechish" : "Premium berish"}</button>`}
        </div>
      </article>
    `)
    .join("");

  renderPaymentLinksStatus();
  renderTop100LinkAdmin();
}

function renderPaymentLinksStatus() {
  if (!paymentLinksStatus) {
    return;
  }

  const links = readPaymentLinks();
  paymentLinksStatus.innerHTML = `
    <div class="payment-status-line"><strong>Click:</strong> ${links.click ? "ulangan" : "link kiritilmagan"}</div>
    <div class="payment-status-line"><strong>Payme:</strong> ${links.payme ? "ulangan" : "link kiritilmagan"}</div>
  `;
}

function renderTop100LinkAdmin() {
  if (!adminTop100List) {
    return;
  }

  const items = Object.entries(readTop100Links());

  if (!items.length) {
    adminTop100List.innerHTML = `<div class="admin-empty">Hozircha Top 100 linklari qo'shilmagan.</div>`;
    return;
  }

  adminTop100List.innerHTML = items
    .sort((a, b) => a[0].localeCompare(b[0], "en"))
    .map(([name]) => `
      <article class="admin-item admin-link-item">
        <div class="admin-user-main">
          <strong>${name}</strong>
          <p>Rasmiy sayt va ariza linki saqlangan</p>
        </div>
        <div class="admin-actions">
          <button class="secondary-btn admin-top100-delete-btn" type="button" data-name="${name}">O'chirish</button>
        </div>
      </article>
    `)
    .join("");
}

async function toggleUserPremium(email) {
  const firebaseService = await getFirebaseService();
  const currentUsers = firebaseService?.available ? await firebaseService.getUsers() : readUsers();
  const targetUser = currentUsers.find((user) => user.email === email);

  if (!targetUser || email === ADMIN_EMAIL) {
    return;
  }

  const nextPremium = !targetUser.premium;

  if (firebaseService?.available) {
    await firebaseService.setUserPremium(email, nextPremium);
  } else {
    const users = currentUsers.map((user) => {
      if (user.email !== email || user.email === ADMIN_EMAIL) {
        return user;
      }

      return {
        ...user,
        premium: nextPremium,
        plan: nextPremium ? "premium" : "free",
      };
    });

    saveUsers(users);
  }

  syncSessionFromUsers();
  updateAuthUi();
  renderAdminLists();
  renderFavoritesPage();
  renderComparePage();
}

function ensureAdminAccess() {
  if (!window.location.pathname.toLowerCase().endsWith("/admin.html") && !window.location.pathname.toLowerCase().endsWith("admin.html")) {
    return;
  }

  const session = readSession();

  if (!session || session.email !== ADMIN_EMAIL) {
    window.location.href = "login.html";
  }
}

function setupAdminForms() {
  renderPaymentLinksStatus();
  renderTop100LinkAdmin();

  if (adminTop100Name) {
    adminTop100Name.innerHTML = getTop100Items()
      .map((item) => `<option value="${item.name}">${item.rankLabel} · ${item.name}</option>`)
      .join("");
  }

  if (adminPaymentForm) {
    const links = readPaymentLinks();
    if (adminPaymentForm.elements.namedItem("click")) {
      adminPaymentForm.elements.namedItem("click").value = links.click || "";
    }
    if (adminPaymentForm.elements.namedItem("payme")) {
      adminPaymentForm.elements.namedItem("payme").value = links.payme || "";
    }
  }

  if (adminNewsForm) {
    adminNewsForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(adminNewsForm);
      const items = readCollection(MANUAL_NEWS_KEY);
      items.push(createRecord({
        title: formData.get("title"),
        source: formData.get("source"),
        pubDate: new Date(formData.get("date")).toISOString(),
        link: formData.get("link"),
        description: formData.get("description"),
      }));
      saveCollection(MANUAL_NEWS_KEY, items);
      adminNewsForm.reset();
      renderAdminLists();
      renderManualNews();
    });
  }

  if (adminContestForm) {
    adminContestForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(adminContestForm);
      const items = readCollection(MANUAL_CONTESTS_KEY);
      items.push(createRecord({
        title: formData.get("title"),
        badge: formData.get("badge"),
        format: formData.get("format"),
        meta: formData.get("meta"),
        link: formData.get("link"),
        description: formData.get("description"),
      }));
      saveCollection(MANUAL_CONTESTS_KEY, items);
      adminContestForm.reset();
      renderAdminLists();
      renderManualContests();
    });
  }

  if (adminScoreForm) {
    adminScoreForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(adminScoreForm);
      const items = readCollection(MANUAL_SCORES_KEY);
      items.push(createRecord({
        badge: formData.get("badge"),
        title: formData.get("title"),
        direction: formData.get("direction"),
        grant: formData.get("grant"),
        contract: formData.get("contract"),
        link: formData.get("link"),
        description: formData.get("description"),
      }));
      saveCollection(MANUAL_SCORES_KEY, items);
      adminScoreForm.reset();
      renderAdminLists();
      renderManualScores();
    });
  }

  if (adminPaymentForm) {
    adminPaymentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(adminPaymentForm);
      savePaymentLinks({
        click: String(formData.get("click") || "").trim(),
        payme: String(formData.get("payme") || "").trim(),
      });
      renderPaymentLinksStatus();
    });
  }

  if (adminTop100Form) {
    adminTop100Form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(adminTop100Form);
      const name = String(formData.get("name") || "").trim();
      const official = String(formData.get("official") || "").trim();
      const apply = String(formData.get("apply") || "").trim();
      const links = readTop100Links();
      links[name] = { official, apply };
      saveTop100Links(links);
      adminTop100Form.reset();
      if (adminTop100Name) {
        adminTop100Name.selectedIndex = 0;
      }
      renderTop100LinkAdmin();
      renderTop100Universities();
    });
  }

  [adminNewsList, adminContestsList, adminScoresList].forEach((container) => {
    if (!container) {
      return;
    }

    container.addEventListener("click", (event) => {
      const trigger = event.target.closest(".admin-delete-btn");
      if (!trigger) {
        return;
      }

      deleteRecord(trigger.dataset.key, trigger.dataset.id);
    });
  });

  if (adminUsersList) {
    adminUsersList.addEventListener("click", (event) => {
      const trigger = event.target.closest(".admin-premium-btn");
      if (!trigger) {
        return;
      }

      toggleUserPremium(trigger.dataset.email);
    });
  }

  if (adminTop100List) {
    adminTop100List.addEventListener("click", (event) => {
      const trigger = event.target.closest(".admin-top100-delete-btn");
      if (!trigger) {
        return;
      }

      const links = readTop100Links();
      delete links[trigger.dataset.name];
      saveTop100Links(links);
      renderTop100LinkAdmin();
      renderTop100Universities();
    });
  }
}

function setupPremiumPayments() {
  if (!paymentButtons.length) {
    return;
  }

  paymentButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const provider = button.dataset.paymentProvider;
      const link = readPaymentLinks()[provider];

      if (!link) {
        alert(`${provider === "click" ? "Click" : "Payme"} linki hali admin panelda kiritilmagan.`);
        return;
      }

      window.open(link, "_blank", "noopener,noreferrer");
    });
  });
}

async function fetchSingleFeed(feed) {
  const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.source)}`;
  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error(`${feed.label} feed olinmadi`);
  }

  const data = await response.json();
  const items = Array.isArray(data.items) ? data.items : [];

  return items.map((item) => ({
    ...item,
    sourceLabel: feed.label,
  }));
}

async function loadScienceNews() {
  if (!newsFeed) {
    return;
  }

  newsStatusLabel.textContent = "Yangiliklar yuklanmoqda...";

  const results = await Promise.allSettled(UNIVERSITY_NEWS_FEEDS.map(fetchSingleFeed));
  const successfulItems = results
    .filter((result) => result.status === "fulfilled")
    .flatMap((result) => result.value);

  const uniqueItems = successfulItems.filter((item, index, array) => {
    const key = (item.link || item.title || "").trim().toLowerCase();
    return array.findIndex((candidate) => ((candidate.link || candidate.title || "").trim().toLowerCase() === key)) === index;
  });

  uniqueItems.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

  renderNewsCards(uniqueItems.slice(0, 12));

  if (uniqueItems.length) {
    newsStatusLabel.textContent = "So'nggi universitet va qabul yangiliklari yuklandi";
    newsUpdatedAt.textContent = `Oxirgi yangilanish: ${formatNewsDate(new Date().toISOString())}`;
  } else {
    newsStatusLabel.textContent = "Yangiliklarni olishda muammo bo'ldi";
    newsUpdatedAt.textContent = "Feed manbalari bilan ulanishni tekshiring";
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = body.classList.contains("dark") ? "light" : "dark";
    applyTheme(nextTheme);
  });
}

authTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setActiveTab(tab.dataset.tab);
  });
});

if (signupForm) {
  signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("signup-name").value.trim();
    const email = document.getElementById("signup-email").value.trim().toLowerCase();
    const password = document.getElementById("signup-password").value.trim();

    if (password.length < 6) {
      authStatus.textContent = "Parol kamida 6 belgidan iborat bo'lishi kerak.";
      return;
    }

    try {
      const firebaseService = await getFirebaseService();
      const premium = email === ADMIN_EMAIL;

      if (firebaseService?.available) {
        const profile = await firebaseService.signup({
          name,
          email,
          password,
          premium,
          plan: premium ? "premium" : "free",
        });
        saveSession(profile);
      } else {
        const users = readUsers();
        const exists = users.some((user) => user.email === email);

        if (exists) {
          authStatus.textContent = "Bu email bilan account allaqachon mavjud.";
          setActiveTab("login");
          return;
        }

        users.push({ name, email, password, premium, plan: premium ? "premium" : "free" });
        saveUsers(users);
        saveSession({ name, email, premium, plan: premium ? "premium" : "free" });
      }

      signupForm.reset();
      updateAuthUi();
      authStatus.textContent = `${name}, account yaratildi va tizimga kirildi.`;
      window.location.href = "index.html";
    } catch (error) {
      console.error(error);
      authStatus.textContent = error?.message || "Ro'yxatdan o'tishda xatolik bo'ldi.";
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value.trim();

    try {
      const firebaseService = await getFirebaseService();

      if (firebaseService?.available) {
        const profile = await firebaseService.login({ email, password });
        saveSession(profile);
        loginForm.reset();
        updateAuthUi();
        authStatus.textContent = `${profile.name}, xush kelibsiz.`;
        window.location.href = "index.html";
        return;
      }

      const users = readUsers();
      const foundUser = users.find((user) => user.email === email && user.password === password);

      if (!foundUser) {
        authStatus.textContent = "Email yoki parol noto'g'ri.";
        return;
      }

      saveSession({
        name: foundUser.name,
        email: foundUser.email,
        premium: Boolean(foundUser.premium),
        plan: foundUser.plan || (foundUser.premium ? "premium" : "free"),
      });
      loginForm.reset();
      updateAuthUi();
      authStatus.textContent = `${foundUser.name}, xush kelibsiz.`;
      window.location.href = "index.html";
    } catch (error) {
      console.error(error);
      authStatus.textContent = error?.message || "Email yoki parol noto'g'ri.";
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    const firebaseService = await getFirebaseService();
    if (firebaseService?.available) {
      try {
        await firebaseService.logout();
      } catch (error) {
        console.error(error);
      }
    }

    localStorage.removeItem(SESSION_KEY);
    updateAuthUi();
    if (authStatus) {
      authStatus.textContent = "Tizimdan chiqildi.";
    }
    window.location.href = "login.html";
  });
}

typeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    typeTabs.forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");
    filterUniversities();
  });
});

regionChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    regionChips.forEach((item) => item.classList.remove("is-active"));
    chip.classList.add("is-active");
    filterUniversities();
  });
});

detailsButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".uni-card");

    if (card) {
      openUniversityModal(card);
    }
  });
});

if (modalClose) {
  modalClose.addEventListener("click", closeUniversityModal);
}

if (detailsModal) {
  detailsModal.addEventListener("click", (event) => {
    if (event.target === detailsModal) {
      closeUniversityModal();
    }
  });
}

function bindUniversityGridActions(container) {
  if (!container) {
    return;
  }

  container.addEventListener("click", (event) => {
    const trigger = event.target.closest(".registry-details-btn");
    const favoriteTrigger = event.target.closest(".registry-favorite-btn");
    const compareTrigger = event.target.closest(".registry-compare-btn");

    if (favoriteTrigger) {
      toggleFavorite(Number(favoriteTrigger.dataset.universityId));
      favoriteTrigger.textContent = "Saqlangan";
      return;
    }

    if (compareTrigger) {
      toggleCompare(Number(compareTrigger.dataset.universityId));
      compareTrigger.textContent = "Qo'shildi";
      return;
    }

    if (!trigger) {
      return;
    }

    const universityId = Number(trigger.dataset.universityId);
    const selectedUniversity = registryUniversities.find((item) => item.id === universityId);

    if (selectedUniversity) {
      openRegistryUniversityModal(selectedUniversity);
    }
  });
}

bindUniversityGridActions(registryGrid);
bindUniversityGridActions(favoritesGrid);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeUniversityModal();
  }
});

if (searchButton) {
  searchButton.addEventListener("click", () => {
    if (registryGrid) {
      renderRegistryUniversities();
      return;
    }

    if (!uniCards.length) {
      submitHomeSearch();
      return;
    }

    filterUniversities();
  });
}

if (searchInput) {
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (!uniCards.length) {
        submitHomeSearch();
        return;
      }

      filterUniversities();
    }
  });
}

if (refreshNewsButton) {
  refreshNewsButton.addEventListener("click", () => {
    loadScienceNews();
  });
}

if (registrySearchButton) {
  registrySearchButton.addEventListener("click", renderRegistryUniversities);
}

if (registrySearchInput) {
  registrySearchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      renderRegistryUniversities();
    }
  });
}

heroQuickQueries.forEach((button) => {
  button.addEventListener("click", () => {
    if (!searchInput) {
      return;
    }

    searchInput.value = button.dataset.homeQuery || "";
    submitHomeSearch();
  });
});

applyTheme(localStorage.getItem(THEME_KEY) || "light");
enforceAuthGate();
ensureAdminAccess();
updateAuthUi();
filterUniversities();
setupRevealAnimations();
setupTopbarScrollBehavior();
setupNavMenu();
enhanceNavLinks();
setupProfileMenu();
setupAdminForms();
setupPremiumPayments();
setupAdvisor();
setupTop100Page();
setupApplyPage();
renderAdminLists();
renderManualNews();
renderManualContests();
renderManualScores();
renderFavoritesPage();
renderComparePage();
renderUniversityDetailPage();
applyPremiumUi();

if (newsFeed) {
  loadScienceNews();
  window.setInterval(loadScienceNews, NEWS_REFRESH_MS);
}

if (registryGrid) {
  loadRegistryUniversities();
}

getFirebaseService().then((service) => {
  if (!service?.available) {
    return;
  }

  renderAdminLists();
}).catch((error) => {
  console.error("Firebase post-init sync error:", error);
});

refreshSessionFromService().then((session) => {
  if (!session) {
    return;
  }

  updateAuthUi();
  renderAdminLists();
}).catch((error) => {
  console.error("Remote session sync error:", error);
});

window.addEventListener("focus", () => {
  refreshSessionFromService().then((session) => {
    if (!session) {
      return;
    }

    updateAuthUi();
  }).catch((error) => {
    console.error("Focus session sync error:", error);
  });
});
