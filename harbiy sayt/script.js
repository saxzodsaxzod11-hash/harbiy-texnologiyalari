
/* ============================================================
   MILITARY TECH — COMPLETE JAVASCRIPT
   Version: 4.0
   Catalog: 70 products
   Images: Individual Wikimedia Commons image search
   ============================================================ */

"use strict";


/* ============================================================
   01. CONFIGURATION
   ============================================================ */

const CONFIG = {
    currency: "UZS",
    productsPerPage: 70,
    imageBatchSize: 8,
    imageTimeout: 15000,
    storagePrefix: "militaryTech_"
};


/* ============================================================
   02. CATEGORIES
   ============================================================ */

const categories = {
    uniform: "HARBIY KIYIMLAR",
    protection: "HIMOYA VOSITALARI",
    training: "O‘QUV MAKTABLARI",
    vehicles: "TRANSPORT VOSITALARI",
    air: "AVIATSIYA",
    tech: "TEXNOLOGIYALAR",
    camp: "DALA JIHOZLARI"
};


/* ============================================================
   03. PRODUCT IMAGE SEARCH DATABASE
   Har bir mahsulot uchun alohida qidiruv so‘zi.
   ============================================================ */

const productImageQueries = {

    uniform: [
        "military camouflage field uniform",
        "military summer camouflage uniform",
        "military winter uniform",
        "tactical military jacket",
        "military cargo trousers",
        "military t shirt",
        "military camouflage cap",
        "winter tactical gloves",
        "military combat boots",
        "military rain poncho"
    ],

    protection: [
        "protective safety helmet",
        "protective safety goggles",
        "hearing protection earmuffs",
        "protective vest",
        "protective knee pads",
        "protective elbow pads",
        "medical face mask",
        "protective work gloves",
        "protective face shield",
        "first aid medical kit"
    ],

    training: [
        "topographic training map",
        "virtual reality headset",
        "interactive classroom display",
        "medical training mannequin",
        "navigation training equipment",
        "classroom projector",
        "digital textbook",
        "radio communication training",
        "safety training display",
        "educational tablet"
    ],

    vehicles: [
        "military transport utility vehicle",
        "military cargo truck",
        "military ambulance vehicle",
        "rescue emergency truck",
        "off road utility vehicle",
        "mobile communication vehicle",
        "maintenance service truck",
        "water tanker truck",
        "mobile laboratory vehicle",
        "personnel transport bus"
    ],

    air: [
        "military transport aircraft",
        "search and rescue helicopter",
        "transport helicopter",
        "training aircraft",
        "cargo transport airplane",
        "medical rescue helicopter",
        "search aircraft",
        "passenger aircraft",
        "flight simulator cockpit",
        "airport ground support equipment"
    ],

    tech: [
        "professional two way radio",
        "GPS handheld navigator",
        "thermal imaging camera",
        "security surveillance camera",
        "rugged tablet computer",
        "portable power bank",
        "portable solar panel",
        "smart digital watch",
        "digital compass",
        "radio communication station"
    ],

    camp: [
        "military camping backpack",
        "portable outdoor water filter",
        "camping cooking equipment",
        "portable LED floodlight",
        "outdoor sleeping bag",
        "portable charging station",
        "equipment storage case",
        "camping shelter tent",
        "fire extinguisher",
        "outdoor camping rope"
    ]

};


/* ============================================================
   04. PRODUCT DATABASE
   7 categories x 10 products = 70 products
   ============================================================ */

