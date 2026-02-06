# Coffee Brand Landing Page

A premium, cinematic rendering of a coffee brand landing page built with **React**, **Vite**, **GSAP**, and **Vanilla CSS**.

## 🚀 Quick Start

To run the project locally:

1.  **Open terminal** in this folder.
2.  Run the helper script:
    ```powershell
    .\Run.ps1
    ```
    *Or manually:*
    ```bash
    npm install
    npm run dev
    ```
3.  Open the local URL (usually `http://localhost:5173`).

## 📂 Project Structure

```
src/
├── components/
│   ├── Hero.jsx        # 3D-style hero section with floating animation
│   ├── Menu.jsx        # Product grid with hover effects
│   ├── Features.jsx    # Icon grid with scroll animations
│   ├── Highlight.jsx   # Parallax section
│   ├── QuizModal.jsx   # Interactive modal placeholder
│   └── Footer.jsx      # Site footer
├── styles/
│   └── index.css       # Global variables & variables
├── App.jsx             # Main layout & orchestration
└── main.jsx            # Entry point
```

## ✨ GSAP Integration

We use **GSAP (GreenSock Animation Platform)** for high-performance animations.

-   **Floating Elements**: `gsap.to(element, { y: -20, yoyo: true, repeat: -1 })` creates a continuous floating effect for the coffee cup.
-   **ScrollTrigger**: Animations trigger when elements enter the viewport (`gsap.from(element, { scrollTrigger: ... })`).
-   **Timelines**: The Hero section uses `gsap.timeline()` to sequence the entrance of text and visuals.

## 🌍 Deployment

### Netlify (Recommended)
1.  Drag and drop the `dist` folder to Netlify Drop (run `npm run build` first).
2.  **OR** Connect your GitHub repository to Netlify.
    -   Build Command: `npm run build`
    -   Publish Directory: `dist`
    -   (A `netlify.toml` file is included for auto-configuration).
