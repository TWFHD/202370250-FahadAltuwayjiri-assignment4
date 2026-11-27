/*
 * Fahad's Portfolio – Assignment 4
 *
 * Sections in this file:
 *   1. Safe storage helper
 *   2. Translations (English / Arabic)
 *   3. Language switching
 *   4. Dark mode
 *   5. Greeting and visitor name
 *   6. Visit counter
 *   7. Projects: level, category, search, and sort
 *   8. GitHub repositories (API)
 *   9. Contact form validation
 *  10. Footer: year and time-on-site timer
 *  11. Fade-in on scroll
 *
 * The script is loaded with "defer", so the HTML is ready when it runs.
 * The small script in <head> has already set <html lang> and dir.
 */


// ===== 1. Safe storage helper =====
// Some browsers block storage (for example in private mode or with strict
// privacy settings) and throw an error. These helpers catch that error, so
// the site still works; the visitor's choices are just not remembered.
const storage = {
  get: function (key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  },
  set: function (key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      // storage is blocked: nothing to do
    }
  }
};


// ===== 2. Translations (English / Arabic) =====
// Every text on the page has a key. A value is either a string, where
// {name} is replaced with a value, or a function for texts that need logic
// (like English ordinals: 1st, 2nd, 3rd).

// 1 -> "1st", 2 -> "2nd", 3 -> "3rd", 11 -> "11th", 22 -> "22nd"
function toOrdinal(number) {
  const lastTwo = number % 100;
  if (lastTwo >= 11 && lastTwo <= 13) {
    return number + "th";
  }
  const endings = { 1: "st", 2: "nd", 3: "rd" };
  return number + (endings[number % 10] || "th");
}

