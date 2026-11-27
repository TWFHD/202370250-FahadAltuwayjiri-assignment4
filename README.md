# Fahad's Portfolio – Assignment 4

A bilingual (English / العربية) personal portfolio website built with plain HTML, CSS, and JavaScript, with no frameworks and no build step.
This is the final version of my course portfolio. It builds on [Assignment 3](https://github.com/TWFHD/202370250-FahadAltuwayjiri-assignment3) and adds a full **Arabic / English language switch with a right-to-left layout**, plus final polish for a finished, shareable product.

### 🌐 Live website

| Language | Link |
|----------|------|
| English | <https://twfhd.github.io/202370250-FahadAltuwayjiri-assignment4/?lang=en> |
| العربية | <https://twfhd.github.io/202370250-FahadAltuwayjiri-assignment4/?lang=ar> |

---

## Features

### New in Assignment 4: Arabic / English with right-to-left layout

| What | How it works |
|------|--------------|
| **One-click language switch** | The button in the header shows the other language's name (**العربية** or **English**). Every text on the page changes, including the page title, image descriptions, placeholders, and messages created by JavaScript. |
| **Real right-to-left layout** | In Arabic the page uses `dir="rtl"`: navigation, borders, forms, and cards flip to the right side, and an Arabic font is used. |
| **Shareable language links** | A link with `?lang=ar` or `?lang=en` opens the page directly in that language. |
| **Remembers your choice** | The chosen language is saved. On the first visit, the browser's language is used. |
| **No flash of the wrong language** | Language and direction are set in `<head>` before the page is drawn. |
| **Translated live content** | The greeting, visit counter, form errors, GitHub status, "updated 3 days ago" times, and project dates (e.g. *September 2026* / *سبتمبر 2026*) are all in the current language. |
| **Mixed text stays readable** | English parts on the Arabic page (repository names, emails, the timer) keep the correct left-to-right order. |
| **Language-aware sorting** | *Sort by name* follows the alphabet of the current language. |

### From earlier assignments

| Feature | What it does |
|---------|--------------|
| **GitHub repositories (API)** | Loads my latest repositories live from the GitHub REST API with description, language, stars, and last update. 10-minute cache, 8-second timeout, a clear message for each kind of error, and a **Try again** button. |
| **Projects** | Filter by category (Web / Mobile) and experience level (Beginner / Advanced), live search, and sorting by date or name. |
| **Personal greeting** | Greets by time of day and by the visitor's saved name ("Good evening, Sara!"). |
| **Visit counter** | "This is your 3rd visit. Thanks for coming back!" |
| **Contact form** | Live validation, email check, character counter; **Send** is enabled only when everything is valid. |
| **Dark mode** | Saved choice; follows the device setting on the first visit; no white flash. |
| **Time-on-site timer** | Shown in the footer; pauses while the tab is hidden. |
| **Accessibility** | Skip-to-content link, labels, ARIA states, visible focus, reduced-motion support. |
| **Responsive design** | Works on phones (375px), tablets, and desktops. |

---

## How to Run Locally

**Requirements:** a modern browser (Chrome, Edge, Firefox, or Safari). Internet is only needed for the GitHub section. Nothing needs to be installed.

### Option 1 – Open the file (quickest)

1. Clone the repository:
   ```bash
   git clone https://github.com/TWFHD/202370250-FahadAltuwayjiri-assignment4.git
   ```
2. Open the `202370250-FahadAltuwayjiri-assignment4` folder.
3. Double-click `index.html`.

### Option 2 – Use a local server (recommended)

Some tools, such as Lighthouse, only test pages served over `http://`. With Python installed:

```bash
cd 202370250-FahadAltuwayjiri-assignment4
python -m http.server 5500
```

Then open <http://localhost:5500>, or <http://localhost:5500/?lang=ar> for Arabic.
In VS Code you can also use the **Live Server** extension.

### Deployment

The site is deployed with **GitHub Pages** from the `main` branch (root folder). Every push to `main` updates the live site after about a minute.

---

## How to Use the Website

1. **Choose your language:** click **العربية** / **English** at the top right. The whole page switches, and your choice is remembered.
2. **Choose a theme:** click **Dark Mode / Light Mode**. Your choice is remembered too.
3. **Say hello:** type your first name (English or Arabic) under *What should I call you?* and press **Save**. Click **Change name** to edit it.
4. **Explore projects:**
   - Pick your experience level (*Beginner* / *Advanced*) to see matching projects and an explanation.
   - Click **All**, **Web**, or **Mobile** to filter by category.
   - Type in the search box; results update while you type (search works in the current language).
   - Use **Sort by** to order by date or name.
   - If nothing matches, a message suggests what to change.
5. **See my GitHub work:** repository cards load automatically. If GitHub can't be reached, read the message and press **Try again**.
6. **Contact me:** enter your name, email, and a message of at least 10 characters. An error appears under a field after you leave it; **Send** becomes active when everything is correct.
7. **Keyboard users:** press **Tab** once on page load to reveal **Skip to content**.

> The contact form is a demonstration: it does not send the message to a server.

---

## Project Structure

```
202370250-FahadAltuwayjiri-assignment4/
├── README.md
├── index.html                  # page content; every text has a translation key (data-i18n)
├── css/
│   └── styles.css              # layout, CSS variables, dark mode, RTL-ready logical properties
├── js/
│   └── script.js               # translations + all interactive features (11 numbered sections)
├── assets/
│   └── images/                 # WebP screenshots, SVG illustrations, favicon
├── docs/
│   ├── ai-usage-report.md      # how AI was used (usage log and declaration)
│   └── technical-documentation.md
├── presentation/
│   ├── slides.pdf
│   └── demo-video.mp4
├── LICENSE
└── .gitignore
```

## Technologies

- **HTML5:** semantic sections, accessible forms, `lang` / `dir` attributes
- **CSS3:** Flexbox, Grid, custom properties, logical properties (`margin-inline`, `border-inline-start`), media queries, animations
- **JavaScript (ES2018+):** `async/await`, `fetch`, `AbortController`, `localStorage`, `sessionStorage`, `IntersectionObserver`, `Intl.DateTimeFormat`, `Intl.RelativeTimeFormat`, `URLSearchParams`
- **[GitHub REST API](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user)**
- **GitHub Pages** for hosting

## Performance

- No libraries or frameworks: the whole site is three small files plus images.
- Project images are WebP (576 KB → 46 KB) and lazy-loaded; all images have a fixed size, so the layout does not jump.
- The script is deferred; the GitHub results are cached for 10 minutes.
- The Arabic font comes from the operating system, so there is nothing extra to download.

The live site scores **100 / 100 / 100 / 100** in Lighthouse (Performance, Accessibility, Best Practices, SEO) on both mobile and desktop. The first SEO score was 91 because of relative language links; this is fixed. Details are in the [technical documentation](docs/technical-documentation.md#8-performance).

---

## AI Use

I used **Claude (Opus 5.5)** in the Claude Code desktop app as a coding assistant. It reviewed my Assignment 3 code against the new requirements, set up the Assignment 4 repository, wrote the language switch after I chose it as my innovation feature, tested it in the browser (English, Arabic, desktop, and mobile), and drafted this documentation. I reviewed each change, asked for fixes where needed, and approved the commits. Commits with AI-assisted code include `Assisted-by: Claude (Opus 5.5)`.

Full details, the usage log, and the declaration are in the [AI Usage Report](docs/ai-usage-report.md).

## Documentation

- [Technical Documentation](docs/technical-documentation.md)
- [AI Usage Report](docs/ai-usage-report.md)
- [Presentation slides](presentation/slides.pdf) and [demo video](presentation/demo-video.mp4)

## Author

**Fahad Altuwayjiri** – Computer Science student, KFUPM (ID 202370250)
GitHub: [@TWFHD](https://github.com/TWFHD)