const productGroups = {

    uniform: [
        ["Dala formasi", "Harbiy dala mashg‘ulotlari uchun mo‘ljallangan maxsus kiyim.", "Kiyim"],
        ["Yozgi forma", "Issiq ob-havoda foydalanish uchun yengil kiyim.", "Kiyim"],
        ["Qishki forma", "Sovuq sharoit uchun issiqlikni saqlovchi kiyim.", "Kiyim"],
        ["Taktik kurtka", "Mustahkam matodan tayyorlangan tashqi kiyim.", "Kiyim"],
        ["Harbiy shim", "Qulay cho‘ntakli va chidamli dala shimi.", "Kiyim"],
        ["Maxsus futbolka", "Kundalik mashg‘ulotlar uchun qulay futbolka.", "Kiyim"],
        ["Harbiy kepka", "Boshni quyoshdan himoya qiluvchi bosh kiyim.", "Kiyim"],
        ["Qishki qo‘lqop", "Sovuq havoda qo‘llarni himoya qilish uchun.", "Kiyim"],
        ["Harbiy etik", "Dala sharoitida foydalanish uchun mustahkam oyoq kiyim.", "Kiyim"],
        ["Yomg‘irpo‘sh", "Yomg‘irli ob-havo uchun himoya kiyimi.", "Kiyim"]
    ],

    protection: [
        ["Himoya shlemi", "Boshni zarbalardan himoya qilish uchun maxsus himoya vositasi.", "Himoya"],
        ["Himoya ko‘zoynagi", "Ko‘zlarni chang va mayda zarrachalardan himoya qilish uchun.", "Himoya"],
        ["Eshitish himoyasi", "Baland shovqin ta’sirini kamaytirish uchun.", "Himoya"],
        ["Himoya jileti", "Mos himoya panellari bilan ishlatiladigan maxsus jilet.", "Himoya"],
        ["Tizza himoyasi", "Mashg‘ulot vaqtida tizzalarni himoya qilish uchun.", "Himoya"],
        ["Tirsak himoyasi", "Tirsaklarni zarbalardan himoya qiluvchi vosita.", "Himoya"],
        ["Tibbiy niqob", "Gigiyena va changdan himoyalanish uchun.", "Himoya"],
        ["Himoya qo‘lqopi", "Qo‘llarni ish jarayonidagi shikastlanishlardan himoya qilish uchun.", "Himoya"],
        ["Yuz himoya niqobi", "Yuzni tashqi ta’sirlardan himoyalash uchun.", "Himoya"],
        ["Birinchi yordam to‘plami", "Favqulodda vaziyatlarda dastlabki yordam uchun.", "Himoya"]
    ],

    training: [
        ["O‘quv xaritasi", "Ta’lim va geografik mashg‘ulotlar uchun xarita.", "O‘quv"],
        ["VR o‘quv ko‘zoynagi", "Xavfsiz virtual mashg‘ulotlar uchun qurilma.", "O‘quv"],
        ["Interaktiv ekran", "Ta’lim va taqdimotlar uchun raqamli ekran.", "O‘quv"],
        ["Birinchi yordam maketi", "Tibbiy tayyorgarlik mashg‘ulotlari uchun maket.", "O‘quv"],
        ["Navigatsiya trenajyori", "Navigatsiya bilimlarini o‘rganish uchun trenajyor.", "O‘quv"],
        ["O‘quv proyektori", "Dars va taqdimotlar uchun proyektor.", "O‘quv"],
        ["Raqamli darslik", "Elektron ta’lim materiallarini o‘rganish tizimi.", "O‘quv"],
        ["Aloqa simulyatori", "Aloqa vositalarini o‘rganish uchun o‘quv dasturi.", "O‘quv"],
        ["Xavfsizlik stendi", "Xavfsizlik qoidalarini o‘rgatish uchun stend.", "O‘quv"],
        ["O‘quv plansheti", "Elektron dars va o‘quv materiallari uchun.", "O‘quv"]
    ],

    vehicles: [
        ["Harbiy transport avtomobili", "Xodimlarni tashish uchun maxsus transport.", "Transport"],
        ["Yuk tashish mashinasi", "Jihozlar va yuklarni tashish uchun transport.", "Transport"],
        ["Maxsus tibbiy avtomobil", "Tibbiy yordam va evakuatsiya xizmatlari uchun.", "Transport"],
        ["Qutqaruv mashinasi", "Favqulodda vaziyatlarda xizmat ko‘rsatish uchun.", "Transport"],
        ["Yo‘ltanlamas avtomobil", "Murakkab yo‘llarda harakatlanish uchun transport.", "Transport"],
        ["Mobil aloqa mashinasi", "Ko‘chma aloqa va boshqaruv xizmatlari uchun.", "Transport"],
        ["Texnik xizmat avtomobili", "Texnik xizmat ko‘rsatish va ta’mirlash uchun.", "Transport"],
        ["Suv tashish mashinasi", "Ichimlik va texnik suv tashish uchun.", "Transport"],
        ["Mobil laboratoriya", "Joyida tekshiruv va tahlil ishlari uchun.", "Transport"],
        ["Harbiy avtobus", "Xodimlar va guruhlarni tashish uchun.", "Transport"]
    ],

    air: [
        ["Transport samolyoti", "Yuk va yo‘lovchilar tashish uchun aviatsiya vositasi.", "Aviatsiya"],
        ["Qutqaruv vertolyoti", "Qutqaruv va tibbiy evakuatsiya xizmatlari uchun.", "Aviatsiya"],
        ["Yo‘lovchi vertolyoti", "Maxsus transport xizmatlari uchun vertolyot.", "Aviatsiya"],
        ["O‘quv samolyoti", "Aviatsiya ta’limi va uchuvchilar tayyorgarligi uchun.", "Aviatsiya"],
        ["Yuk samolyoti", "Turli yuklarni havo orqali tashish uchun.", "Aviatsiya"],
        ["Tibbiy vertolyot", "Shoshilinch tibbiy yordam uchun aviatsiya vositasi.", "Aviatsiya"],
        ["Qidiruv samolyoti", "Qidiruv va kuzatuv xizmatlari uchun.", "Aviatsiya"],
        ["Yo‘lovchi havo transporti", "Havo orqali tashish uchun transport.", "Aviatsiya"],
        ["Aviatsiya trenajyori", "Uchuvchilarni virtual tayyorlash uchun.", "Aviatsiya"],
        ["Aeroport texnikasi", "Aeroport xizmatlari uchun maxsus texnika.", "Aviatsiya"]
    ],

    tech: [
        ["Raqamli aloqa qurilmasi", "Xavfsiz va ishonchli aloqa uchun qurilma.", "Texnologiya"],
        ["GPS navigator", "Joylashuv va yo‘nalishni aniqlash uchun.", "Texnologiya"],
        ["Termal kamera", "Harorat farqlarini tasvirlash uchun.", "Texnologiya"],
        ["Kuzatuv kamerasi", "Xavfsizlik monitoringi uchun kamera.", "Texnologiya"],
        ["Portativ planshet", "Mobil ma’lumot va elektron hujjatlar uchun.", "Texnologiya"],
        ["Quvvat banki", "Ko‘chma elektron qurilmalarni quvvatlash uchun.", "Texnologiya"],
        ["Quyosh paneli", "Mustaqil elektr energiyasi olish uchun.", "Texnologiya"],
        ["Aqlli soat", "Vaqt va kundalik faoliyat monitoringi uchun.", "Texnologiya"],
        ["Raqamli kompas", "Yo‘nalishni aniqlash uchun elektron vosita.", "Texnologiya"],
        ["Aloqa stansiyasi", "Tashkiliy aloqa infratuzilmasi uchun.", "Texnologiya"]
    ],

    camp: [
        ["Dala ryukzagi", "Kerakli jihozlarni olib yurish uchun mustahkam ryukzak.", "Dala jihozi"],
        ["Ko‘chma suv filtri", "Ichimlik suvini filtrlash uchun ko‘chma vosita.", "Dala jihozi"],
        ["Dala oshxona to‘plami", "Safar va lager sharoitida ovqat tayyorlash uchun.", "Dala jihozi"],
        ["Ko‘chma yoritish proyektori", "Dala sharoitida yoritish uchun.", "Dala jihozi"],
        ["Uyqu qopi", "Ochiq havoda tunash uchun uyqu qopi.", "Dala jihozi"],
        ["Ko‘chma aloqa quvvatlagichi", "Elektron qurilmalarni quvvatlash uchun.", "Dala jihozi"],
        ["Dala inventar qutisi", "Jihozlarni tartibli saqlash uchun quti.", "Dala jihozi"],
        ["Ko‘chma boshpana moduli", "Vaqtinchalik dam olish va boshpana uchun.", "Dala jihozi"],
        ["O‘t o‘chirgich", "Yong‘in xavfsizligi uchun himoya vositasi.", "Dala jihozi"],
        ["Arqon to‘plami", "Umumiy xo‘jalik va lager ishlari uchun.", "Dala jihozi"]
    ]

};


