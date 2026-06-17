# 💖 I Am Really Sorry — Romantic Apology Website

A beautiful, animated apology website built with React.js + Framer Motion.

## 🚀 Running the project

```bash
npm install
npm run dev
```

Then open **http://localhost:5173** in your browser.

---

## 📸 Replacing Photos

All placeholder photos are in the **`public/photos/`** folder.

To replace them with your own photos:

1. Open `public/photos/`
2. Replace any of the files with your own photos, keeping the **same filenames**:
   - `memory_1.png` → `memory_2.png` → ... → `memory_8.png`
3. Supported formats: `.png`, `.jpg`, `.jpeg`, `.webp`
   - If using `.jpg`, update the filename in `src/sections/MemoryGallery.jsx`

### Customizing photo captions
Open `src/sections/MemoryGallery.jsx` and edit the `caption` field in the `PHOTOS` array.

---

## 🎵 Background Music

Click the 🔇 button in the top-right corner to toggle background music.

To use **your own music**:
1. Place your `.mp3` file in the `public/` folder
2. Open `src/components/MusicToggle.jsx`
3. Change the `src` in `new Audio(...)` to `/your-song.mp3`

---

## ✏️ Customizing Text

- **Landing text**: `src/sections/LandingScreen.jsx` — change `FULL_TEXT`
- **Apology message**: `src/sections/ApologyScreen.jsx`
- **Thank you message**: `src/sections/ForgivenessSection.jsx`
- **Final message**: `src/sections/FinalSection.jsx`

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React.js + Vite | Framework |
| Framer Motion | All animations |
| React Confetti | Celebration effect |
| Canvas API | Floating particles |
| CSS Glassmorphism | Glass cards |
| Google Fonts | Typography |

---

Made with ❤️ and genuine regret.
