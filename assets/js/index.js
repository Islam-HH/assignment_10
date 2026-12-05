var html = document.querySelector("html");
var themeToggleBtn = document.getElementById("themeToggleBtn");
var settingsToggleBtn = document.getElementById("settingsToggle");
var settingsSidebar = document.getElementById("settingsSidebar");
var closeSettingsBtn = document.getElementById("closeSettings");
var mainContent = document.getElementById("mainContent");
var header = document.getElementById("header");
var theme = localStorage.getItem("theme") || "dark";
var selectedTheme = JSON.parse(localStorage.getItem("selected theme"));
var selectedFont = JSON.parse(localStorage.getItem("selected font")) || "tajawal";
var resetBtn = document.getElementById("reset-settings");
var submitBtn = document.getElementById("submit-Button");
var regex = {
  name: /^[A-Za-z\s]{2,50}$/,
  email: /^[\w-]+@[\w]+\.[\w]{2,}$/i,
  phone: /^(002|\+2)?01[0125][\d]{8}$/,
  projectDetails: /^[\w-. ]{5,}$/,
};
var projectTypeWrapper = document.getElementById("project-type-wrapper");
var budgetWrapper = document.getElementById("budget-wrapper");
var mobileMenuBtn = document.getElementById("mobile-menu-btn");
var carousel = document.getElementById("testimonials-carousel");

// initialization Functions

colorTheme();
getTheme();
getFont();
getColorTheme();
scrollSpy();
portfolioFilter();
testimonialsSwipe();

// Main Functions Section

function getTheme() {
  if (theme === "dark") {
    html.classList.add("dark");
  } else {
    html.classList.remove("dark");
  }
  // console.log(theme);
}