/* ============================================================
   05. GENERATE PRODUCT DATABASE
   ============================================================ */

const products = [];

let nextProductId = 1;

Object.entries(productGroups).forEach(([category, items]) => {

    items.forEach(([name, description, type], index) => {

        products.push({

            id: nextProductId++,

            name,
            description,
            type,
            cat: category,

            imageQuery:
                productImageQueries[category]?.[index] || name,

            image: "",

            code: `MT / ${String(nextProductId + 51).padStart(3, "0")}`,

            features: [
                "Mahsulot haqida batafsil ma’lumot",
                "Katalogdagi alohida mahsulot sahifasi",
                "Demo so‘rov yuborish imkoniyati"
            ]

        });

    });

});


/* ============================================================
   06. APPLICATION STATE
   ============================================================ */

const state = {

    activeCategory: "all",

    searchText: "",

    sort: "default",

    selectedProduct: null,

    authMode: "login"

};

const productImageCache = new Map();


/* ============================================================
   07. DOM HELPERS
   ============================================================ */

const $ = (selector, parent = document) =>
    parent.querySelector(selector);

const $$ = (selector, parent = document) =>
    Array.from(parent.querySelectorAll(selector));


function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    })[char]);

}


function showToast(message) {

    let toast = $("#toast");

    if (!toast) {

        toast = document.createElement("div");

        toast.id = "toast";

        toast.className = "toast";

        document.body.appendChild(toast);

    }

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(showToast.timeout);

    showToast.timeout = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


/* ============================================================
   08. INDIVIDUAL IMAGE LOADER
   Wikimedia Commons API
   ============================================================ */

async function fetchProductImage(product) {

    if (!product) return null;

    if (productImageCache.has(product.id)) {

        return productImageCache.get(product.id);

    }

    const imagePromise = (async () => {

        try {

            const params = new URLSearchParams({

                action: "query",
                generator: "search",
                gsrsearch: product.imageQuery,
                gsrnamespace: "6",
                gsrlimit: "8",
                prop: "imageinfo",
                iiprop: "url|mime",
                iiurlwidth: "900",
                format: "json",
                origin: "*"

            });

            const controller = new AbortController();

            const timeout = setTimeout(
                () => controller.abort(),
                CONFIG.imageTimeout
            );

            try {

                const response = await fetch(
                    "https://commons.wikimedia.org/w/api.php?" +
                    params.toString(),
                    {
                        signal: controller.signal
                    }
                );

                if (!response.ok) {

                    throw new Error(
                        `Image server error: ${response.status}`
                    );

                }

                const data = await response.json();

                const pages = Object.values(
                    data.query?.pages || {}
                );

                const validImages = pages.filter(page => {

                    const info = page.imageinfo?.[0];

                    return info &&
                        info.thumburl &&
                        info.mime?.startsWith("image/");

                });

                if (!validImages.length) return null;

                // Tanlangan rasmni alohida qaytaramiz.
                return validImages[0].imageinfo[0].thumburl;

            } finally {

                clearTimeout(timeout);

            }

        } catch (error) {

            console.warn(
                "Rasm topilmadi:",
                product.name,
                error.message
            );

            return null;

        }

    })();

    productImageCache.set(product.id, imagePromise);

    return imagePromise;

}


/* ============================================================
   09. IMAGE DISPLAY
   ============================================================ */

function setImage(image, url) {

    if (!image || !url || !image.isConnected) return;

    image.onload = () => {

        image.style.display = "block";

        image.classList.add("loaded");

        image.closest(".product-art")
            ?.classList.remove("image-unavailable");

    };

    image.onerror = () => {

        image.style.display = "none";

        image.closest(".product-art")
            ?.classList.add("image-unavailable");

    };

    image.src = url;

}


async function loadProductImages() {

    const cards = $$(".product-card");

    for (
        let i = 0;
        i < cards.length;
        i += CONFIG.imageBatchSize
    ) {

        const batch = cards.slice(
            i,
            i + CONFIG.imageBatchSize
        );

        await Promise.all(batch.map(async card => {

            const product = products.find(
                item => item.id === Number(card.dataset.id)
            );

            if (!product) return;

            const image = $(".product-art img", card);

            if (!image) return;

            const url = await fetchProductImage(product);

            if (!image.isConnected) return;

            if (url) {

                setImage(image, url);

            } else {

                image.style.display = "none";

                image.closest(".product-art")
                    ?.classList.add("image-unavailable");

            }

        }));

    }

}


/* ============================================================
   10. PRODUCT CARD
   ============================================================ */

function createProductCard(product) {

    return `

        <article
            class="product-card"
            data-id="${product.id}"
            tabindex="0"
            role="button"
            aria-label="${escapeHTML(product.name)} haqida batafsil"
        >

            <div class="product-art">

                <img
                    src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
                    alt="${escapeHTML(product.name)}"
                    loading="lazy"
                    decoding="async"
                >

                <span class="product-tag">
                    ${escapeHTML(product.type)}
                </span>

                <span class="product-symbol" aria-hidden="true">
                    MT
                </span>

            </div>

            <div class="product-info">

                <small>${escapeHTML(product.code)}</small>

                <h3>${escapeHTML(product.name)}</h3>

                <p>${escapeHTML(product.description)}</p>

                <div class="card-foot">

                    <span>BATAFSIL KO‘RISH</span>

                    <span aria-hidden="true">↗</span>

                </div>

            </div>

        </article>

    `;

}


/* ============================================================
   11. FILTER PRODUCTS
   ============================================================ */

function getFilteredProducts() {

    let result = [...products];

    if (state.activeCategory !== "all") {

        result = result.filter(product => {

            return product.cat === state.activeCategory;

        });

    }

    if (state.searchText.trim()) {

        const query = state.searchText
            .trim()
            .toLocaleLowerCase("uz");

        result = result.filter(product => {

            const searchable = [

                product.name,
                product.description,
                product.type,
                product.code,
                categories[product.cat]

            ].join(" ").toLocaleLowerCase("uz");

            return searchable.includes(query);

        });

    }

    if (state.sort === "az") {

        result.sort((a, b) => {

            return a.name.localeCompare(b.name, "uz");

        });

    }

    return result;

}


/* ============================================================
   12. RENDER PRODUCTS
   ============================================================ */

function renderProducts() {

    const grid = $("#productGrid");

    const emptyState = $("#emptyState");

    if (!grid) {

        console.warn("#productGrid elementi topilmadi.");

        return;

    }

    const filtered = getFilteredProducts();

    grid.innerHTML = filtered
        .map(createProductCard)
        .join("");

    if (emptyState) {

        emptyState.hidden = filtered.length > 0;

    }

    $$(".product-card", grid).forEach(card => {

        const id = Number(card.dataset.id);

        card.addEventListener("click", () => {

            openProduct(id);

        });

        card.addEventListener("keydown", event => {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                openProduct(id);

            }

        });

    });

    // Har bir mahsulotning o‘z rasmi

    loadProductImages();

}


