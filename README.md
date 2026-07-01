# 💌 Romantic Proposal Website

A beautiful, heartfelt proposal website with soft animations, floating hearts, a love letter with typewriter effect, a memory gallery, and a proposal screen — built with Node.js, Express, and optional MongoDB.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🌸 Landing Page | Animated welcome with "Open My Heart" button |
| 💝 Love Letter | Typewriter animation with heartfelt message |
| 📸 Memory Gallery | 6 beautiful placeholder cards (replace with real photos) |
| 💍 Proposal Screen | Glowing card with Yes / Need Some Time buttons |
| 🎉 Yes Response | Confetti + fireworks + floating hearts |
| 🕊️ Maybe Response | Calm, respectful "take your time" message |
| 🎵 Background Music | Mute/unmute button (add your own MP3) |
| 🌷 Floating Particles | Drifting hearts, flowers, sparkles |
| 🔐 Admin Panel | Password-protected page to view all responses |
| 📱 Fully Responsive | Works on mobile, tablet, and desktop |

---

## 📁 Folder Structure

```
propose/
├── public/
│   ├── index.html         ← Main website
│   ├── admin.html         ← Admin dashboard
│   ├── css/
│   │   └── style.css      ← All styles
│   ├── js/
│   │   ├── app.js         ← Core logic
│   │   ├── particles.js   ← Floating hearts/petals
│   │   └── confetti.js    ← Confetti & fireworks
│   ├── audio/
│   │   └── music.mp3      ← Add your romantic music here
│   └── images/
│       └── (your photos)  ← Optional: add real photos
├── server/
│   └── index.js           ← Express + MongoDB server
├── .env                   ← Environment variables
├── package.json
└── README.md
```

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd propose
npm install
```

### 2. Configure Environment Variables

Edit `.env`:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/proposal
ADMIN_PASSWORD=mySecret123
```

> **Note:** MongoDB is optional. If it's not running, the website still works — responses just won't be saved.

### 3. Add Your Music 🎵

Place a romantic MP3 file at:
```
public/audio/music.mp3
```

Free romantic music suggestions:
- [Free Music Archive](https://freemusicarchive.org/)
- [Pixabay Music](https://pixabay.com/music/)
- Search: *"romantic piano instrumental"*

### 4. Add Real Photos 📸

In `public/index.html`, find the Memory Section and replace the placeholder items:

```html
<!-- Replace this: -->
<div class="gallery-placeholder">
  <span class="gallery-emoji">💬</span>
</div>

<!-- With this: -->
<div class="gallery-placeholder">
  <img src="images/photo1.jpg" alt="Our first conversation" />
</div>
```

Save your photos in `public/images/`.

### 5. Personalize the Message ✍️

In `public/js/app.js`, edit the `letterText` variable to write your own message.

### 6. Run the Server

```bash
npm start
```

Or for development (auto-reload):

```bash
npm run dev
```

Open: **http://localhost:3000**

---

## 🔐 Admin Panel

Visit: **http://localhost:3000/admin**

Login credentials:
- **Username:** `admin`
- **Password:** whatever you set in `.env` → `ADMIN_PASSWORD`

Default password: `mySecret123` *(change this!)*

---

## 🌐 Deployment

### Option 1 — Railway (Easiest, Free)

1. Push your project to GitHub
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Add a MongoDB plugin
4. Set environment variables in Railway dashboard
5. Done! You'll get a public URL to share

### Option 2 — Render

1. Push to GitHub
2. Create a new Web Service at [render.com](https://render.com)
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables

### Option 3 — VPS / Local Network

```bash
npm start
```

Share your local IP (e.g., `http://192.168.1.x:3000`) if on the same WiFi.

---

## 🎨 Customization

| What to Change | Where |
|---|---|
| Names & message | `public/js/app.js` → `letterText` |
| Colors & fonts | `public/css/style.css` → `:root` variables |
| Gallery captions | `public/index.html` → Memory Section |
| Admin password | `.env` → `ADMIN_PASSWORD` |
| Music | `public/audio/music.mp3` |
| Photos | `public/images/` |

---

## 💡 Tips

- **Test on mobile first** — she'll likely open it on her phone
- **Use a slow, romantic MP3** — piano or violin works beautifully
- **Keep photos portrait-orientation** for best gallery display
- **Share via a custom domain** for extra magic (e.g., `forher.netlify.app`)

---

Made with ❤️ — for someone very special.
