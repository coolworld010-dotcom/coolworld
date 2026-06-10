// Translation Dictionary
const translations = {
  en: {
    nav_home: "Home",
    nav_services: "Services",
    nav_stationery: "Stationery",
    nav_restaurants: "Restaurants",
    nav_drinks: "Water & Drinks",
    nav_apartments: "Apartment Dealers",
    nav_about: "About Us",
    nav_faqs: "FAQ's",
    
    settings_title: "Settings",
    settings_theme: "Theme Mode",
    settings_lang: "Language",
    settings_account: "Account",
    settings_login_btn: "Login",
    settings_logout_btn: "Logout",
    settings_logged_in_as: "Logged in as:",
    
    auth_title: "Select Account Type",
    auth_client_title: "Client",
    auth_client_desc: "I want to explore services and place orders.",
    auth_business_title: "Businessman",
    auth_business_desc: "I want to manage my business listing.",
    
    form_username: "Username or Email",
    form_password: "Password",
    form_biz_name: "Business Name",
    form_biz_type: "Type of Business",
    form_select_type: "Select business type...",
    form_type_stationery: "Stationery",
    form_type_restaurant: "Restaurant",
    form_type_drinks: "Water & Soft Drinks",
    form_type_apartments: "Apartments",
    form_submit: "Submit",
    form_cancel: "Cancel",
    
    hero_title: "CAMPUS HUB DIGITAL SYSTEM",
    hero_subtitle: "Your all-in-one digital portal for university campus life. Access stationery services, restaurants, refreshments, and apartment listings near campus, custom-tailored for students.",
    
    section_services: "Our Core Services",
    section_about: "About Us",
    section_faqs: "Frequently Asked Questions",
    
    card_stationery_desc: "Printing, photocopy, law act books, and other academic materials.",
    card_restaurant_desc: "Fast food and fast-casual dining options around campus.",
    card_drinks_desc: "Fresh juices, fruit mixes, and delivery of soft drinks around campus.",
    card_apartments_desc: "Find budget and luxury apartments near the university campus.",
    
    explore: "Explore Page",
    order_now: "Order Now",
    call_now: "Call Seller",
    
    about_desc: "Campus Hub Digital System is a comprehensive platform built to bridge the gap between local campus businesses and university students. We simplify student life by putting housing search, printing services, food ordering, and hydration requests into a centralized portal.",
    about_location: "Physical Location",
    about_location_detail: "University Main Road, Block G, Campus Center",
    about_phone: "Contact Phone",
    about_email: "Email Address",
    about_socials: "Follow Us",
    
    faq_1_q: "How can I order food or drinks through Campus Hub?",
    faq_1_a: "Navigate to the Restaurants or Water & Drinks pages, select your favorite vendor, click the 'Order Now' button, log in to your account, and complete your order selection.",
    faq_2_q: "Can I list my business on the platform?",
    faq_2_a: "Yes! Click the Settings icon in the navigation bar, select 'Login', choose 'Businessman', and fill in your business registration details to list your store.",
    faq_3_q: "Is there a delivery fee for items ordered?",
    faq_3_a: "Many vendors offer free delivery around the university campus. Check the individual vendor cards for specific details about their delivery terms.",
    faq_4_q: "How do I switch the website to Dark Mode?",
    faq_4_a: "Click on the Settings gear icon in the top right corner and select 'Dark' under the Theme Mode configurations.",
    
    back_to_prev: "Back to Previous Page",
    
    toast_login_client: "Logged in successfully as client: ",
    toast_login_biz: "Logged in successfully as businessman: ",
    toast_logout: "Logged out successfully.",
    toast_login_required: "Please login to place an order!",
    toast_order_placed: "Order placed successfully! Reference: #CH-",
    toast_error_fields: "Please fill in all required fields.",
    
    order_modal_title: "Place Your Order",
    order_quantity: "Quantity",
    order_notes: "Additional Notes (e.g. deliver location, flavor preference)",
    order_confirm: "Confirm Order",
    
    apartment_phone: "Phone:",
    apartment_services: "Services Provided:"
  },
  sw: {
    nav_home: "Nyumbani",
    nav_services: "Huduma",
    nav_stationery: "Vifaa vya Shule",
    nav_restaurants: "Migahawa",
    nav_drinks: "Maji na Vinywaji",
    nav_apartments: "Wauzaji wa Vyumba",
    nav_about: "Kuhusu Sisi",
    nav_faqs: "Maswali",
    
    settings_title: "Mipangilio",
    settings_theme: "Hali ya Mandhari",
    settings_lang: "Lugha",
    settings_account: "Akaunti",
    settings_login_btn: "Ingia",
    settings_logout_btn: "Ondoka",
    settings_logged_in_as: "Umeingia kama:",
    
    auth_title: "Chagua Aina ya Akaunti",
    auth_client_title: "Mteja",
    auth_client_desc: "Ninataka kuchunguza huduma na kuagiza bidhaa.",
    auth_business_title: "Mfanyabiashara",
    auth_business_desc: "Ninataka kusimamia biashara yangu.",
    
    form_username: "Jina la mtumiaji / Barua pepe",
    form_password: "Nywila",
    form_biz_name: "Jina la Biashara",
    form_biz_type: "Aina ya Biashara",
    form_select_type: "Chagua aina ya biashara...",
    form_type_stationery: "Vifaa vya Shule",
    form_type_restaurant: "Mkahawa",
    form_type_drinks: "Maji na Vinywaji baridi",
    form_type_apartments: "Vyumba / Nyumba",
    form_submit: "Tuma",
    form_cancel: "Ghairi",
    
    hero_title: "MFUMO WA DIGITALI WA CAMPUS HUB",
    hero_subtitle: "Mfumo wako wa kidijitali wa pamoja kwa ajili ya maisha ya chuo kikuu. Pata huduma za vifaa vya shule, migahawa, vinywaji, na orodha ya vyumba vya kupanga karibu na chuo.",
    
    section_services: "Huduma Zetu Kuu",
    section_about: "Kuhusu Sisi",
    section_faqs: "Maswali Yanayoulizwa Mara kwa Mara",
    
    card_stationery_desc: "Kupiga chapa, kutoa nakala, vitabu vya sheria, na vifaa vingine vya masomo.",
    card_restaurant_desc: "Vyakula vya haraka na huduma za migahawa karibu na chuo kikuu.",
    card_drinks_desc: "Juisi safi, mchanganyiko wa matunda, na usambazaji wa vinywaji baridi chuoni.",
    card_apartments_desc: "Pata vyumba vya bei nafuu na vya kifahari karibu na chuo kikuu.",
    
    explore: "Fungua Ukurasa",
    order_now: "Agiza Sasa",
    call_now: "Piga Simu",
    
    about_desc: "Campus Hub Digital System ni jukwaa kamili lililojengwa ili kuziba pengo kati ya biashara za chuoni na wanafunzi wa chuo kikuu. Tunasahihisha maisha ya wanafunzi kwa kuweka utafutaji wa nyumba, huduma za chapa, maagizo ya vyakula, na mahitaji ya maji katika jukwaa moja la pamoja.",
    about_location: "Mahali Lilipo",
    about_location_detail: "Barabara Kuu ya Chuo, Kitalu G, Kituo cha Chuo",
    about_phone: "Namba ya Simu",
    about_email: "Barua Pepe",
    about_socials: "Tufuate",
    
    faq_1_q: "Ninawezaje kuagiza chakula au vinywaji kupitia Campus Hub?",
    faq_1_a: "Nenda kwenye kurasa za Migahawa au Maji na Vinywaji, chagua muuzaji wako, bonyeza kitufe cha 'Agiza Sasa', ingia kwenye akaunti yako, na ukamilishe maagizo yako.",
    faq_2_q: "Je, ninaweza kuorodhesha biashara yangu kwenye mfumo?",
    faq_2_a: "Ndiyo! Bonyeza alama ya Mipangilio kwenye bar ya juu, chagua 'Ingia', chagua 'Mfanyabiashara', na ujaze fomu ya maelezo ya biashara yako.",
    faq_3_q: "Je, kuna gharama ya usafirishaji kwa bidhaa zilizoagizwa?",
    faq_3_a: "Wauzaji wengi hutoa usafirishaji wa bure karibu na chuo kikuu. Angalia kadi za wauzaji binafsi kwa maelezo maalum ya usafirishaji wao.",
    faq_4_q: "Ninawezaje kubadilisha tovuti kuwa Hali ya Giza?",
    faq_4_a: "Bonyeza kwenye alama ya gia ya Mipangilio kwenye kona ya juu kulia na uchague 'Giza' chini ya usanidi wa Mandhari.",
    
    back_to_prev: "Rudi Nyuma",
    
    toast_login_client: "Umeingia kikamilifu kama mteja: ",
    toast_login_biz: "Umeingia kikamilifu kama mfanyabiashara: ",
    toast_logout: "Umetoka kikamilifu.",
    toast_login_required: "Tafadhali ingia ili uweze kuagiza!",
    toast_order_placed: "Agizo lako limetumwa kikamilifu! Kumbukumbu: #CH-",
    toast_error_fields: "Tafadhali jaza sehemu zote zinazohitajika.",
    
    order_modal_title: "Weka Agizo Lako",
    order_quantity: "Idadi",
    order_notes: "Maelezo ya Ziada (mfano mahali pa kuleta, aina ya juisi uipendayo)",
    order_confirm: "Thibitisha Agizo",
    
    apartment_phone: "Simu:",
    apartment_services: "Huduma Zinazotolewa:"
  }
};