/* ============================================================
   13. CATEGORY FILTERS
   ============================================================ */

function initCategoryFilters() {

    $$(".cat-chip").forEach(button => {

        button.addEventListener("click", () => {

            const category = button.dataset.cat;

            if (!category) return;

            state.activeCategory = category;

            $$(".cat-chip").forEach(item => {

                item.classList.toggle(
                    "active",
                    item === button
                );

            });

            renderProducts();

        });

    });

}


/* ============================================================
   14. SEARCH
   ============================================================ */

function initSearch() {

    const searchInput = $("#searchInput");

    if (!searchInput) return;

    searchInput.addEventListener("input", event => {

        state.searchText = event.target.value || "";

        renderProducts();

    });

}


/* ============================================================
   15. SORTING
   ============================================================ */

function initSorting() {

    const sortSelect = $("#sortSelect");

    if (!sortSelect) return;

    sortSelect.addEventListener("change", event => {

        state.sort = event.target.value;

        renderProducts();

    });

}


/* ============================================================
   16. MODAL SYSTEM
   ============================================================ */

function openModal(id) {

    const modal = document.getElementById(id);

    if (!modal) {

        showToast("Oyna topilmadi: " + id);

        return;

    }

    $$(".modal.open").forEach(other => {

        if (other !== modal) {

            other.classList.remove("open");

            other.setAttribute("aria-hidden", "true");

        }

    });

    modal.classList.add("open");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    $(".close", modal)?.focus();

}