const translations = {
  en: {
    "meta.title": "Fahad's Portfolio",
    "meta.description": "Portfolio of Fahad Altuwayjiri, a Computer Science student at KFUPM: projects, GitHub repositories, and contact form.",

    "nav.label": "Main",
    "nav.skip": "Skip to content",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.github": "GitHub",
    "nav.contact": "Contact",
    "lang.button": "العربية",
    "lang.label": "Switch to Arabic",
    "theme.dark": "Dark Mode",
    "theme.light": "Light Mode",

    "hero.title": "Hello, I'm Fahad Altuwayjiri",
    "hero.subtitle": "I am a university student learning web development.",
    "hero.cta": "See My Projects",
    "hero.imageAlt": "Profile placeholder",
    "greeting.morning": "Good morning",
    "greeting.afternoon": "Good afternoon",
    "greeting.evening": "Good evening",
    "greeting.withName": "{greet}, {name}! Welcome to my portfolio.",
    "greeting.noName": "{greet}! Welcome to my portfolio.",
    "visit.first": "This is your first visit. Nice to meet you!",
    "visit.again": function (vars) {
      return "This is your " + toOrdinal(vars.count) + " visit. Thanks for coming back!";
    },
    "name.label": "What should I call you?",
    "name.placeholder": "Your first name",
    "name.save": "Save",
    "name.change": "Change name",
    "name.error": "Please enter 2 to 20 letters.",

    "about.title": "About Me",
    "about.text": "I am a Computer Science student interested in learning how websites are made. I am currently practicing HTML, CSS, and JavaScript, and I hope to improve my skills by building more projects.",
    "about.skills": "My Skills",
    "info.nameLabel": "Name:",
    "info.name": "Fahad Altuwayjiri",
    "info.idLabel": "Student ID:",
    "info.majorLabel": "Major:",
    "info.major": "Computer Science",

    "projects.title": "My Projects",
    "projects.empty": "No projects found. Try another word, category, or level.",
    "level.legend": "What is your experience level?",
    "level.all": "Show everything",
    "level.beginner": "Beginner",
    "level.advanced": "Advanced",
    "level.message.all": "Showing all my projects. Choose a level to see the projects that match your experience.",
    "level.message.beginner": "Beginner projects: simple websites made with HTML, CSS, and JavaScript. A good place to start if you are new to web development.",
    "level.message.advanced": "Advanced projects: bigger team projects with logins, reservations, and saved data. These show more complex work.",
    "search.placeholder": "Search projects...",
    "search.label": "Search projects",
    "filter.all": "All",
    "filter.web": "Web",
    "filter.mobile": "Mobile",
    "sort.label": "Sort by",
    "sort.newest": "Newest first",
    "sort.oldest": "Oldest first",
    "sort.name": "Name (A–Z)",
    "project.github": "View on GitHub",
    "project.classroom.title": "Classroom Reservation",
    "project.classroom.alt": "Classroom Reservation screens",
    "project.classroom.text": "A system that allows students to search for available university classrooms and reserve unused rooms by date and time.",
    "project.unibus.alt": "UNIBus app screens",
    "project.unibus.text": "A university bus tracking system that helps students view bus schedules, reserve trips, and manage their bus requests. The application aims to make campus transportation easier and more organized for university students.",
    "project.v1.title": "Personal Portfolio v1",
    "project.v1.alt": "Sketch of the first portfolio page",
    "project.v1.text": "My first website: a responsive one-page portfolio built with only HTML and CSS.",
    "project.v2.title": "Interactive Portfolio v2",
    "project.v2.alt": "Sketch of the interactive portfolio in dark mode",
    "project.v2.text": "The second version of my portfolio with JavaScript: project filter and search, dark mode, form validation, and the GitHub API.",

    "github.title": "My Latest GitHub Repositories",
    "github.intro": "This list is loaded live from the GitHub API, so it is always up to date.",
    "github.profile": "See my GitHub profile",
    "repo.loading": "Loading repositories...",
    "repo.showing": "Showing my {count} most recently updated repositories.",
    "repo.none": "No repositories to show yet.",
    "repo.noDescription": "No description yet.",
    "repo.updated": "Updated {time}",
    "repo.justNow": "just now",
    "repo.retry": "Try again",
    "repo.error.offline": "You seem to be offline. Please check your internet connection.",
    "repo.error.timeout": "GitHub is taking too long to answer. Please try again.",
    "repo.error.limit": "GitHub's request limit was reached. Please try again in a few minutes.",
    "repo.error.other": "Sorry, the repositories could not be loaded right now.",

    "contact.title": "Contact Me",
    "contact.intro": "If you would like to contact me, please fill in this form.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.send": "Send",
    "contact.sending": "Sending...",
    "contact.hint": "Fill in all fields correctly to enable the Send button.",
    "contact.thanks": "Thank you, {name}! Your message has been received.",
    "error.name.empty": "Please enter your name.",
    "error.name.short": "Your name should be at least 2 characters.",
    "error.email.empty": "Please enter your email.",
    "error.email.invalid": "Please enter a valid email, like name@example.com.",
    "error.message.empty": "Please write a message.",
    "error.message.short": "Your message needs {count} more characters.",

    "footer.timer": "You have been on this page for"
  },

  ar: {
    "meta.title": "معرض أعمال فهد",
    "meta.description": "معرض أعمال فهد التويجري، طالب علوم الحاسب في جامعة الملك فهد للبترول والمعادن: المشاريع، ومستودعات GitHub، ونموذج التواصل.",

    "nav.label": "القائمة الرئيسية",
    "nav.skip": "انتقل إلى المحتوى",
    "nav.about": "نبذة عني",
    "nav.projects": "مشاريعي",
    "nav.github": "GitHub",
    "nav.contact": "تواصل معي",
    "lang.button": "English",
    "lang.label": "التبديل إلى الإنجليزية",
    "theme.dark": "الوضع الداكن",
    "theme.light": "الوضع الفاتح",

    "hero.title": "مرحباً، أنا فهد التويجري",
    "hero.subtitle": "طالب جامعي أتعلّم تطوير مواقع الويب.",
    "hero.cta": "شاهد مشاريعي",
    "hero.imageAlt": "صورة شخصية مؤقتة",
    "greeting.morning": "صباح الخير",
    "greeting.afternoon": "نهارك سعيد",
    "greeting.evening": "مساء الخير",
    "greeting.withName": "{greet} يا {name}! أهلاً بك في معرض أعمالي.",
    "greeting.noName": "{greet}! أهلاً بك في معرض أعمالي.",
    "visit.first": "هذه زيارتك الأولى، سعيد بلقائك!",
    "visit.again": "هذه زيارتك رقم {count}، شكراً لعودتك!",
    "name.label": "بماذا تحب أن أناديك؟",
    "name.placeholder": "اسمك الأول",
    "name.save": "حفظ",
    "name.change": "تغيير الاسم",
    "name.error": "الرجاء إدخال من 2 إلى 20 حرفاً.",

    "about.title": "نبذة عني",
    "about.text": "أنا طالب علوم حاسب مهتم بتعلّم طريقة بناء المواقع. أتدرّب حالياً على HTML وCSS وJavaScript، وأطمح إلى تطوير مهاراتي ببناء المزيد من المشاريع.",
    "about.skills": "مهاراتي",
    "info.nameLabel": "الاسم:",
    "info.name": "فهد التويجري",
    "info.idLabel": "الرقم الجامعي:",
    "info.majorLabel": "التخصص:",
    "info.major": "علوم الحاسب",

    "projects.title": "مشاريعي",
    "projects.empty": "لا توجد مشاريع مطابقة. جرّب كلمة أو تصنيفاً أو مستوى آخر.",
    "level.legend": "ما مستوى خبرتك؟",
    "level.all": "عرض الكل",
    "level.beginner": "مبتدئ",
    "level.advanced": "متقدم",
    "level.message.all": "تُعرض جميع مشاريعي. اختر مستوى لترى المشاريع المناسبة لخبرتك.",
    "level.message.beginner": "مشاريع المبتدئين: مواقع بسيطة مبنية بـ HTML وCSS وJavaScript. بداية مناسبة إذا كنت جديداً على تطوير الويب.",
    "level.message.advanced": "المشاريع المتقدمة: مشاريع جماعية أكبر فيها تسجيل دخول وحجوزات وبيانات محفوظة، وتُظهر عملاً أكثر تعقيداً.",
    "search.placeholder": "ابحث في المشاريع...",
    "search.label": "البحث في المشاريع",
    "filter.all": "الكل",
    "filter.web": "ويب",
    "filter.mobile": "جوال",
    "sort.label": "الترتيب حسب",
    "sort.newest": "الأحدث أولاً",
    "sort.oldest": "الأقدم أولاً",
    "sort.name": "الاسم (أبجدياً)",
    "project.github": "عرض على GitHub",
    "project.classroom.title": "حجز القاعات الدراسية",
    "project.classroom.alt": "شاشات نظام حجز القاعات الدراسية",
    "project.classroom.text": "نظام يتيح للطلاب البحث عن القاعات الدراسية المتاحة في الجامعة وحجز القاعات غير المستخدمة حسب التاريخ والوقت.",
    "project.unibus.alt": "شاشات تطبيق UNIBus",
    "project.unibus.text": "نظام لتتبّع حافلات الجامعة يساعد الطلاب على عرض مواعيد الحافلات وحجز الرحلات وإدارة طلباتهم. يهدف التطبيق إلى جعل التنقل داخل الحرم الجامعي أسهل وأكثر تنظيماً.",
    "project.v1.title": "الموقع الشخصي – الإصدار الأول",
    "project.v1.alt": "رسم توضيحي للصفحة الأولى من الموقع الشخصي",
    "project.v1.text": "أول موقع أبنيه: صفحة واحدة متجاوبة مبنية بـ HTML وCSS فقط.",
    "project.v2.title": "الموقع التفاعلي – الإصدار الثاني",
    "project.v2.alt": "رسم توضيحي للموقع التفاعلي في الوضع الداكن",
    "project.v2.text": "الإصدار الثاني من موقعي مع JavaScript: تصفية المشاريع والبحث فيها، والوضع الداكن، والتحقق من النموذج، وGitHub API.",

    "github.title": "أحدث مستودعاتي على GitHub",
    "github.intro": "تُحمَّل هذه القائمة مباشرة من GitHub API، لذلك تبقى محدّثة دائماً.",
    "github.profile": "زيارة حسابي على GitHub",
    "repo.loading": "جارٍ تحميل المستودعات...",
    "repo.showing": "أحدث {count} مستودعات قمت بتحديثها.",
    "repo.none": "لا توجد مستودعات لعرضها حالياً.",
    "repo.noDescription": "لا يوجد وصف بعد.",
    "repo.updated": "آخر تحديث {time}",
    "repo.justNow": "الآن",
    "repo.retry": "إعادة المحاولة",
    "repo.error.offline": "يبدو أنك غير متصل بالإنترنت. يرجى التحقق من اتصالك.",
    "repo.error.timeout": "استغرق GitHub وقتاً طويلاً في الرد. يرجى المحاولة مرة أخرى.",
    "repo.error.limit": "تم الوصول إلى الحد المسموح من الطلبات في GitHub. يرجى المحاولة بعد بضع دقائق.",
    "repo.error.other": "عذراً، تعذّر تحميل المستودعات حالياً.",

    "contact.title": "تواصل معي",
    "contact.intro": "إذا رغبت في التواصل معي، يرجى تعبئة هذا النموذج.",
    "contact.name": "الاسم",
    "contact.email": "البريد الإلكتروني",
    "contact.message": "الرسالة",
    "contact.send": "إرسال",
    "contact.sending": "جارٍ الإرسال...",
    "contact.hint": "املأ جميع الحقول بشكل صحيح لتفعيل زر الإرسال.",
    "contact.thanks": "شكراً يا {name}! تم استلام رسالتك.",
    "error.name.empty": "الرجاء إدخال اسمك.",
    "error.name.short": "يجب أن يتكون الاسم من حرفين على الأقل.",
    "error.email.empty": "الرجاء إدخال بريدك الإلكتروني.",
    "error.email.invalid": "الرجاء إدخال بريد صحيح، مثل name@example.com.",
    "error.message.empty": "الرجاء كتابة رسالة.",
    "error.message.short": "الرسالة قصيرة، الأحرف المتبقية للحد الأدنى: {count}",

    "footer.timer": "مدة بقائك في الصفحة:"
  }
};

