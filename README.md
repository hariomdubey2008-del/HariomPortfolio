# Hariom Dubey — Personal Portfolio Website

A clean, modern, and responsive one-page personal developer portfolio built as part of the **Fullstack Web Development Internship** at **InternCircle**.

---

## 1. Project Description

This personal portfolio website introduces **Hariom Dubey**, a second-year Bachelor of Computer Applications (BCA) student at **Shivalik College of Engineering**. It presents an organized overview of his background, technical skills, featured and upcoming projects, and editable contact channels in a minimalist dark-themed developer layout without external frameworks or libraries.

---

## 2. Technologies Used

- **HTML5**: Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), accessible attributes, and a single-`<h1>` heading hierarchy.
- **CSS3**: Custom properties (design tokens), subtle gradients, transitions, responsive typography (`clamp()`), and relative units (`rem`, `%`, `vh`, `vw`).
- **CSS Flexbox**: Used for navbar alignment, action button groups, card metadata/tag lists, contact cards, and footer layout.
- **CSS Grid**: Used for the hero split layout, About section layout, 3-column skills grid, 3-column project cards grid, and 3-column contact grid.
- **CSS Media Queries**: Responsive breakpoints tailored for `320px`, `375px`, `425px`, `768px`, `1024px`, and `1440px` viewports, plus `prefers-reduced-motion` accessibility support.
- **Vanilla JavaScript**: Lightweight progressive enhancements for the mobile hamburger menu, active section highlighting, smooth back-to-top scrolling, intersection-based scroll reveal, and non-blocking notifications for editable placeholder links.
- **SVG Artwork**: Custom non-personal developer workspace illustration and monogram favicon stored locally in `assets/images/`.

---

## 3. Features

- **Sticky Navigation Bar**: Includes brand logo, smooth anchor scrolling, active section indicator, and a responsive mobile hamburger drawer with keyboard (`Escape`) and click-outside dismissal.
- **Hero Section**: Features main introduction, role subtitle, overview text, primary/secondary CTA buttons, and a custom developer workspace SVG illustration.
- **About Me Section**: Combines academic & internship overview with a developer-style `developer.json` snapshot card.
- **Technical Skills Section**: Editable skill cards covering HTML5, CSS3, JavaScript, Responsive Web Design, Git & GitHub, and Programming Fundamentals without fabricated proficiency ratings.
- **Projects Section**: Three structured project cards (Personal Portfolio Website plus two Coming Soon placeholders) with technology tags and editable GitHub / Live Demo buttons.
- **Contact Section**: Clean Email, GitHub, and LinkedIn contact cards with explicit editable placeholders (`[ADD EMAIL]`, `[ADD GITHUB PROFILE]`, `[ADD LINKEDIN PROFILE]`).
- **Footer**: Copyright notice, social icon links, and a smooth Back to Top button.
- **Zero External Dependencies**: Works completely offline with no framework bloat or third-party CDN errors.

---

## 4. Folder Structure

```text
hariom-portfolio/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── SUBMISSION_NOTE.md
└── assets/
    └── images/
        ├── developer-workspace.svg
        └── favicon.svg
```

---

## 5. How to Run Locally

### Option A: Open Directly in a Browser
1. Open the project folder (`hariom portfolio`).
2. Double-click `index.html` to launch it in your default browser.

### Option B: Run a Local Development Server (Recommended)
Using **VS Code Live Server**:
1. Open the project folder in VS Code.
2. Install/enable the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

Using **Python** (built-in HTTP server):
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

---

## 6. How to Customize Placeholders Before Publishing

Before deploying live, open `index.html` and replace the placeholder entries with your own real links:
- **Contact Cards & Footer Socials**: Replace `[ADD EMAIL]`, `[ADD GITHUB PROFILE]`, `[ADD LINKEDIN PROFILE]`, and update their `href="#contact"` attributes to `mailto:your-email@example.com` and your real `https://github.com/...` / `https://linkedin.com/in/...` URLs.
- **Project Buttons**: Replace `href="#projects"` on the `GitHub` and `Live Demo` links with your actual repository and deployment URLs as projects are completed.

---

## 7. How to Upload to GitHub

1. Create a new public repository on GitHub (for example, `hariom-portfolio`). Do **not** initialize it with a README if you already have one locally.
2. Open a terminal inside your project root folder and run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Personal Portfolio Website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/hariom-portfolio.git
   git push -u origin main
   ```

---

## 8. How to Deploy Using GitHub Pages

1. Go to your repository on GitHub.
2. Click **Settings** in the repository navigation bar.
3. Select **Pages** from the left sidebar (under *Code and automation*).
4. Under **Build and deployment** -> **Source**, keep **Deploy from a branch**.
5. Under **Branch**, choose **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes and refresh the **Pages** settings page—GitHub will display your live URL:
   `https://<your-username>.github.io/hariom-portfolio/`
