# 🛹 Brandon Skateboarding Academy — Multi-Page Responsive Website

A clean, modern, and responsive **5-page static web application** for **Brandon Skateboarding Academy**, built with semantic HTML5, Bootstrap 4, custom CSS3, Font Awesome 6 iconography, a custom SVG favicon, and interactive vanilla/jQuery JavaScript.

## 🌐 Live Demo

🚀 **Visit Website:** [Add Live Demo URL Here](https://your-live-demo-url.com)

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Technologies Used](#-technologies-used)
- [Project Structure](#-project-structure)
- [Run Locally](#-run-locally)
- [Deployment](#-deployment)
- [Future Improvements](#-future-improvements)
- [License](#-license)
- [Author](#-author)

## 📌 Overview

**Brandon Skateboarding Academy** is a multi-page showcase website designed for a skateboarding school and indoor/outdoor skatepark. It provides visitors with an interactive hero carousel, academy story, structured training programs (**Beginner Basics**, **Street & Park**, and **Bowl & Vert**), student & parent testimonials, a member portal login modal, and a validated contact inquiry form.

## ✨ Features

- 🛹 **Multi-Page Architecture:** Dedicated pages for Home (`index.html`), About (`about.html`), Classes (`classes.html`), Testimonials (`testimonials.html`), and Contact (`contact.html`).
- 🎨 **Modern Responsive UI:** Built with Bootstrap 4 grid, custom CSS3 hover transitions, accessible focus states, and `prefers-reduced-motion` support.
- 🎯 **Font Awesome 6 & Custom SVG Favicon:** Crisp vector icons across navigation, cards, modals, and footer with a custom skateboard emblem favicon (`images/favicon.svg`).
- 🧭 **Accessible Slide-Out Navigation:** Sidepanel menu with keyboard (`Esc`) and click-outside dismissal plus `aria-*` attributes.
- 🔐 **Interactive Member Login Modal:** Client-side validated login modal with instant status feedback.
- 📩 **Validated Contact Form:** Real-time input validation and instant confirmation banner without page reloads.
- ⬆️ **Smooth Scroll & Back-to-Top:** Floating scroll-to-top button that appears automatically on scroll.

## 📸 Screenshots

### Home Page (Desktop)
![Home Page](screenshots/home.png)

### Classes Page (Desktop)
![Classes Page](screenshots/classes.png)


## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic multi-page structure and accessibility |
| **CSS3 & Bootstrap 4** | Responsive grid, layout, modals, carousels, and animations |
| **JavaScript & jQuery** | Sidepanel navigation, form validation, login modal, and scroll controls |
| **Font Awesome 6** | Scalable vector icons across UI components |
| **Custom SVG** | Branded skateboard favicon (`images/favicon.svg`) |

## 📂 Project Structure

```text
Brandon_Free_Website/
│
├── index.html              # Home page with hero carousel, about, classes, testimonials & contact
├── about.html              # Academy story and facility overview
├── classes.html            # Beginner, Street & Park, and Bowl & Vert class programs
├── testimonials.html       # Student and parent testimonial carousel
├── contact.html            # Contact form and skatepark details
├── LICENSE                 # MIT License
├── README.md               # Project documentation
│
├── css/
│   ├── bootstrap.min.css   # Bootstrap 4 stylesheet
│   ├── style.css           # Core custom styles & UI/UX enhancements
│   ├── responsive.css      # Mobile, tablet, and desktop media queries
│   └── ...                 # Supporting plugin stylesheets
│
├── js/
│   ├── jquery.min.js       # jQuery library
│   ├── popper.min.js       # Popper.js for Bootstrap tooltips & modals
│   ├── bootstrap.bundle.min.js # Bootstrap 4 JS bundle
│   └── custom.js           # Sidepanel, form validation, login modal & back-to-top logic
│
├── images/
│   ├── favicon.svg         # Custom SVG skateboard favicon
│   ├── logo.png            # Brand logo
│   ├── banner.jpg          # Hero background graphic
│   ├── ima.png             # Hero skater artwork
│   ├── about_img.png       # About section skater photo
│   ├── classes_img1.png    # Beginner Basics class image
│   ├── classes_img2.png    # Street & Park class image
│   ├── classes_img3.png    # Bowl & Vert class image
│   └── ...                 # Additional UI assets
│
└── screenshots/
    ├── home.png            # Desktop home page
    ├── classes.png         # Desktop classes page 

```

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/rrrsahil/Brandon_Free_Website.git
cd Brandon_Free_Website
```

### 2. Start a local static server

Using Python:

```bash
python -m http.server 8080
```

Or using Node.js:

```bash
npx serve .
```

### 3. Open in your browser

Visit `http://localhost:8080` to preview the website locally.

## 🌐 Deployment

This is a pure static website and can be deployed in seconds on any static host:

- **GitHub Pages:** Push the repository to GitHub, go to **Settings → Pages**, select the `main` branch (`/ (root)`), and save.
- **Netlify / Vercel:** Connect your GitHub repository or drag-and-drop the project folder directly into the dashboard (no build step required).

## 🔮 Future Improvements

- 📅 **Interactive Class Booking Calendar:** Allow students to pick dates, timeslots, and coaches directly on `classes.html`.
- 🛒 **Skate Shop & Gear Rental:** Add a catalog page for decks, helmets, and protective gear rentals.
- 🎥 **Trick Tutorial Video Gallery:** Embed curated video breakdowns for beginner and intermediate tricks.
- 🌐 **Backend Form Integration:** Connect the contact and member login forms to a serverless endpoint or REST API.

## 📄 License

This project is licensed under the [MIT License](LICENSE).

## 👨‍💻 Author

**Alok Pandit**

GitHub: [@rrrsahil](https://github.com/rrrsahil)

---

If you find this project useful, consider giving it a ⭐ on GitHub!