const root = document.documentElement;
let currentLanguage = root.lang === "ar" ? "ar" : "en";

// Locale used for dates and relative times. "-u-nu-latn" keeps the digits
// 0-9 in Arabic too, so numbers look the same in both languages.
function getLocale() {
  return currentLanguage === "ar" ? "ar-u-nu-latn" : "en";
}

// Returns the text for a key in the current language.
// Falls back to English, then to the key itself, so a missing
// translation never breaks the page.
function t(key, vars) {
  vars = vars || {};
  let value = translations[currentLanguage][key];
  if (value === undefined) {
    value = translations.en[key];
  }
  if (value === undefined) {
    return key;
  }
  if (typeof value === "function") {
    return value(vars);
  }
  return value.replace(/\{(\w+)\}/g, function (match, name) {
    return name in vars ? vars[name] : match;
  });
}

// Shows a translated text in an element AND remembers the key (and values),
// so the text is translated again automatically when the language changes.
function setText(element, key, vars) {
  element.dataset.i18n = key;
  if (vars) {
    element.dataset.i18nVars = JSON.stringify(vars);
  } else {
    delete element.dataset.i18nVars;
  }
  element.textContent = t(key, vars);
}

// Empties an element and stops it from being translated again.
function clearText(element) {
  delete element.dataset.i18n;
  delete element.dataset.i18nVars;
  element.textContent = "";
}