function getFont() {
  var fontSection = document.getElementById("fonts-section");
  var fontBtns = fontSection.querySelectorAll("button");
  selectFont(selectedFont);
  fontBtns.forEach((btn) => {
    btn.classList.remove("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
    btn.classList.add("border-slate-200", "dark:border-slate-700");
    if (btn.getAttribute("data-font") === selectedFont) {
      btn.classList.remove("border-slate-200", "dark:border-slate-700");
      btn.classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
    }
    btn.addEventListener("click", () => {
      selectFont(btn.getAttribute("data-font"));
      btn.blur("true");
      fontBtns.forEach((btn) => {
        btn.classList.remove("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
        btn.classList.add("border-slate-200", "dark:border-slate-700");
      });
      btn.classList.remove("border-slate-200", "dark:border-slate-700");
      btn.classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
    });
  });
}

function getColorTheme() {
  var themePallet = document.getElementById("theme-colors-grid");

  if (selectedTheme) {
    selectTheme(selectedTheme.primary, selectedTheme.secondary, selectedTheme.accent);
    localStorage.setItem("selected theme", JSON.stringify(selectedTheme));
  } else {
    selectedTheme = { primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" };
    localStorage.setItem("selected theme", JSON.stringify(selectedTheme));
    selectTheme(selectedTheme.primary, selectedTheme.secondary, selectedTheme.accent);
  }
  themePallet.querySelectorAll("button").forEach((btn) => {
    btn.classList.remove("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900");
    if (btn.getAttribute("data-primary") === selectedTheme.primary) {
      btn.classList.add("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900");
    }
  });
}

function toggleTheme() {
  if (theme === "dark") {
    html.classList.remove("dark");
    theme = "light";
    localStorage.setItem("theme", theme);
  } else {
    html.classList.add("dark");
    theme = "dark";
    localStorage.setItem("theme", theme);
  }
  console.log(theme);
}

function colorTheme() {
  var themePallet = document.getElementById("theme-colors-grid");
  var themePalletColors = [
    {
      name: "Purple Blue",
      primary: "#6366f1",
      secondary: "#8b5cf6",
      accent: "#a855f7",
    },
    {
      name: "Pink Orange",
      primary: "#ec4899",
      secondary: "#f97316",
      accent: "#fb923c",
    },
    {
      name: "Green Emerald",
      primary: "#10b981",
      secondary: "#059669",
      accent: "#34d399",
    },
    {
      name: "Blue Cyan",
      primary: "#3b82f6",
      secondary: "#06b6d4",
      accent: "#22d3ee",
    },
    {
      name: "Red Rose",
      primary: "#ef4444",
      secondary: "#f43f5e",
      accent: "#fb7185",
    },
    {
      name: "Amber Orange",
      primary: "#f59e0b",
      secondary: "#ea580c",
      accent: "#fbbf24",
    },
  ];
  themePalletColors.forEach((color) => {
    var btn = document.createElement("button");
    btn.className = "w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-slate-900";
    btn.style.background = `linear-gradient(135deg,${color.primary},${color.secondary})`;
    btn.setAttribute("title", `${color.name}`);
    btn.setAttribute("data-primary", `${color.primary}`);
    btn.setAttribute("data-secondary", `${color.secondary}`);
    btn.addEventListener("click", () => {
      (selectTheme(color.primary, color.secondary, color.accent),
        themePallet.querySelectorAll("button").forEach((btn) => {
          btn.classList.remove("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900");
          btn.blur("true");
        }));
      btn.classList.add("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900");
      localStorage.setItem(
        "selected theme",
        JSON.stringify({
          primary: color.primary,
          secondary: color.secondary,
          accent: color.accent,
        }),
      );
    });
    themePallet.appendChild(btn);
  });
}

function selectTheme(primary, secondary, accent) {
  document.documentElement.style.setProperty("--color-primary", primary);
  document.documentElement.style.setProperty("--color-secondary", secondary);
  document.documentElement.style.setProperty("--color-accent", accent);
}

function selectFont(font) {
  // console.log(`font-${font}`);
  document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  document.body.classList.add(`font-${font}`);
  localStorage.setItem("selected font", JSON.stringify(font));
}

function openSideBar() {
  settingsSidebar.classList.remove("translate-x-full");
  settingsToggleBtn.style.right = "20rem";
  mainContent.addEventListener("click", closeSideBar);
  header.addEventListener("click", closeSideBar);
}

function closeSideBar() {
  settingsSidebar.classList.add("translate-x-full");
  settingsToggleBtn.style.right = "";
  closeSettingsBtn.blur();
}

function scrollSpy() {
  var mainSections = document.querySelectorAll("section[id]");
  var navBarLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  function sectionFinder() {
    var selectedSection = "";
    mainSections.forEach(function (section) {
      var sectionStart = section.offsetTop;
      if (window.scrollY >= sectionStart - 100) {
        selectedSection = section.getAttribute("id");
        // console.log(selectedSection);
      }
    });
    navBarLinks.forEach(function (navLink) {
      navLink.classList.remove("active");
      if (navLink.getAttribute("href") === `#${selectedSection}`) {
        navLink.classList.add("active");
        // console.log("current section", navLink);
      }
    });
  }
  sectionFinder();
}

function scrollToTop() {
  var scrollToTopBtn = document.getElementById("scroll-to-top");
  if (window.scrollY >= 300) {
    // console.log(window.scrollY);
    scrollToTopBtn.classList.remove("invisible");
    scrollToTopBtn.classList.remove("opacity-0");
  } else if (window.scrollY < 500) {
    scrollToTopBtn.classList.add("invisible");
    scrollToTopBtn.classList.add("opacity-0");
  }

  scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo(0, 0);
  });
}

function portfolioFilter() {
  var navBtns = document.querySelectorAll("[data-filter]");
  var navTabs = document.querySelectorAll("[data-category]");
  navTabs.forEach(function (tab) {
    tab.style.transition = "opacity 0.3s ease, transform 0.3s ease";
  });
  navBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var clickedBtn = this.getAttribute("data-filter");
      // console.log(clickedBtn);
      navBtns.forEach(function (btn) {
        btn.classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50");
        btn.classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
      });
      this.classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
      this.classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50");
      navTabs.forEach(function (tab) {
        tab.style.opacity = 0;
        tab.style.transform = "scale(0.8)";
      });
      setTimeout(function () {
        navTabs.forEach(function (tab) {
          var tabs = tab.getAttribute("data-category");
          if (clickedBtn === "all" || tabs === clickedBtn) {
            tab.style.display = "";
          } else {
            tab.style.display = "none";
          }
        });
        setTimeout(function () {
          navTabs.forEach(function (tab) {
            var tabs = tab.getAttribute("data-category");
            if (clickedBtn === "all" || tabs === clickedBtn) {
              tab.style.opacity = 1;
              tab.style.transform = "scale(1)";
            }
          });
        }, 50);
      }, 300);
    });
  });
  // console.log(navTabs);
}