// Global Application State
let currentLang = localStorage.getItem("lang") || "en";
let currentTheme = localStorage.getItem("theme") || "light";
let currentUser = JSON.parse(localStorage.getItem("user")) || null;
let activeOrderBusiness = null;

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initLanguage();
  initAuthentication();
  initDrawer();
  initFaqs();
  initTypewriter();
  initOrderSimulation();
});

// Theme Management
function initTheme() {
  const body = document.body;
  const themeSelectors = document.querySelectorAll(".theme-selector button");

  // Apply initial theme
  if (currentTheme === "dark") {
    body.classList.add("dark-mode");
  } else {
    body.classList.remove("dark-mode");
  }

  // Update theme buttons
  themeSelectors.forEach(btn => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-theme") === currentTheme) {
      btn.classList.add("active");
    }
    
    btn.addEventListener("click", () => {
      const selectedTheme = btn.getAttribute("data-theme");
      currentTheme = selectedTheme;
      localStorage.setItem("theme", selectedTheme);
      
      if (selectedTheme === "dark") {
        body.classList.add("dark-mode");
      } else {
        body.classList.remove("dark-mode");
      }
      
      themeSelectors.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
}

// Language Management
function initLanguage() {
  const langSelectors = document.querySelectorAll(".lang-selector button");
  
  // Set initial active state in buttons
  langSelectors.forEach(btn => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-lang") === currentLang) {
      btn.classList.add("active");
    }
    
    btn.addEventListener("click", () => {
      const selectedLang = btn.getAttribute("data-lang");
      currentLang = selectedLang;
      localStorage.setItem("lang", selectedLang);
      
      translatePage();
      
      langSelectors.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  translatePage();
}

function translatePage() {
  const dictionary = translations[currentLang];
  
  // Translate all elements with data-translate attribute
  document.querySelectorAll("[data-translate]").forEach(elem => {
    const key = elem.getAttribute("data-translate");
    if (dictionary[key]) {
      // Handle placeholder translation for inputs
      if (elem.tagName === "INPUT" && elem.hasAttribute("placeholder")) {
        elem.setAttribute("placeholder", dictionary[key]);
      } else {
        // Only update textContent if it is not typed out yet, or update the data-text for typewriter
        if (elem.classList.contains("scroll-typewriter")) {
          elem.setAttribute("data-text", dictionary[key]);
          // If already completed typing, just swap text to avoid layout jumps
          if (elem.classList.contains("done")) {
            elem.textContent = dictionary[key];
          }
        } else {
          elem.textContent = dictionary[key];
        }
      }
    }
  });
}

// Drawer Settings Panel Management
function initDrawer() {
  const trigger = document.getElementById("settings-trigger");
  const drawer = document.getElementById("settings-drawer");
  const closeBtn = document.getElementById("close-drawer");
  const overlay = document.getElementById("modal-overlay");

  if (trigger && drawer && closeBtn && overlay) {
    trigger.addEventListener("click", () => {
      drawer.classList.add("open");
      overlay.classList.add("open");
    });

    const closeDrawer = () => {
      drawer.classList.remove("open");
      overlay.classList.remove("open");
    };

    closeBtn.addEventListener("click", closeDrawer);
    overlay.addEventListener("click", () => {
      closeDrawer();
      closeAuthModal();
      closeOrderModal();
    });
  }
}

// Authentication Logic
function initAuthentication() {
  const loginBtn = document.getElementById("drawer-login-btn");
  const authModal = document.getElementById("auth-modal");
  const modalOverlay = document.getElementById("modal-overlay");
  
  const typeCards = document.querySelectorAll(".type-card");
  const forms = document.querySelectorAll(".auth-form");
  
  const clientForm = document.getElementById("form-client");
  const businessForm = document.getElementById("form-business");
  
  const cancelBtns = document.querySelectorAll(".btn-cancel");
  
  // Update Initial login/logout display status
  updateAuthStateUI();

  if (loginBtn && authModal && modalOverlay) {
    // Open Auth Modal
    loginBtn.addEventListener("click", () => {
      if (currentUser) {
        // Logout action
        currentUser = null;
        localStorage.removeItem("user");
        updateAuthStateUI();
        showToast(translations[currentLang].toast_logout);
      } else {
        // Open Login Selection
        authModal.classList.add("open");
        modalOverlay.classList.add("open");
        
        // Reset forms and selections
        typeCards.forEach(c => c.classList.remove("active"));
        forms.forEach(f => f.classList.remove("active"));
        // Default to client
        const clientCard = document.querySelector('.type-card[data-type="client"]');
        if (clientCard) {
          clientCard.click();
        }
      }
    });

    // Close Auth modal
    cancelBtns.forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        closeAuthModal();
      });
    });

    // Type selection toggle (Client vs Businessman)
    typeCards.forEach(card => {
      card.addEventListener("click", () => {
        typeCards.forEach(c => c.classList.remove("active"));
        card.classList.add("active");
        
        const type = card.getAttribute("data-type");
        forms.forEach(f => f.classList.remove("active"));
        
        const targetForm = document.getElementById(`form-${type}`);
        if (targetForm) {
          targetForm.classList.add("active");
        }
      });
    });

    // Client form submit
    if (clientForm) {
      clientForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const username = document.getElementById("client-username").value.trim();
        const pass = document.getElementById("client-password").value;
        
        if (!username || !pass) {
          showToast(translations[currentLang].toast_error_fields);
          return;
        }
        
        currentUser = { role: "client", name: username };
        localStorage.setItem("user", JSON.stringify(currentUser));
        updateAuthStateUI();
        closeAuthModal();
        
        const drawer = document.getElementById("settings-drawer");
        if (drawer) drawer.classList.remove("open");
        
        showToast(translations[currentLang].toast_login_client + username);
        
        // Reset fields
        clientForm.reset();
      });
    }

    // Business form submit
    if (businessForm) {
      businessForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const bizName = document.getElementById("biz-name").value.trim();
        const bizPass = document.getElementById("biz-password").value;
        const bizType = document.getElementById("biz-type").value;
        
        if (!bizName || !bizPass || !bizType) {
          showToast(translations[currentLang].toast_error_fields);
          return;
        }
        
        currentUser = { role: "businessman", name: bizName, businessType: bizType };
        localStorage.setItem("user", JSON.stringify(currentUser));
        updateAuthStateUI();
        closeAuthModal();
        
        const drawer = document.getElementById("settings-drawer");
        if (drawer) drawer.classList.remove("open");
        
        showToast(translations[currentLang].toast_login_biz + bizName);
        
        // Reset fields
        businessForm.reset();
      });
    }
  }
}