// ===== 3. Language switching =====
// Attributes that can be translated with data-i18n-<attribute>="key"
const TRANSLATED_ATTRIBUTES = ["placeholder", "alt", "aria-label", "content"];

// Other sections register a function here when their text is built with
// JavaScript (dates, greeting, repository cards...). They run after every switch.
const languageListeners = [];

function onLanguageChange(listener) {
  languageListeners.push(listener);
}

// Translates every element that has a data-i18n key on the page.
function translatePage() {
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    const vars = element.dataset.i18nVars ? JSON.parse(element.dataset.i18nVars) : undefined;
    element.textContent = t(element.dataset.i18n, vars);
  });

  TRANSLATED_ATTRIBUTES.forEach(function (attribute) {
    document.querySelectorAll("[data-i18n-" + attribute + "]").forEach(function (element) {
      element.setAttribute(attribute, t(element.getAttribute("data-i18n-" + attribute)));
    });
  });

  document.title = t("meta.title");
}

const languageButton = document.getElementById("language-toggle");

function setLanguage(language) {
  currentLanguage = language;
  root.lang = language;
  root.dir = language === "ar" ? "rtl" : "ltr";
  // the button is written in the other language, so screen readers
  // should read it with that language's voice
  languageButton.lang = language === "ar" ? "en" : "ar";

  translatePage();
  languageListeners.forEach(function (listener) {
    listener();
  });
}

languageButton.addEventListener("click", function () {
  const newLanguage = currentLanguage === "ar" ? "en" : "ar";
  storage.set("language", newLanguage);

  // keep a shared link (?lang=...) in sync with the new choice
  const url = new URL(window.location.href);
  if (url.searchParams.has("lang")) {
    url.searchParams.set("lang", newLanguage);
    history.replaceState(null, "", url);
  }

  // a short fade so the switch does not feel like a jump
  document.body.classList.add("switching-language");
  setTimeout(function () {
    setLanguage(newLanguage);
    document.body.classList.remove("switching-language");
  }, 150);
});