function testimonialsSwipe() {
  var nextBtn = document.getElementById("next-testimonial");
  var prevBtn = document.getElementById("prev-testimonial");
  var cards = document.querySelectorAll(".testimonial-card");
  var indicator = document.querySelectorAll(".carousel-indicator");
  // console.log("testimonialsSwipe worked");
  if (!carousel || !nextBtn || !prevBtn || cards.length === 0) return;
  var currentIndex = 0;
  var totalCards = cards.length;
  function visibleCards() {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  var currentVisibleCards = visibleCards();
  var maxIndex = totalCards - currentVisibleCards;

  function renderCards() {
    currentVisibleCards = visibleCards();
    maxIndex = totalCards - currentVisibleCards;
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;
    var cardWidthPercentage = 100 / currentVisibleCards;
    var offsetPercentage = currentIndex * cardWidthPercentage;
    carousel.style.transform = `translate(${offsetPercentage}%)`;
    indicator.forEach(function (dot, dotIndex) {
      if (dotIndex === currentIndex) {
        dot.classList.add("active", "bg-accent", "scale-125");
        dot.classList.remove("bg-slate-400", "dark:bg-slate-600");
      } else {
        dot.classList.remove("active", "bg-accent", "scale-125");
        dot.classList.add("bg-slate-400", "dark:bg-slate-600");
      }
    });
  }

  var touchStart = 0;
  var touchEnd = 0;

  carousel.addEventListener("touchstart", (e) => {
    touchStart = e.touches[0].clientX;
    // console.log(Math.floor(touchStart));
  });

  carousel.addEventListener("touchend", (e) => {
    touchEnd = e.changedTouches[0].clientX;
    // console.log(Math.floor(touchEnd));
    if (Math.floor(touchStart) > Math.floor(touchEnd)) {
      prevCard();
      // console.log("nextCard");
    } else if (Math.floor(touchStart) < Math.floor(touchEnd)) {
      nextCard();
      // console.log("prevCard");
    }
  });

  function nextCard() {
    if (currentIndex < maxIndex) currentIndex++;
    else currentIndex = 0;
    renderCards();
  }

  function prevCard() {
    if (currentIndex > 0) currentIndex--;
    else currentIndex = maxIndex;
    renderCards();
  }

  function goToCard(target) {
    if (target >= 0 && target <= maxIndex) {
      currentIndex = target;
      renderCards();
    }
  }

  nextBtn.addEventListener("click", nextCard);
  prevBtn.addEventListener("click", prevCard);
  indicator.forEach(function (dot, dotIndex) {
    dot.addEventListener("click", () => goToCard(dotIndex));
  });
  window.addEventListener("resize", renderCards);

  // console.log(maxIndex);
  // console.log(currentVisibleCards);
  // console.log(currentIndex);
  // console.log(totalCards);
  // console.log(carousel);
  // console.log(nextBtn);
  // console.log(prevBtn);
  // console.log(cards);
  // console.log(indicator);
  // console.log("the function is working properly");
}

function testimonialsSwipeTouch() {}

function resetTheme() {
  resetBtn.blur("true");
  localStorage.removeItem("selected theme");
  localStorage.removeItem("selected font");
  closeSideBar();
  getFont();
  getColorTheme();
}

// Form Control Functions

function toggleBudgetMenu() {
  var budgetMenu = document.getElementById("budget-menu");
  if (budgetMenu.classList.contains("hidden")) {
    showBudgetMenu();
  } else {
    hideBudgetMenu();
  }
}

function showBudgetMenu() {
  var budgetMenu = document.getElementById("budget-menu");
  var menuArrow = document.querySelector("#budget-input i");
  budgetMenu.classList.remove("hidden");
  menuArrow.style.transform = "rotate(180deg)";
  hideProjectTypeMenu();
  var budgetOptions = budgetMenu.querySelectorAll(".custom-option");
  budgetOptions.forEach((option) => {
    option.addEventListener("click", (e) => {
      var selectedOption = document.querySelector("#budget-input span");
      selectedOption.innerText = e.target.getAttribute("data-value");
    });
  });
}

function hideBudgetMenu() {
  var budgetMenu = document.getElementById("budget-menu");
  var menuArrow = document.querySelector("#budget-input i");
  budgetMenu.classList.add("hidden");
  menuArrow.style.transform = "rotate(0deg)";
}

function toggleProjectTypeMenu() {
  var projectTypeMenu = document.getElementById("project-type-menu");
  if (projectTypeMenu.classList.contains("hidden")) {
    showProjectTypeMenu();
  } else {
    hideProjectTypeMenu();
  }
}

function showProjectTypeMenu() {
  var projectTypeMenu = document.getElementById("project-type-menu");
  var menuArrow = document.querySelector("#project-type-input i");
  projectTypeMenu.classList.remove("hidden");
  menuArrow.style.transform = "rotate(180deg)";
  hideBudgetMenu();
  var projectTypeOptions = projectTypeMenu.querySelectorAll(".custom-option");
  projectTypeOptions.forEach((option) => {
    option.addEventListener("click", (e) => {
      var selectedOption = document.querySelector("#project-type-input span");
      selectedOption.innerText = e.target.getAttribute("data-value");
    });
  });
}

function hideProjectTypeMenu() {
  var projectTypeMenu = document.getElementById("project-type-menu");
  var menuArrow = document.querySelector("#project-type-input i");
  projectTypeMenu.classList.add("hidden");
  menuArrow.style.transform = "rotate(0deg)";
}

// Validation Functions

function submitForm() {
  nameValidator();
  emailValidator();
  projectDetailsValidator();
  if (document.getElementById("phone").value) {
    phoneValidator();
  }
  if (nameValidator() && emailValidator() && projectDetailsValidator()) {
    clearInput();
    selectedTheme = JSON.parse(localStorage.getItem("selected theme"));
    Swal.fire({
      theme: "dark",
      title: "تم إرسال رسالتك بنجاح!",
      text: "شكراً لتواصلك. سأرد عليك في أقرب وقت ممكن.",
      icon: "success",
      iconColor: selectedTheme.accent,
      animation: false,
      confirmButtonText: "حسناً",
      confirmButtonColor: selectedTheme.accent,
      timer: 3000,
    });
  }
}

function nameValidator() {
  var nameInput = document.getElementById("full-name");
  var nameWrapper = document.getElementById("name-wrapper");
  var nameError = document.getElementById("name-error");

  if (nameError) {
    nameWrapper.removeChild(nameError);
  }
  if (!regex.name.test(nameInput.value)) {
    // console.log("error");
    var nameError = document.createElement("p");
    nameError.innerText = "يرجى إدخال الاسم الكامل";
    nameError.className = "error-message text-red-400 text-sm mt-1";
    nameError.setAttribute("id", "name-error");
    nameWrapper.appendChild(nameError);
    return false;
  } else {
    // console.log("done");
    var nameError = document.getElementById("name-error");
    if (nameError) {
      nameWrapper.removeChild(nameError);
    }
    return true;
  }
}

function emailValidator() {
  var emailInput = document.getElementById("email");
  var emailWrapper = document.getElementById("email-wrapper");
  var emailError = document.getElementById("email-error");

  if (emailError) {
    emailWrapper.removeChild(emailError);
  }
  if (!regex.email.test(emailInput.value)) {
    // console.log("error");
    var emailError = document.createElement("p");
    emailError.innerText = "يرجى إدخال البريد الإلكتروني";
    emailError.className = "error-message text-red-400 text-sm mt-1";
    emailError.setAttribute("id", "email-error");
    emailWrapper.appendChild(emailError);
    return false;
  } else {
    // console.log("done");
    var emailError = document.getElementById("email-error");
    if (emailError) {
      emailWrapper.removeChild(emailError);
    }
    return true;
  }
}

function phoneValidator() {
  var phoneInput = document.getElementById("phone");
  var phoneWrapper = document.getElementById("phone-wrapper");
  var phoneError = document.getElementById("phone-error");

  if (phoneError) {
    phoneWrapper.removeChild(phoneError);
  }
  if (!regex.phone.test(phoneInput.value)) {
    // console.log("error");
    var phoneError = document.createElement("p");
    phoneError.innerText = "يرجى إدخال رقم هاتف صحيح";
    phoneError.className = "error-message text-red-400 text-sm mt-1";
    phoneError.setAttribute("id", "phone-error");
    phoneWrapper.appendChild(phoneError);
    return false;
  } else {
    // console.log("done");
    var phoneError = document.getElementById("phone-error");
    if (phoneError) {
      phoneWrapper.removeChild(phoneError);
    }
    return true;
  }
}

function projectDetailsValidator() {
  var projectDetailsInput = document.getElementById("project-details");
  var projectDetailsWrapper = document.getElementById("project-details-wrapper");
  var projectDetailsError = document.getElementById("project-details-error");
  // console.log(projectDetailsWrapper);

  if (projectDetailsError) {
    projectDetailsWrapper.removeChild(projectDetailsError);
  }
  if (!projectDetailsInput.value) {
    var projectDetailsError = document.createElement("p");

    projectDetailsError.innerText = "يرجى إدخال تفاصيل المشروع";
    projectDetailsError.className = "error-message text-red-400 text-sm mt-1";
    projectDetailsError.setAttribute("id", "project-details-error");
    projectDetailsWrapper.appendChild(projectDetailsError);
    return false;
  } else {
    if (!regex.projectDetails.test(projectDetailsInput.value)) {
      // console.log("error");
      var projectDetailsError = document.createElement("p");

      projectDetailsError.innerText = "يرجى إدخال المزيد من التفاصيل";
      projectDetailsError.className = "error-message text-red-400 text-sm mt-1";
      projectDetailsError.setAttribute("id", "project-details-error");
      projectDetailsWrapper.appendChild(projectDetailsError);
      return false;
      // console.log(projectDetailsError);
      // console.log(projectDetailsWrapper);
    } else {
      // console.log("done");
      var projectDetailsError = document.getElementById("project-details-error");
      if (projectDetailsError) {
        projectDetailsWrapper.removeChild(projectDetailsError);
      }
      return true;
    }
  }
}

function clearInput() {
  var nameInput = document.getElementById("full-name");
  var projectDetailsInput = document.getElementById("project-details");
  var phoneInput = document.getElementById("phone");
  var emailInput = document.getElementById("email");
  var selectedBudgetOption = document.querySelector("#budget-input span");
  var selectedProjectTypeOption = document.querySelector("#project-type-input span");

  nameInput.value = "";
  projectDetailsInput.value = "";
  phoneInput.value = "";
  emailInput.value = "";
  selectedBudgetOption.innerText = "الميزانية المتوقعة";
  selectedProjectTypeOption.innerText = "اختر نوع المشروع";
}

// Event Listeners Section

themeToggleBtn.addEventListener("click", toggleTheme);
settingsToggleBtn.addEventListener("click", openSideBar);
closeSettingsBtn.addEventListener("click", closeSideBar);
window.addEventListener("scroll", scrollSpy);
window.addEventListener("scroll", scrollToTop);
resetBtn.addEventListener("click", resetTheme);
submitBtn.addEventListener("click", submitForm);
projectTypeWrapper.addEventListener("click", toggleProjectTypeMenu);
budgetWrapper.addEventListener("click", toggleBudgetMenu);
window.addEventListener("click", (e) => {
  // console.log(e.target.closest(".custom-select-wrapper"));
  if (!e.target.closest(".custom-select-wrapper")) {
    hideProjectTypeMenu();
    hideBudgetMenu();
  }
});
mobileMenuBtn.addEventListener("click", () => {
  var navLinksWrapper = document.querySelector("#header .nav-links");
  navLinksWrapper.classList.toggle("active");
  mainContent.addEventListener("click", () => {
    navLinksWrapper.classList.remove("active");
  });
  var navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinksWrapper.classList.remove("active");
    });
  });
});
carousel.addEventListener("touchend", testimonialsSwipeTouch);