function closeModal(modal) {

    if (!modal) return;

    modal.classList.remove("open");

    modal.setAttribute("aria-hidden", "true");

    if (!$(".modal.open")) {

        document.body.style.overflow = "";

    }

}


function closeAllModals() {

    $$(".modal.open").forEach(closeModal);

}


/* ============================================================
   17. PRODUCT DETAILS
   ============================================================ */

async function openProduct(id) {

    const product = products.find(
        item => item.id === Number(id)
    );

    if (!product) {

        showToast("Mahsulot topilmadi.");

        return;

    }

    state.selectedProduct = product;

    const container = $("#productDetail");

    if (!container) {

        showToast("productDetail elementi HTML ichida yo‘q.");

        return;

    }

    container.innerHTML = `

        <div class="detail-layout">

            <div class="detail-art">

                <div class="detail-image-placeholder">
                    MT
                </div>

                <img
                    class="detail-product-image"
                    src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
                    alt="${escapeHTML(product.name)}"
                >

            </div>

            <div class="detail-copy">

                <div class="eyebrow">
                    ${escapeHTML(product.code)}
                </div>

                <small>
                    ${escapeHTML(product.type)}
                </small>

                <h2>
                    ${escapeHTML(product.name)}
                </h2>

                <p>
                    ${escapeHTML(product.description)}
                </p>

                <ul>

                    ${product.features.map(feature => `

                        <li>${escapeHTML(feature)}</li>

                    `).join("")}

                </ul>

                <button
                    class="btn btn-primary btn-large full"
                    id="detailOrder"
                    type="button"
                >
                    So‘rov yuborish
                    <i class="fa-solid fa-arrow-right"></i>
                </button>

            </div>

        </div>

    `;

    openModal("productModal");

    const detailImage = $(".detail-product-image", container);

    const imagePlaceholder = $(".detail-image-placeholder", container);

    const url = await fetchProductImage(product);

    if (
        url &&
        detailImage?.isConnected &&
        state.selectedProduct?.id === product.id
    ) {

        setImage(detailImage, url);

        if (imagePlaceholder) {

            imagePlaceholder.style.display = "none";

        }

    }

    $("#detailOrder")?.addEventListener("click", () => {

        closeModal($("#productModal"));

        openOrder(product.name);

    });

}