// ===== 4. Dark mode =====
// The small script in <head> already applied the saved theme before the page
// was drawn (so there is no white flash). Here we only handle the button.
const themeButton = document.getElementById("theme-toggle");

function updateThemeButton() {
  const isDark = root.getAttribute("data-theme") === "dark";
  setText(themeButton, isDark ? "theme.light" : "theme.dark");
  themeButton.setAttribute("aria-pressed", isDark);
}

themeButton.addEventListener("click", function () {
  const newTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", newTheme);
  storage.set("theme", newTheme);
  updateThemeButton();
});

updateThemeButton();


// ===== 5. Greeting and visitor name =====
const greeting = document.getElementById("greeting");
const nameForm = document.getElementById("name-form");
const nameInput = document.getElementById("visitor-name");
const visitorNameError = document.getElementById("visitor-name-error");
const changeNameButton = document.getElementById("change-name");
const contactNameInput = document.getElementById("name");

// letters (English or Arabic) and spaces only, 2 to 20 characters
const VISITOR_NAME_PATTERN = /^[\p{L} ]{2,20}$/u;

// "greeting.morning", "greeting.afternoon", or "greeting.evening" based on the hour
function getTimeGreetingKey() {
  const hour = new Date().getHours();
  if (hour < 12) {
    return "greeting.morning";
  } else if (hour < 18) {
    return "greeting.afternoon";
  }
  return "greeting.evening";
}

// Shows the greeting. If a name is saved, the form is hidden
// and a "Change name" button is shown instead.
function showGreeting() {
  const savedName = storage.get("visitorName");
  const greet = t(getTimeGreetingKey());

  if (savedName) {
    greeting.textContent = t("greeting.withName", { greet: greet, name: savedName });
  } else {
    greeting.textContent = t("greeting.noName", { greet: greet });
  }
  nameForm.hidden = Boolean(savedName);
  changeNameButton.hidden = !savedName;
}

nameForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = nameInput.value.trim();

  if (!VISITOR_NAME_PATTERN.test(name)) {
    setText(visitorNameError, "name.error");
    return;
  }

  // also fill the name in the contact form, but only if the visitor
  // has not typed a different name there
  const oldName = storage.get("visitorName") || "";
  if (contactNameInput.value === "" || contactNameInput.value === oldName) {
    contactNameInput.value = name;
  }

  clearText(visitorNameError);
  storage.set("visitorName", name);
  showGreeting();
});

changeNameButton.addEventListener("click", function () {
  nameInput.value = storage.get("visitorName") || "";
  nameForm.hidden = false;
  changeNameButton.hidden = true;
  nameInput.focus();
});

onLanguageChange(showGreeting);
showGreeting();


// ===== 6. Visit counter =====
const visitMessage = document.getElementById("visit-message");
const visitCount = Number(storage.get("visitCount") || 0) + 1;
storage.set("visitCount", visitCount);

if (visitCount === 1) {
  setText(visitMessage, "visit.first");
} else {
  setText(visitMessage, "visit.again", { count: visitCount });
}


