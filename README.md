# Rahit Biswas | Portfolio Website

A creative, single-page developer portfolio featuring a **canvas-based scrollytelling hero section** — a scroll-scrubbed image sequence (75 frames) blended with parallax text overlays — followed by About, Education, Skills, Projects, and Contact sections.

🔗 **Live Demo:** [https://rohit73848.github.io/Personal-Portfolio/](https://rohit73848.github.io/Personal-Portfolio/)
📧 **Contact:** rohit.noni2006@gmail.com

---

## ✨ Features

- **Scroll-scrubbed canvas animation** — 75 PNG frames rendered to `<canvas>` and scrubbed in sync with scroll position (`object-fit: cover` scaling logic, DPR-aware).
- **Parallax overlay storytelling** — four text overlays fade/slide in and out at specific scroll-progress thresholds.
- **Glassmorphism UI** — frosted-glass navbar, cards, and section panels with subtle glow/hover effects.
- **Responsive, mobile-first layout** built with Tailwind CSS.
- **Dark theme** with an Indigo/Cyan gradient identity.
- **Sections:** Hero (scrollytelling) → About → Education Timeline → Skills Matrix → Projects Grid → Contact.

---

## 🛠️ Tech Stack

| Category | Tech |
|---|---|
| Markup | HTML5 |
| Styling | Tailwind CSS (CDN) + custom CSS (`style.css`) |
| Interactivity | Vanilla JavaScript (ES6+), Canvas API |
| Icons | Lucide Icons |
| Fonts | Google Fonts — Inter & Outfit |

---

## 📁 Project Structure

```
Personal Portfolio/
├── index.html          # Main page markup & content
├── style.css            # Custom styles (glassmorphism, canvas, scrollbar)
├── script.js             # Canvas preloading + scroll scrubbing logic
└── frames-img/            # Scrollytelling image sequence
    ├── frame_00_delay-0.067s.png
    ├── frame_01_delay-0.067s.png
    ├── ...
    └── frame_74_delay-0.067s.png   # 75 frames total (00–74)
```

> ⚠️ **Note:** `script.js` must reference the exact folder name (`frames-img`), frame count (`TOTAL_FRAMES`), zero-padding width, and filename suffix (`delay-0.067s`) used in your image sequence — these must always match your actual files exactly, or frames will fail to load silently.

---

## 🚀 Getting Started

1. Clone the repo:
   ```bash
   git clone https://github.com/rohit73848/<your-repo-name>.git
   cd <your-repo-name>
   ```
2. Make sure the `frames-img/` folder sits alongside `index.html`, `style.css`, and `script.js`.
3. Open `index.html` in a browser, or serve it locally:
   ```bash
   npx serve .
   ```
4. Scroll through the hero section to see the animation.

---

## 🎓 About Me

I'm Rahit Biswas — a BCA student at **IGNOU** and a learner at **Sheryians Coding School (Cohort 2.0)**, focused on frontend development with vanilla JavaScript, DOM architecture, async logic, and now transitioning into React.js. I build real, functional tools rather than tutorial clones — this portfolio itself is one of them.

---

## 📬 Contact

- **Email:** [rohit.noni2006@gmail.com](mailto:rohit.noni2006@gmail.com)
- **GitHub:** [github.com/rohit73848](https://github.com/rohit73848)
- **LinkedIn:** [linkedin.com/in/rohit-biswas-b226003b3](https://www.linkedin.com/in/rohit-biswas-b226003b3/)
- **Instagram:** [@rahit._official](https://www.instagram.com/rahit._official/)
- **Location:** Purba Gopalpur, Katwa, West Bengal, India

---

## 📄 License

This project is personal portfolio work by Rahit Biswas. Feel free to draw inspiration, but please don't copy the content or branding directly.