/* ============================================================
   18. ORDER MODAL
   ============================================================ */

function openOrder(productName = "") {

    const orderProduct = $("#orderProduct");

    if (orderProduct) {

        orderProduct.value = productName;

    }

    openModal("orderModal");

}


/* ============================================================
   19. AUTHENTICATION DEMO
   ============================================================ */

function setAuthMode(mode) {

    state.authMode = mode;

    const title = $("#authTitle");

    const emailLabel = $("#emailLabel");

    const formSwitch = $("#authSwitch");

    const switchButton = $("#switchAuth");

    const authForm = $("#authForm");

    if (
        !title ||
        !emailLabel ||
        !formSwitch ||
        !switchButton ||
        !authForm
    ) return;

    const isRegister = mode === "register";

    title.textContent = isRegister
        ? "RO‘YXATDAN O‘TISH"
        : "TIZIMGA KIRISH";

    emailLabel.style.display = isRegister
        ? "grid"
        : "none";

    const emailInput = $("input[type='email']", emailLabel);

    if (emailInput) {

        emailInput.required = isRegister;

    }

    const switchText = $("span", formSwitch);

    if (switchText) {

        switchText.textContent = isRegister
            ? "Hisobingiz bormi?"
            : "Hisobingiz yo‘qmi?";

    }

    switchButton.textContent = isRegister
        ? "Kirish"
        : "Ro‘yxatdan o‘tish";

}


function initAuth() {

    $("#loginOpen")?.addEventListener("click", () => {

        setAuthMode("login");

        openModal("authModal");

    });

    $("#registerOpen")?.addEventListener("click", () => {

        setAuthMode("register");

        openModal("authModal");

    });

    $("#switchAuth")?.addEventListener("click", () => {

        setAuthMode(
            state.authMode === "login"
                ? "register"
                : "login"
        );

    });

    const authForm = $("#authForm");

    authForm?.addEventListener("submit", event => {

        event.preventDefault();

        if (!authForm.reportValidity()) return;

        showToast(
            state.authMode === "register"
                ? "Demo ro‘yxatdan o‘tish bajarildi!"
                : "Demo kirish muvaffaqiyatli!"
        );

        authForm.reset();

        closeModal($("#authModal"));

    });

}