// ===== 7. Projects: level, category, search, and sort =====
const projectList = document.querySelector(".project-list");
const projectCards = document.querySelectorAll(".project-card");
const searchInput = document.getElementById("project-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortSelect = document.getElementById("project-sort");
const levelRadios = document.querySelectorAll('input[name="level"]');
const levelMessage = document.getElementById("level-message");
const noResults = document.getElementById("no-results");

let currentFilter = "all";
let currentLevel = "all";

// Writes each card's date ("September 2026" / "سبتمبر 2026") from its data-date.
function showProjectDates() {
  const formatter = new Intl.DateTimeFormat(getLocale(), { month: "long", year: "numeric" });

  projectCards.forEach(function (card) {
    const parts = card.dataset.date.split("-");
    const date = new Date(Number(parts[0]), Number(parts[1]) - 1, 1);
    card.querySelector(".project-date").textContent = formatter.format(date);
  });
}

// Puts the cards in a new order (newest, oldest, or by name)
// by moving each card to the end of the list in the sorted order.
function sortProjects() {
  const sortBy = sortSelect.value;
  const cards = Array.from(projectCards);

  cards.sort(function (a, b) {
    const nameA = a.querySelector("h3").textContent;
    const nameB = b.querySelector("h3").textContent;
    // names are compared with the rules of the current language
    const nameCompare = nameA.localeCompare(nameB, getLocale());

    if (sortBy === "name") {
      return nameCompare;
    }

    // dates are written as "YYYY-MM", so comparing them as text works
    const dateCompare = a.dataset.date.localeCompare(b.dataset.date);

    // if two projects have the same date, sort them by name
    if (dateCompare === 0) {
      return nameCompare;
    }

    return sortBy === "newest" ? -dateCompare : dateCompare;
  });

  cards.forEach(function (card) {
    projectList.appendChild(card);
  });
}

// Sorts the cards, then shows only the ones that pass all three checks.
// The search looks at the text in the current language.
function updateProjects() {
  const searchText = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  sortProjects();

  projectCards.forEach(function (card) {
    const matchesFilter = currentFilter === "all" || card.dataset.category === currentFilter;
    const matchesLevel = currentLevel === "all" || card.dataset.level === currentLevel;
    const matchesSearch = card.textContent.toLowerCase().includes(searchText);
    const show = matchesFilter && matchesLevel && matchesSearch;

    card.hidden = !show;
    if (show) {
      visibleCount++;
    }
  });

  noResults.hidden = visibleCount > 0;
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (otherButton) {
      otherButton.classList.remove("active");
      otherButton.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    currentFilter = button.dataset.filter;
    updateProjects();
  });
});

// When the visitor picks a level, change the message and the visible projects.
levelRadios.forEach(function (radio) {
  radio.addEventListener("change", function () {
    currentLevel = radio.value;
    setText(levelMessage, "level.message." + currentLevel);
    levelMessage.className = "level-message " + currentLevel;
    updateProjects();
  });
});

searchInput.addEventListener("input", updateProjects);
sortSelect.addEventListener("change", updateProjects);

// after a language switch: new date text, and the name order may change
onLanguageChange(function () {
  showProjectDates();
  updateProjects();
});

setText(levelMessage, "level.message.all");
showProjectDates();
updateProjects();


// ===== 8. GitHub repositories (GitHub REST API) =====
// Steps: 1) use the saved copy if it is fresh, 2) otherwise fetch from GitHub
// with a time limit, 3) show the repositories, or a clear error with "Try again".
const GITHUB_USER = "TWFHD";
const REPOS_URL = "https://api.github.com/users/" + GITHUB_USER + "/repos?sort=updated&per_page=10";
const REPOS_CACHE_KEY = "githubRepos";
const CACHE_MINUTES = 10;      // GitHub allows only 60 requests per hour without login
const REQUEST_TIMEOUT = 8000;  // stop waiting after 8 seconds
const MAX_REPOS = 6;

const repoList = document.getElementById("repo-list");
const repoStatus = document.getElementById("repo-status");
const repoRetry = document.getElementById("repo-retry");

// the repositories that are on screen, kept so the cards can be
// rebuilt in the other language without asking GitHub again
let shownRepos = [];

// returns the saved repositories if they are newer than CACHE_MINUTES, otherwise null
function getCachedRepos() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(REPOS_CACHE_KEY));
    if (saved && Date.now() - saved.time < CACHE_MINUTES * 60 * 1000) {
      return saved.repos;
    }
  } catch (error) {
    // storage blocked or saved data broken: just load from GitHub
  }
  return null;
}

function saveReposToCache(repos) {
  try {
    sessionStorage.setItem(REPOS_CACHE_KEY, JSON.stringify({ time: Date.now(), repos: repos }));
  } catch (error) {
    // storage blocked: the page still works without the cache
  }
}

// "3 days ago" / "قبل 3 أيام", using the browser's built-in formatter
function timeAgo(dateText) {
  const seconds = (new Date(dateText) - Date.now()) / 1000;
  const units = [["year", 31536000], ["month", 2592000], ["day", 86400], ["hour", 3600], ["minute", 60]];
  const formatter = new Intl.RelativeTimeFormat(getLocale(), { numeric: "auto" });

  for (const [unit, unitSeconds] of units) {
    if (Math.abs(seconds) >= unitSeconds) {
      return formatter.format(Math.round(seconds / unitSeconds), unit);
    }
  }
  return t("repo.justNow");
}