function updateAuthStateUI() {
  const loginBtn = document.getElementById("drawer-login-btn");
  const authStatus = document.getElementById("drawer-auth-status");
  const userNameDisplay = document.getElementById("drawer-user-name");
  
  if (loginBtn && authStatus && userNameDisplay) {
    if (currentUser) {
      loginBtn.setAttribute("data-translate", "settings_logout_btn");
      loginBtn.textContent = translations[currentLang].settings_logout_btn;
      authStatus.style.display = "block";
      
      const roleStr = currentUser.role === "businessman" ? ` (${currentUser.businessType})` : "";
      userNameDisplay.textContent = currentUser.name + roleStr;
    } else {
      loginBtn.setAttribute("data-translate", "settings_login_btn");
      loginBtn.textContent = translations[currentLang].settings_login_btn;
      authStatus.style.display = "none";
      userNameDisplay.textContent = "";
    }
  }
}

function closeAuthModal() {
  const authModal = document.getElementById("auth-modal");
  const modalOverlay = document.getElementById("modal-overlay");
  if (authModal && modalOverlay) {
    authModal.classList.remove("open");
    // Only close overlay if settings drawer is also closed
    const drawer = document.getElementById("settings-drawer");
    if (drawer && !drawer.classList.contains("open")) {
      modalOverlay.classList.remove("open");
    }
  }
}

