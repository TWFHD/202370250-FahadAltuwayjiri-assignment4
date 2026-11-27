# Technical Documentation – Assignment 4

## Contents

1. [Overview](#1-overview)
2. [Architecture](#2-architecture)
3. [Internationalization: Arabic / English](#3-internationalization-arabic--english)
4. [API Integration – GitHub](#4-api-integration--github)
5. [Complex Logic](#5-complex-logic)
6. [State Management](#6-state-management)
7. [Styling, Dark Mode, and Right-to-Left](#7-styling-dark-mode-and-right-to-left)
8. [Performance](#8-performance)
9. [Compatibility and Accessibility](#9-compatibility-and-accessibility)
10. [Testing](#10-testing)
11. [Limitations and Future Work](#11-limitations-and-future-work)

---

## 1. Overview

A one-page, bilingual portfolio website made with HTML, CSS, and JavaScript, without frameworks or libraries. It runs fully in the browser and is hosted on GitHub Pages; the only external service is the GitHub REST API.

| Part | Technology |
|------|-----------|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, logical properties, Flexbox, Grid, media queries) |
| Behaviour | JavaScript (ES2018+), one file loaded with `defer` |
| Data | GitHub REST API, `localStorage`, `sessionStorage` |
| Hosting | GitHub Pages (`main` branch, root folder) |

### What changed from Assignment 3

| Area | Assignment 3 | Assignment 4 |
|------|--------------|--------------|
| Language | English only | English and Arabic, switchable, saved, shareable with `?lang=` |
| Layout direction | Left to right only | Right to left in Arabic, using CSS logical properties |
| Texts in JavaScript | Written directly in the code | Looked up by key with `t()` from one translations object |
| Project dates | Written in the HTML | Created from `data-date` with `Intl.DateTimeFormat` in the current language |
| Form errors | Rules returned message text | Rules return a translation key, so errors can change language while shown |
| Accessibility | – | Skip-to-content link; `lang`/`dir` set on `<html>`; button language marked for screen readers |
| Deployment | Repository only | Live on GitHub Pages |

---

## 2. Architecture

### Files

| File | Purpose |
|------|---------|
| `index.html` | Content and sections. Every visible text has a `data-i18n` key. A small inline script in `<head>` sets the theme, the language, and the direction before the page is drawn. |
| `css/styles.css` | 11 numbered sections: colors, base, header, hero, about, projects, GitHub, forms, footer, animations, responsive. |
| `js/script.js` | 11 numbered sections (listed at the top of the file). |
| `assets/images/` | `classroom-reservation.webp`, `unibus-project.webp`, `portfolio-v1.svg`, `portfolio-v2.svg`, `profile-placeholder.svg`, `favicon.svg`. |

### Page sections

1. **Header:** logo link, navigation, language button, theme button
2. **Hero:** greeting, visit message, visitor name form
3. **About Me:** skills and student information
4. **My Projects:** level picker, search, category buttons, sort menu, project cards
5. **GitHub:** repository cards from the API
6. **Contact Me:** validated form
7. **Footer:** year and time-on-site timer

### Script loading order

```
<head>
  inline script → adds the "js" class
                → applies the saved or system theme
                → chooses the language and sets <html lang dir>        (runs before first paint)
  script.js     → loaded with defer, runs after the HTML is parsed
                → each section sets up its feature
                → last line: if the language is not English, setLanguage() translates the page
```

### `script.js` sections

| # | Section | Main functions |
|---|---------|----------------|
| 1 | Safe storage helper | `storage.get()`, `storage.set()` |
| 2 | Translations | `translations` object, `t()`, `setText()`, `clearText()`, `toOrdinal()` |
| 3 | Language switching | `translatePage()`, `setLanguage()`, `onLanguageChange()` |
| 4 | Dark mode | `updateThemeButton()` |
| 5 | Greeting and visitor name | `getTimeGreetingKey()`, `showGreeting()` |
| 6 | Visit counter | – |
| 7 | Projects | `showProjectDates()`, `sortProjects()`, `updateProjects()` |
| 8 | GitHub repositories | `loadRepos()`, `getCachedRepos()`, `showRepos()`, `renderRepoCards()`, `createRepoItem()`, `timeAgo()`, `getErrorKey()` |
| 9 | Contact form | `checkField()`, `updateFormState()`, `updateMessageCount()`, `resetContactForm()` |
| 10 | Footer and timer | `formatTime()`, `getSecondsOnPage()` |
| 11 | Fade-in on scroll | `IntersectionObserver` callback |

---

## 3. Internationalization: Arabic / English

This is the main new feature of Assignment 4. The goal: **every text** on the page can be shown in English or Arabic, the layout follows the reading direction, and switching is instant (no page reload).

### 3.1 Choosing the language (before the page is drawn)

The inline script in `<head>` decides the language in this order:

```
1. ?lang=ar or ?lang=en in the link     → lets me share a link in a specific language
2. the saved choice (localStorage "language")
3. the browser language (navigator.language)
4. anything else → English
```

It then sets `<html lang="ar" dir="rtl">` (or `lang="en" dir="ltr"`). Because this happens before the first paint, the page never appears in the wrong direction and then jumps.

### 3.2 Static text: `data-i18n` attributes

Each text in the HTML has a key. The English text stays in the HTML, so the page still reads correctly without JavaScript:

```html
<h2 data-i18n="about.title">About Me</h2>
<input data-i18n-placeholder="search.placeholder" placeholder="Search projects...">
<img data-i18n-alt="hero.imageAlt" alt="Profile placeholder" ...>
```

Supported attributes: `data-i18n` (text), `data-i18n-placeholder`, `data-i18n-alt`, `data-i18n-aria-label`, and `data-i18n-content` (for the `<meta name="description">`).

Text that mixes bold labels and values is split into separate elements, so each part has its own key:

```html
<p><strong data-i18n="info.nameLabel">Name:</strong> <span data-i18n="info.name">Fahad Altuwayjiri</span></p>
```

### 3.3 The translations object and `t()`

All texts are in one object in `script.js`, grouped by section:

```js
const translations = {
  en: { "about.title": "About Me", "repo.showing": "Showing my {count} most recently updated repositories.", ... },
  ar: { "about.title": "نبذة عني",  "repo.showing": "أحدث {count} مستودعات قمت بتحديثها.", ... }
};
```

`t(key, vars)` returns the text in the current language:

1. Looks up the key in the current language.
2. If it is missing, uses the English text; if that is missing too, returns the key itself. **A missing translation never breaks the page.**
3. Replaces placeholders such as `{count}` or `{name}` with values.
4. If the value is a **function**, calls it. This is used for English ordinals ("your **3rd** visit"), which need logic, while Arabic uses a simple template ("زيارتك رقم 3").

### 3.4 Dynamic text: `setText()` remembers the key

Texts created by JavaScript (form errors, GitHub status, level message, button text) are shown with `setText(element, key, vars)`. It stores the key and values on the element:

```html
<p id="message-error" data-i18n="error.message.short" data-i18n-vars='{"count":8}'>Your message needs 8 more characters.</p>
```

So when the language changes, `translatePage()` re-translates these elements **with the same values**, exactly like static text. Example: an email error that is visible while the visitor switches to Arabic changes to Arabic immediately. `clearText()` empties an element and removes its key.

### 3.5 Text that needs rebuilding: language listeners

Some content is calculated, not just looked up, so translating the text again is not enough. Each section registers a function with `onLanguageChange()`:

| Section | Rebuilt on language change |
|---------|----------------------------|
| Greeting | `showGreeting()`: time-of-day greeting + saved name |
| Projects | `showProjectDates()` and `updateProjects()`: new date text, and the name order may change |
| GitHub | `renderRepoCards()`: "Updated 3 days ago" → "آخر تحديث قبل 3 أيام" (from the data already in memory, with **no new API request**) |

### 3.6 Switching: `setLanguage()`

```
click the language button
 ├─ save the new language
 ├─ if the link has ?lang=, update it (history.replaceState), so a copied link matches the page
 ├─ add a short fade (150 ms)
 └─ setLanguage(lang)
      ├─ <html lang> and dir
      ├─ the button's own lang (it shows the other language's name)
      ├─ translatePage(): all [data-i18n] texts + attributes + document.title
      └─ run every language listener
```

### 3.7 Dates, times, and numbers

- Project dates are stored once as `data-date="2026-09"` and formatted with `Intl.DateTimeFormat`, giving *September 2026* or *سبتمبر 2026*.
- "Updated … ago" uses `Intl.RelativeTimeFormat`, giving *3 days ago* or *قبل 3 أيام*.
- The Arabic locale is `ar-u-nu-latn`. The `nu-latn` part keeps the digits 0–9, so numbers look the same in both languages and match the timer and counters.
- Sorting by name uses `localeCompare(other, locale)`, so names follow the rules of the current language.

### 3.8 Mixed-direction text (BiDi)

When English text appears inside Arabic, the browser can reorder its parts. The following always stay left to right:

| Element | Fix |
|---------|-----|
| Repository names (`202370250-FahadAltuwayjiri-assignment3`) | `link.dir = "ltr"`. Without it, the parts of the name were shown in the wrong order (found during testing). |
| Repository descriptions from GitHub | `dir="auto"`: the direction follows the text itself |
| Email field | `dir="ltr"` |
| Name, search, and message fields | `dir="auto"`: right to left when the visitor types Arabic |
| Timer `05:30` and counter `37 / 500` | `direction: ltr` / `dir="ltr"`, so they never become `30:05` |
| Skills list (Python, Java, …) | `dir="ltr"` |

---

## 4. API Integration – GitHub

**Endpoint:** `GET https://api.github.com/users/TWFHD/repos?sort=updated&per_page=10`
No API key is needed. GitHub allows **60 requests per hour** per IP address without login.

### Flow of `loadRepos()`

```
loadRepos()
 ├─ cache in sessionStorage is younger than 10 minutes?
 │    └─ yes → showRepos(cached) → done (no request)
 ├─ show "Loading repositories..."
 ├─ start an 8-second timer that calls controller.abort()
 ├─ try
 │    ├─ response = await fetch(url, { signal })
 │    ├─ if !response.ok → throw an error with response.status
 │    ├─ repos = await response.json()
 │    ├─ save { time, repos } in sessionStorage
 │    └─ showRepos(repos)
 ├─ catch → clear the cards, show the message for getErrorKey(error), show "Try again"
 └─ finally → clearTimeout(timer)
```

### Displaying the data

- Forks are removed (`!repo.fork`) and at most 6 repositories are shown. They are kept in `shownRepos`, so the cards can be rebuilt in the other language without a new request.
- Each card shows the name (link), description (or "No description yet."), language, stars, and "Updated … ago".
- All API values are inserted with `textContent`, never `innerHTML`, so text from the API cannot run as HTML or script.
- Links that open in a new tab use `rel="noopener"`.

### Error handling

| Situation | How it is detected | Message key |
|-----------|--------------------|-------------|
| No internet | `navigator.onLine === false` | `repo.error.offline` |
| Slow response (> 8 s) | `error.name === "AbortError"` | `repo.error.timeout` |
| Rate limit | status `403` or `429` | `repo.error.limit` |
| Anything else | other errors | `repo.error.other` |

In every error case a **Try again** button appears and calls `loadRepos()` again. The status line uses `aria-live="polite"`, so screen readers announce changes. Error messages are available in both languages.

---

## 5. Complex Logic

### 5.1 Projects: level + category + search + sort

Each project card stores its data in attributes:

```html
<article class="project-card" data-category="web" data-level="advanced" data-date="2026-09">
```

`updateProjects()` runs whenever any control changes (and after a language switch):

1. **Sort:** `sortProjects()` copies the cards into an array (`Array.from`), sorts it, and appends each card again in the new order (`appendChild` moves an existing element instead of copying it).
   - *Newest / Oldest*: compares `data-date`. Because the format is `YYYY-MM`, comparing the text gives the correct date order.
   - Projects with the **same date** are sorted by name.
   - *Name*: compares the `<h3>` text in the current language.
2. **Filter:** a card is visible only if **all three** checks pass:
   ```js
   const show = matchesFilter && matchesLevel && matchesSearch;
   ```
   The search compares with the card's text, so it searches in the language currently shown.
3. **Empty state:** visible cards are counted; if the count is 0, a "No projects found" message is shown.

### 5.2 Content based on the visitor's choice

A radio group asks "What is your experience level?". The message key is built from the chosen value, so no `if/else` chain is needed:

```js
setText(levelMessage, "level.message." + currentLevel);   // all / beginner / advanced
levelMessage.className = "level-message " + currentLevel;  // changes the border color
```

### 5.3 Contact form validation

Rules are kept in one object. Each rule returns `null` when the value is valid, or the **key** of the error (with values):

```js
message: function (value) {
  if (value === "") return { key: "error.message.empty" };
  if (value.length < MESSAGE_MIN) return { key: "error.message.short", vars: { count: MESSAGE_MIN - value.length } };
  return null;
}
```

| Field | Rules |
|-------|-------|
| Name | required, at least 2 characters |
| Email | required, must match `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` |
| Message | required, 10–500 characters (`maxlength="500"` in HTML) |

Step by step:

1. While the visitor types in a field **for the first time**, no error is shown.
2. When they leave the field (`blur`), it is marked as *touched* and its error is shown; from then on, the error updates on every key press.
3. After every change, `updateFormState()` checks all fields. **Send** is enabled only when all are valid, and a hint explains why it is disabled.
4. On submit, all fields are marked as touched and checked again.
5. The button shows "Sending..." for 1 second (simulated). Then a thank-you message appears, and the form is reset, keeping the saved visitor name.

The message counter (`37 / 500`) turns red in the last 50 characters. Invalid fields get `aria-invalid="true"` (red border), and each field is linked to its error with `aria-describedby`.

Email examples: `name@example.com` ✓, `sara@kfupm.edu.sa` ✓, `a@b` ✗, `a@b.c` ✗, `a@.com` ✗, `a b@c.com` ✗.

### 5.4 Visitor name check

`/^[\p{L} ]{2,20}$/u`: `\p{L}` matches a letter in **any language**, so English and Arabic names are accepted, while digits and symbols are rejected. When the name changes, the contact form's name field is updated only if it is empty or still has the old saved name.

### 5.5 Time-on-site timer

The timer counts only the time the page is **visible**:

```
savedSeconds  = time collected before the last pause
startTime     = when the current visible period started (null while paused)
seconds now   = savedSeconds + (Date.now() - startTime) / 1000
```

- `visibilitychange`: when the tab is hidden, the time so far is saved and `startTime = null`; when it is visible again, `startTime = Date.now()`.
- The display updates every second, but the value is always calculated from `Date.now()`. Adding 1 each second would drift, because timers can run late.
- `formatTime()` shows `MM:SS`, or `H:MM:SS` after one hour.

### 5.6 Visit counter and ordinals

`toOrdinal()` handles English ordinals including 11th, 12th, and 13th: 1st, 2nd, 3rd, 4th, 11th, 21st, 22nd, 111th. In Arabic the number is shown as "زيارتك رقم 3", which needs no ordinal rules.

---

## 6. State Management

| Key | Storage | Value | Used for |
|-----|---------|-------|----------|
| `language` | `localStorage` | `"en"` / `"ar"` | Language choice |
| `theme` | `localStorage` | `"light"` / `"dark"` | Theme choice |
| `visitorName` | `localStorage` | e.g. `"Sara"` | Greeting and contact form |
| `visitCount` | `localStorage` | number as text | Visit message |
| `githubRepos` | `sessionStorage` | `{ time, repos }` as JSON | 10-minute API cache |

- `localStorage` keeps data after the browser is closed; `sessionStorage` is cleared when the tab is closed, which suits a short cache.
- Storage only saves text, so `visitCount` is converted with `Number()` before adding 1 (otherwise `"1" + 1` would give `"11"`), and the cache uses `JSON.stringify` / `JSON.parse`.
- **Safe storage helper:** some browsers block storage (private mode, strict privacy settings) and throw an error. All storage access is wrapped in `try/catch`, so the site still works and only forgets the choices.
- Page state that does not need saving (current language, filter, level, touched fields, shown repositories, timer) is kept in normal variables.

---

## 7. Styling, Dark Mode, and Right-to-Left

### Dark mode

All colors are **CSS custom properties**. Dark mode only redefines the variables, so no rule is written twice:

```css
:root               { --bg: #ffffff; --primary: #2f5da8; ... }
[data-theme="dark"] { --bg: #121826; --primary: #8db4ff; ... }
```

The inline script in `<head>` applies the saved theme, or the device setting (`prefers-color-scheme: dark`) if nothing is saved, before the page is drawn, so there is no white flash. `color-scheme` is set for each theme, so form controls and scrollbars match.

### Right-to-left with logical properties

Instead of writing a second set of rules for Arabic, the CSS uses **logical properties**, which mean "start" and "end" instead of "left" and "right":

| Instead of | Used | In English | In Arabic |
|-----------|------|-----------|-----------|
| `border-left` | `border-inline-start` | left border | right border |
| `margin-left` | `margin-inline-start` | left margin | right margin |
| `margin-left/right: auto` | `margin-inline: auto` | centered | centered |
| `text-align: left` | `text-align: start` | left | right |
| `left: 10px` | `inset-inline-start: 10px` | left | right |

Flexbox and Grid also follow `dir` automatically, so the navigation, buttons, and cards flip without extra code. **The CSS has no `left` or `right` values at all.**

### Arabic typography

```css
body:lang(ar) {
  font-family: "Segoe UI", Tahoma, "Geeza Pro", "Noto Sans Arabic", Arial, sans-serif;
  line-height: 1.8;
}
```

These fonts come with Windows, macOS/iOS, and Android, so nothing is downloaded. The taller line height leaves space for Arabic dots and marks.

The fade-in animation only hides sections when the `js` class exists on `<html>`, so if JavaScript fails, all content is still visible.

---

## 8. Performance

### Optimizations

| Optimization | Detail |
|--------------|--------|
| Image compression | Project images rebuilt as 960×600 WebP: **576 KB → 46 KB (−92 %)**. |
| Lazy loading | Project images use `loading="lazy"`. |
| No layout shift | All images have `width` and `height`. |
| Deferred script | `script.js` uses `defer`, so it does not block the page from being drawn. |
| Preconnect | `<link rel="preconnect" href="https://api.github.com">` starts the connection early. |
| API cache | Repositories are cached for 10 minutes in `sessionStorage`. Switching language reuses the data in memory, with no new request. |
| Request timeout | `AbortController` stops a slow request after 8 seconds. |
| Efficient scroll animation | `IntersectionObserver` instead of a `scroll` listener; each section is unobserved after it appears. |
| No extra downloads for Arabic | System fonts; the translations are plain text inside `script.js` (no extra file or request). |
| No libraries | No frameworks or external scripts. |

### Lighthouse results

| Version | Device | Performance | Accessibility | Best Practices | SEO |
|---------|--------|:-----------:|:-------------:|:--------------:|:---:|
| Assignment 3 (local) | Mobile | 100 | 100 | 100 | 100 |
| Assignment 3 (local) | Desktop | 100 | 100 | 100 | 100 |
| Assignment 4 (live, first run) | Mobile | 100 | 100 | 100 | 91 |
| Assignment 4 (live, first run) | Desktop | 100 | 100 | 100 | 91 |
| **Assignment 4 (live, final)** | **Mobile** | **100** | **100** | **100** | **100** |
| **Assignment 4 (live, final)** | **Desktop** | **100** | **100** | **100** | **100** |

The first run on the live site lost SEO points because the language links in `<head>` (`<link rel="alternate" hreflang="...">`) used relative addresses such as `?lang=ar`; search engines need full URLs there. They now use the full GitHub Pages address, and an `x-default` link was added for visitors whose language is neither English nor Arabic. After this fix the live site scores 100 in all four categories on mobile and desktop.

---

## 9. Compatibility and Accessibility

### Browsers

The site uses standard features supported by current versions of **Chrome, Edge, Firefox, and Safari** (desktop and mobile): `fetch`, `async/await`, `AbortController`, `IntersectionObserver`, `Intl.DateTimeFormat`, `Intl.RelativeTimeFormat`, `URLSearchParams`, Unicode regular expressions (`\p{L}`), CSS Grid, Flexbox, custom properties, and logical properties.

Fallbacks:
- No `IntersectionObserver` → sections are shown immediately.
- Blocked storage → features work without remembering choices.
- No JavaScript → all content is visible in English (only interactive features are missing).
- Missing translation → the English text is shown.

### Responsive design

- Breakpoint at **700px**: navigation and hero stack vertically, project cards use one column, category buttons fill the width.
- Repository cards use `repeat(auto-fill, minmax(280px, 1fr))`, so the number of columns adapts to the screen.
- Tested at 375px width in both languages with no horizontal scrolling.

### Accessibility

- `<html lang>` always matches the language, so screen readers use the correct voice and pronunciation. The language button has its own `lang` because it is written in the other language.
- **Skip to content** link, shown when a keyboard user presses Tab.
- Labels for every input; the level choice uses a `fieldset` and `legend`.
- `aria-pressed` on toggle buttons, `aria-invalid` and `aria-describedby` on form fields, `aria-live` on changing messages, and translated `aria-label`s.
- Visible focus outline (`:focus-visible`) and keyboard-friendly native controls.
- `prefers-reduced-motion` turns off animations.
- Correct heading order (one `<h1>`) and translated alt text on all images.

---

## 10. Testing

Tests were done in the browser in both languages, in light and dark mode, at desktop and mobile (375px) widths, locally and on the live GitHub Pages site. The console showed no errors.

### Language feature (new)

| # | Test | Expected result | Result |
|---|------|-----------------|--------|
| 1 | Open `?lang=ar` | Arabic text, `dir="rtl"`, title "معرض أعمال فهد" | ✅ |
| 2 | Click **English**, then **العربية** | Whole page switches each time; button shows the other language | ✅ |
| 3 | Switch language, then reload without `?lang` | The saved language is used | ✅ |
| 4 | Switch language on a `?lang=` link | The link changes to match (`?lang=en`) | ✅ |
| 5 | Show email and message errors, then switch | Errors change language and keep the number ("8 more characters") | ✅ |
| 6 | Project dates | *September 2026* / *سبتمبر 2026* | ✅ |
| 7 | Sort by name in each language | English: alphabetical English names; Arabic: Arabic names in Arabic order | ✅ |
| 8 | GitHub cards after switching | "Updated 6 days ago" ↔ "آخر تحديث قبل 6 أيام", no new request | ✅ |
| 9 | Repository names in Arabic | Shown in the correct order (bug found and fixed) | ✅ |
| 10 | Greeting with a saved name, then switch | "Good afternoon, Sara!" ↔ "نهارك سعيد يا Sara!" | ✅ |
| 11 | Visit counter | "This is your 4th visit" ↔ "هذه زيارتك رقم 4" | ✅ |
| 12 | Arabic at 375px | Layout mirrored, no horizontal scroll, timer stays `00:05` | ✅ |
| 13 | Live site (GitHub Pages) | All CSS, JS, and images return 200; no console errors | ✅ |

### Features from earlier assignments (re-tested)

| # | Test | Expected result | Result |
|---|------|-----------------|--------|
| 14 | Open the page | Repositories load with description, language, stars, and date | ✅ |
| 15 | Reload within 10 minutes | Repositories appear without a new request (cache) | ✅ |
| 16 | Level: Beginner / Advanced + Mobile | Only matching projects; empty-state message when none | ✅ |
| 17 | Search "bus" | Only UNIBus | ✅ |
| 18 | Save name "A" / "Sara123" | Error: 2 to 20 letters | ✅ |
| 19 | All contact fields valid → Send | "Sending..." → thank-you message → form cleared | ✅ |
| 20 | Dark mode, then reload | Stays dark, no white flash | ✅ |
| 21 | Timer | Increases every second; hidden-tab time is not counted | ✅ |

---

## 11. Limitations and Future Work

### Resolved during this assignment

- **Mixed-direction text:** repository names were displayed in the wrong order on the Arabic page; fixed with `dir="ltr"` on the links.
- **Dynamic text after switching:** errors and status messages would have stayed in the old language; solved by storing the key on the element (`setText()`).
- **Flash of the wrong language:** solved by choosing the language in `<head>`.

### Not implemented

- The contact form does not send messages to a server; it simulates sending. A service such as Formspree could be added.
- GitHub repository descriptions come from GitHub and are only in English.
- The visitor's name is shown as typed; it is not transliterated between languages.

### Planned future work

- Load projects from a JSON file so new projects can be added without editing the HTML.
- Save the level and sort choices between visits.
- A real contact form backend with spam protection.
- More languages: the translation system already supports adding another object to `translations`.