/* ============================================================
   20. ORDER FORM
   ============================================================ */

function initOrderForm() {

    const orderForm = $("#orderForm");

    if (!orderForm) return;

    orderForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!orderForm.reportValidity()) return;

        showToast("Demo buyurtma so‘rovi qabul qilindi!");

        orderForm.reset();

        closeModal($("#orderModal"));

    });

}


/* ============================================================
   21. CUSTOM ORDER BUTTON
   ============================================================ */

function initCustomOrder() {

    $("#customOrder")?.addEventListener("click", () => {

        openOrder("");

    });

}


/* ============================================================
   22. MODAL CLOSE CONTROLS
   ============================================================ */

function initModalControls() {

    $$("[data-close]").forEach(button => {

        button.addEventListener("click", () => {

            closeModal(button.closest(".modal"));

        });

    });

    $$(".modal").forEach(modal => {

        modal.addEventListener("click", event => {

            if (event.target === modal) {

                closeModal(modal);

            }

        });

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeAllModals();

        }

    });

}


/* ============================================================
   23. MOBILE MENU
   ============================================================ */

function initMobileMenu() {

    const menuToggle = $("#menuToggle");

    const nav = $("#nav");

    if (!menuToggle || !nav) return;

    menuToggle.addEventListener("click", () => {

        const isOpen = nav.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });

    $$("a", nav).forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        });

    });

}


/* ============================================================
   24. HEADER SCROLL EFFECT
   ============================================================ */

function initHeaderEffect() {

    const header = $(".topbar");

    if (!header) return;

    const updateHeader = () => {

        header.style.boxShadow =
            window.scrollY > 30
                ? "0 10px 35px rgba(0,0,0,.25)"
                : "none";

    };

    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );

    updateHeader();

}


/* ============================================================
   25. SMOOTH NAVIGATION
   ============================================================ */

function initSmoothNavigation() {

    $$('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            target.scrollIntoView({

                behavior: reduceMotion ? "auto" : "smooth",

                block: "start"

            });

        });

    });

}


/* ============================================================
   26. PRODUCT COUNTER
   ============================================================ */

function updateProductCounter() {

    const counter = $("#productCount");

    if (counter) {

        counter.textContent = products.length;

    }

}


/* ============================================================
   27. ERROR HANDLING
   ============================================================ */

window.addEventListener("error", event => {

    console.error(
        "MILITARY TECH JavaScript error:",
        event.message
    );

});

window.addEventListener("unhandledrejection", event => {

    console.error(
        "MILITARY TECH Promise error:",
        event.reason
    );

});


/* ============================================================
   28. APPLICATION INITIALIZATION
   ============================================================ */

function initializeApp() {

    try {

        console.log(
            "%c MILITARY TECH ",
            "background:#b6d46a;color:#10170e;font-weight:bold;padding:8px;"
        );

        console.log(
            "Product database:",
            products.length,
            "products"
        );

        if (products.length !== 70) {

            console.warn(
                "Mahsulotlar soni 70 taga teng emas."
            );

        }

        renderProducts();

        initCategoryFilters();

        initSearch();

        initSorting();

        initModalControls();

        initAuth();

        initOrderForm();

        initCustomOrder();

        initMobileMenu();

        initHeaderEffect();

        initSmoothNavigation();

        updateProductCounter();

        setAuthMode("login");

        console.log(
            "MILITARY TECH initialized successfully."
        );

    } catch (error) {

        console.error(
            "MILITARY TECH initialization failed:",
            error
        );

        showToast(
            "Saytni ishga tushirishda xatolik yuz berdi."
        );

    }

}


/* ============================================================
   29. START
   ============================================================ */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeApp,
        { once: true }
    );

} else {

    initializeApp();

}


/* ============================================================
   END OF MILITARY TECH
   ============================================================ */