// Scroll-Triggered Typewriter Animation using IntersectionObserver
function initTypewriter() {
  const elements = document.querySelectorAll(".scroll-typewriter");
  
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const elem = entry.target;
        if (!elem.classList.contains("started")) {
          startTypewriterEffect(elem);
        }
        observer.unobserve(elem);
      }
    });
  }, observerOptions);

  elements.forEach(elem => {
    // Store original text if not already stored, and clear text content to start empty
    const text = elem.textContent.trim();
    elem.setAttribute("data-text", translations[currentLang][elem.getAttribute("data-translate")] || text);
    elem.textContent = "";
    observer.observe(elem);
  });
}

function startTypewriterEffect(elem) {
  const text = elem.getAttribute("data-text") || "";
  elem.classList.add("started");
  let index = 0;
  
  function typeChar() {
    // Check if the language wasn't swapped in between
    const currentExpectedText = elem.getAttribute("data-text") || "";
    
    if (index < currentExpectedText.length) {
      elem.textContent = currentExpectedText.substring(0, index + 1);
      index++;
      setTimeout(typeChar, 30 + Math.random() * 20); // slightly variable typing speed
    } else {
      elem.classList.add("done");
    }
  }
  
  typeChar();
}

// FAQ Accordion Logic
function initFaqs() {
  const faqQuestions = document.querySelectorAll(".faq-question");
  
  faqQuestions.forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const answer = item.querySelector(".faq-answer");
      const isActive = item.classList.contains("active");
      
      // Close all other FAQs
      document.querySelectorAll(".faq-item").forEach(otherItem => {
        otherItem.classList.remove("active");
        otherItem.querySelector(".faq-answer").style.maxHeight = null;
      });
      
      if (!isActive) {
        item.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
}

// Ordering Simulation Management
function initOrderSimulation() {
  const orderBtns = document.querySelectorAll(".btn-order");
  const orderModal = document.getElementById("order-modal");
  const modalOverlay = document.getElementById("modal-overlay");
  const orderForm = document.getElementById("form-order");
  
  if (orderBtns) {
    orderBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const businessName = btn.getAttribute("data-business");
        
        // Check if logged in
        if (!currentUser) {
          showToast(translations[currentLang].toast_login_required);
          // Auto trigger login modal selection
          const loginBtn = document.getElementById("drawer-login-btn");
          if (loginBtn) {
            // Open settings drawer first, then pop up login modal
            const drawer = document.getElementById("settings-drawer");
            if (drawer && modalOverlay) {
              drawer.classList.add("open");
              modalOverlay.classList.add("open");
            }
          }
          return;
        }
        
        // Open ordering modal
        activeOrderBusiness = businessName;
        const bizHeader = document.getElementById("order-business-name");
        if (bizHeader) {
          bizHeader.textContent = businessName;
        }
        
        if (orderModal && modalOverlay) {
          orderModal.classList.add("open");
          modalOverlay.classList.add("open");
        }
      });
    });
  }
  
  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const qty = document.getElementById("order-qty").value;
      const notes = document.getElementById("order-notes").value;
      
      const randomRef = Math.floor(1000 + Math.random() * 9000);
      
      closeOrderModal();
      
      showToast(`${translations[currentLang].toast_order_placed}${randomRef} (${activeOrderBusiness} x ${qty})`);
      
      orderForm.reset();
      activeOrderBusiness = null;
    });
    
    const cancelBtn = orderForm.querySelector(".btn-cancel");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", (e) => {
        e.preventDefault();
        closeOrderModal();
      });
    }
  }
}

function closeOrderModal() {
  const orderModal = document.getElementById("order-modal");
  const modalOverlay = document.getElementById("modal-overlay");
  if (orderModal && modalOverlay) {
    orderModal.classList.remove("open");
    // Only close overlay if settings drawer is also closed
    const drawer = document.getElementById("settings-drawer");
    if (drawer && !drawer.classList.contains("open")) {
      modalOverlay.classList.remove("open");
    }
  }
}

// Simple Toast Notification
function showToast(message) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  
  const toast = document.createElement("div");
  toast.className = "toast";
  
  // Icon
  const checkIcon = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  `;
  
  toast.innerHTML = `${checkIcon} <span>${message}</span>`;
  container.appendChild(toast);
  
  // Auto remove toast
  setTimeout(() => {
    toast.style.animation = "slideIn 0.3s reverse forwards cubic-bezier(0.4, 0, 0.2, 1)";
    setTimeout(() => {
      toast.remove();
      if (container.children.length === 0) {
        container.remove();
      }
    }, 300);
  }, 4000);
}