// builds one repository card (textContent is used so the data is never treated as HTML)
function createRepoItem(repo) {
  const item = document.createElement("li");

  const link = document.createElement("a");
  link.href = repo.html_url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = repo.name;
  // repository names are always English: without this, the Arabic page
  // would reorder "202370250-Fahad-assignment3" into a wrong order
  link.dir = "ltr";

  // descriptions on GitHub are written in English, so they keep
  // the left-to-right direction on the Arabic page
  const description = document.createElement("p");
  description.className = "repo-description";
  if (repo.description) {
    description.textContent = repo.description;
    description.dir = "auto";
  } else {
    description.textContent = t("repo.noDescription");
  }

  const details = [];
  if (repo.language) {
    details.push(repo.language);
  }
  details.push("★ " + repo.stargazers_count);
  details.push(t("repo.updated", { time: timeAgo(repo.pushed_at) }));

  const meta = document.createElement("p");
  meta.className = "repo-meta";
  meta.textContent = details.join("  •  ");

  item.append(link, description, meta);
  return item;
}

function renderRepoCards() {
  repoList.innerHTML = "";
  shownRepos.forEach(function (repo) {
    repoList.appendChild(createRepoItem(repo));
  });
}

function showRepos(repos) {
  // forks are other people's projects, so they are not shown
  shownRepos = repos.filter(function (repo) {
    return !repo.fork;
  }).slice(0, MAX_REPOS);

  if (shownRepos.length === 0) {
    setText(repoStatus, "repo.none");
  } else {
    setText(repoStatus, "repo.showing", { count: shownRepos.length });
  }
  renderRepoCards();
}

// picks a helpful message key for each kind of problem
function getErrorKey(error) {
  if (!navigator.onLine) {
    return "repo.error.offline";
  }
  if (error.name === "AbortError") {
    return "repo.error.timeout";
  }
  if (error.status === 403 || error.status === 429) {
    return "repo.error.limit";
  }
  return "repo.error.other";
}

async function loadRepos() {
  repoRetry.hidden = true;
  repoStatus.classList.remove("error");

  const cached = getCachedRepos();
  if (cached) {
    showRepos(cached);
    return;
  }

  setText(repoStatus, "repo.loading");

  // AbortController cancels the request if it takes longer than REQUEST_TIMEOUT
  const controller = new AbortController();
  const timer = setTimeout(function () {
    controller.abort();
  }, REQUEST_TIMEOUT);

  try {
    const response = await fetch(REPOS_URL, { signal: controller.signal });
    if (!response.ok) {
      const error = new Error("GitHub request failed");
      error.status = response.status;
      throw error;
    }

    const repos = await response.json();
    saveReposToCache(repos);
    showRepos(repos);
  } catch (error) {
    showRepos([]);
    setText(repoStatus, getErrorKey(error));
    repoStatus.classList.add("error");
    repoRetry.hidden = false;
  } finally {
    clearTimeout(timer);
  }
}

repoRetry.addEventListener("click", loadRepos);
// the status line is translated by its key; the cards are rebuilt here
onLanguageChange(renderRepoCards);
loadRepos();


// ===== 9. Contact form validation =====
// 1. Each field has its own rule that returns an error key (null = valid).
// 2. A field shows its error only after the visitor leaves it (or presses Send).
// 3. The Send button stays disabled until every field is valid.
// 4. On submit, the form is checked again, then a "Sending..." step is shown.
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");
const formHint = document.getElementById("form-hint");
const sendButton = document.getElementById("send-button");
const messageInput = document.getElementById("message");
const messageCount = document.getElementById("message-count");

const MESSAGE_MIN = 10;
const MESSAGE_MAX = 500;
const SENDING_DELAY = 1000;

// a simple email pattern: something@something.something (at least 2 letters at the end)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// each rule returns null when the value is valid, or { key, vars } for the error text
const formRules = {
  name: function (value) {
    if (value === "") return { key: "error.name.empty" };
    if (value.length < 2) return { key: "error.name.short" };
    return null;
  },
  email: function (value) {
    if (value === "") return { key: "error.email.empty" };
    if (!EMAIL_PATTERN.test(value)) return { key: "error.email.invalid" };
    return null;
  },
  message: function (value) {
    if (value === "") return { key: "error.message.empty" };
    if (value.length < MESSAGE_MIN) {
      return { key: "error.message.short", vars: { count: MESSAGE_MIN - value.length } };
    }
    return null;
  }
};
const fieldNames = Object.keys(formRules);

// remembers which fields the visitor has already left, so errors
// are not shown while they are still typing for the first time
const touchedFields = {};

