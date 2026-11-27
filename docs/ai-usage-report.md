# AI Usage Report – Assignment 4

## 1. Tools Used and Use Cases

| Tool (model) | Where | How I used it |
|--------------|-------|---------------|
| Claude (Opus 5.5) | Claude Code, desktop app (Code tab) | Reading the assignment requirements, reviewing my Assignment 3 code, setting up the Assignment 4 repository, writing the Arabic/English feature, testing it in the built-in browser (locally and on the live site), preparing commits, and drafting the documentation. |

### How the work was organized

1. **Starting point.** I gave Claude the Assignment 4 file. It found my Assignment 3 project on my computer and asked two questions: whether to continue from Assignment 3 or start again, and which innovation feature I wanted. I chose to **continue from Assignment 3** and picked **Arabic / English with right-to-left layout** from its suggestions (the others were an interactive terminal mode and an AI chat assistant).
2. **New repository.** Claude copied the Assignment 3 files into a new folder with a fresh git history, without the old AI evidence. I created the public GitHub repository myself, and Claude pushed to it.
3. **The language feature.** Claude designed and wrote the translation system, translated all texts into Arabic, and changed the CSS to logical properties. It tested both languages on desktop and mobile in the browser, found a display bug with repository names in Arabic, and fixed it before the commit.
4. **Deployment.** I turned on GitHub Pages myself. Claude then opened the live site and checked that every file loads and that there are no errors.
5. **Documentation.** Claude drafted the README, the technical documentation, and this report, and re-ran the tests that the documentation lists. I reviewed them before approving.
6. **Slides.** Claude made the presentation slides from the documentation, with screenshots of the site.

## 2. Usage Log

| ID | Tool (model) | Date | Purpose | Files affected | What I changed and how I verified it |
|----|--------------|------|---------|----------------|--------------------------------------|
| C01 | Claude (Opus 5.5) | 2026-11-27 | Whole assignment: requirements, repository setup, language feature, deployment check, documentation | All files below | Single conversation. I chose to build on Assignment 3, chose the innovation feature, created the GitHub repository, enabled GitHub Pages, and approved the commits. Details per artifact below. |
| A01 | Claude (Opus 5.5) | 2026-11-27 | Arabic/English language switch with right-to-left layout | `index.html`, `js/script.js`, `css/styles.css` | Tested in the browser: switching both ways, saved language, `?lang=` links, errors changing language while shown, dates, name sorting, GitHub cards, and Arabic at 375px. A bug found in testing (repository names shown in the wrong order in Arabic) was fixed before the commit. Commit `e6410f0`. |
| A02 | Claude (Opus 5.5) | 2026-11-27 | Documentation drafts | `README.md`, `docs/technical-documentation.md`, `docs/ai-usage-report.md` | Read all three files and checked that they describe what the site really does. The listed tests were re-run in the browser before the documentation was committed. |
| A03 | Claude (Opus 5.5) | 2026-11-27 | Presentation slides | `presentation/slides.pdf` | Claude took screenshots of the site, wrote the 13 slides as an HTML page, and exported them to PDF. I checked every slide against the site and the documentation. |

All commits that contain AI-assisted code end with `Assisted-by: Claude (Opus 5.5)`.

### AI use for the presentation

- **Slides:** made with AI (A03). Claude wrote the slide content and design from my documentation and exported them to `presentation/slides.pdf`.
- **Script, voice-over, and video editing:** *to be completed when the demo video is recorded.*

## 3. Benefits and Challenges

### Benefits

- **A clean design for a big change:** translating a whole site touches almost every line of HTML. The key-based design (`data-i18n` + one translations object) kept it organized, and adding a third language later only needs one more object.
- **Things I would not have thought of:** setting the language before the page is drawn, keeping the digits 0–9 in Arabic (`ar-u-nu-latn`), translating `alt` text and `aria-label`s, and marking the language button with its own `lang` for screen readers.
- **Testing in both directions:** checking every section in Arabic on a phone-sized screen found a real bug that is easy to miss.
- **Fast deployment check:** the live site was checked file by file right after GitHub Pages was enabled.

### Challenges and limitations

- **Mixed-direction text:** right-to-left layout with English names inside was the hardest part. The first version showed repository names such as `202370250-FahadAltuwayjiri-assignment3` in the wrong order, and it was only noticed by looking at the screen, not from the code.
- **Translation quality:** AI translations can sound unnatural or have grammar problems (for example, Arabic plural forms after numbers). Some sentences were written so that the number comes at the end ("الأحرف المتبقية للحد الأدنى: 8") to avoid wrong plurals. I read the Arabic texts myself as a native speaker.
- **Workspace setup:** the session started in a temporary folder and had to be moved to the real project folder before work began.
- **Things the AI could not do for me:** creating the GitHub repository and enabling GitHub Pages needed my account, so I did those steps myself.

## 4. Learning Outcomes

- **Internationalization (i18n):** separating text from code with keys, a fallback language, and placeholders such as `{count}`.
- **Right-to-left layout:** `dir="rtl"`, and CSS logical properties (`margin-inline-start`, `border-inline-start`, `text-align: start`) that work in both directions with one set of rules.
- **Bidirectional text:** why the browser reorders mixed Arabic/English text, and how `dir="ltr"` and `dir="auto"` fix it.
- **The `Intl` API:** formatting dates and relative times for each language, and choosing the digit system with a locale extension.
- **Keeping state in the DOM:** storing a translation key and its values in `data-` attributes so dynamic text can be re-translated later.
- **Listener pattern:** sections registering a function to run when the language changes, instead of one large function that knows every section.
- **Page load order:** what runs before the first paint (inline script in `<head>`) and what runs after (deferred script), and why this matters for avoiding a flash.
- **Deployment:** publishing a static site with GitHub Pages and testing the live version.

## 5. Responsible Use and Modifications

- **I made the decisions:** building on Assignment 3, the innovation feature, creating the repository, enabling GitHub Pages, and approving each commit.
- **Review before every commit:** I read the explanation of each change and the test results before approving.
- **Testing:** the feature was tested in both languages, in light and dark mode, on desktop and mobile, and on the live site. The bug found during testing was fixed before committing.
- **Correct content:** the Arabic translations describe my real projects and information. I checked them as a native Arabic speaker.
- **Transparency:** every AI-assisted commit has an `Assisted-by` line, all AI use is in the usage log above, and the full conversation and the AI's original output are in the evidence ZIP.
- **Understanding:** I can explain how the translation system works (`t()`, `setText()`, `translatePage()`, `onLanguageChange()`), how the language is chosen before the page is drawn, and why logical properties make the layout flip. These are explained in the [technical documentation](technical-documentation.md#3-internationalization-arabic--english).

### AI Evidence ZIP

Submitted on Blackboard as `202370250-FahadAltuwayjiri-assignment4-ai-evidence.zip` (not committed to this repository):

- `conversations/` – the full, unedited C01 conversation
- `artifacts/` – the AI's output before my edits (A01–A03)

## 6. Declaration

> I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

**Name:** Fahad Altuwayjiri
**Student ID:** 202370250
**Date:** 2026-11-27