// checks one field and (if it was touched) shows or clears its error
function checkField(fieldName) {
  const input = document.getElementById(fieldName);
  const errorBox = document.getElementById(fieldName + "-error");
  const problem = formRules[fieldName](input.value.trim());

  if (touchedFields[fieldName]) {
    if (problem) {
      setText(errorBox, problem.key, problem.vars);
    } else {
      clearText(errorBox);
    }
    input.setAttribute("aria-invalid", problem !== null);
  }
  return problem === null;
}

// checks all fields and turns the Send button on or off
function updateFormState() {
  let allValid = true;
  fieldNames.forEach(function (fieldName) {
    if (!checkField(fieldName)) {
      allValid = false;
    }
  });

  sendButton.disabled = !allValid;
  formHint.hidden = allValid;
  return allValid;
}

function updateMessageCount() {
  const length = messageInput.value.length;
  messageCount.textContent = length + " / " + MESSAGE_MAX;
  messageCount.classList.toggle("near-limit", length > MESSAGE_MAX - 50);
}

// clears the form but keeps the saved visitor name
function resetContactForm() {
  contactForm.reset();
  fieldNames.forEach(function (fieldName) {
    touchedFields[fieldName] = false;
    document.getElementById(fieldName).removeAttribute("aria-invalid");
    clearText(document.getElementById(fieldName + "-error"));
  });
  contactNameInput.value = storage.get("visitorName") || "";
  updateMessageCount();
  updateFormState();
}

fieldNames.forEach(function (fieldName) {
  const input = document.getElementById(fieldName);

  input.addEventListener("input", function () {
    formMessage.classList.remove("show");
    if (fieldName === "message") {
      updateMessageCount();
    }
    updateFormState();
  });

  input.addEventListener("blur", function () {
    touchedFields[fieldName] = true;
    updateFormState();
  });
});

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // show every error, then check again before sending
  fieldNames.forEach(function (fieldName) {
    touchedFields[fieldName] = true;
  });
  if (!updateFormState()) {
    return;
  }

  const name = contactNameInput.value.trim();

  // simulate sending (there is no real server)
  sendButton.disabled = true;
  setText(sendButton, "contact.sending");

  setTimeout(function () {
    setText(formMessage, "contact.thanks", { name: name });
    formMessage.classList.add("show");
    setText(sendButton, "contact.send");
    resetContactForm();
  }, SENDING_DELAY);
});

resetContactForm();


// ===== 10. Footer: year and time-on-site timer =====
document.getElementById("year").textContent = new Date().getFullYear();

// Counts only the time the visitor is really looking at the page:
// the timer pauses when the tab is hidden and continues when it comes back.
const timerDisplay = document.getElementById("time-on-site");
let savedSeconds = 0;          // time collected before the last pause
let startTime = Date.now();    // when the current visible period started (null = paused)

// turns a number of seconds into "MM:SS" or "H:MM:SS"
function formatTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");

  if (hours > 0) {
    return hours + ":" + mm + ":" + ss;
  }
  return mm + ":" + ss;
}

function getSecondsOnPage() {
  if (startTime === null) {
    return savedSeconds;
  }
  return savedSeconds + Math.floor((Date.now() - startTime) / 1000);
}

document.addEventListener("visibilitychange", function () {
  if (document.hidden) {
    savedSeconds = getSecondsOnPage();
    startTime = null;
  } else {
    startTime = Date.now();
  }
});

// Date.now() is used instead of adding 1 every second,
// because setInterval can run late and the time would drift.
setInterval(function () {
  timerDisplay.textContent = formatTime(getSecondsOnPage());
}, 1000);


// ===== 11. Fade-in on scroll =====
// IntersectionObserver tells us when a section enters the screen,
// which is lighter than running code on every scroll event.
const fadeSections = document.querySelectorAll(".fade-in");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // each section only needs to fade in once
      }
    });
  }, { threshold: 0.15 });

  fadeSections.forEach(function (section) {
    observer.observe(section);
  });
} else {
  // very old browsers: just show everything
  fadeSections.forEach(function (section) {
    section.classList.add("visible");
  });
}


// ===== Start in the language chosen in <head> =====
// Runs last, after every section above has registered its listener.
// For English nothing needs to change, because the HTML is already English.
if (currentLanguage !== "en") {
  setLanguage(currentLanguage);
} else {
  languageButton.lang = "ar";
}
