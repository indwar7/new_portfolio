# Abhaydeep Indwar Portfolio - Implementation Guide

## Overview
A modern, animated portfolio website built with React + FastAPI featuring a stunning purple/black theme with scroll-triggered mobile phone reveal animation (inspired by Sonic Lamb).

---

## Tech Stack
- **Frontend:** React 18, Framer Motion, Lucide Icons, Sonner (toasts)
- **Backend:** FastAPI, MongoDB (Motor)
- **Styling:** Custom CSS with CSS Variables
- **Fonts:** Space Grotesk, DM Sans, JetBrains Mono

---

## Project Structure

```
/app
├── backend/
│   ├── server.py          # FastAPI server with contact API
│   ├── requirements.txt   # Python dependencies
│   └── .env               # MongoDB connection string
│
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template with Google Fonts
│   ├── src/
│   │   ├── index.js       # React entry point
│   │   ├── index.css      # Global styles & CSS variables
│   │   ├── App.js         # Main React component (all sections)
│   │   └── App.css        # Component styles
│   ├── package.json       # Node dependencies
│   └── .env               # Backend URL
│
└── design_guidelines.json # Design system reference
```

---

## Key Features

### 1. Hero Section
- Animated typing effect for role title
- Profile image with blob shape and glow effect
- Sound wave animation beneath image
- SIH 2025 Winner badge with gold accent
- Social links (GitHub, LinkedIn, Email)

### 2. Mobile Phone Reveal Section (NEW)
- **Scroll-triggered parallax animation** using Framer Motion's `useScroll`
- Phone mockup zooms in as user scrolls
- Background text "Building the Future" reveals behind the phone
- Floating badges animate around the phone
- Phone screen shows app icons (Flutter, Firebase, Code, APIs)

### 3. About Section
- Professional bio with stats (500+ users, 40% performance boost)
- SIH Winner photo with badge overlay

### 4. Skills Section
- 8 skill cards with animated progress bars
- Categories: Mobile, Backend, Languages

### 5. Experience Timeline
- Vertical timeline with glowing markers
- 3 positions with tech tags

### 6. Projects Bento Grid
- 4 project cards (2 featured with larger size)
- Hover effects with gradient border

### 7. Achievements Section
- SIH Winner card with gold highlight
- IBM Certification, NDA Qualified, NCC Certificate

### 8. Contact Form
- Name, Email, Message fields
- Submits to FastAPI backend → MongoDB
- Toast notifications on success/error

---

## Color Palette (Purple/Black Theme)

```css
--bg-default: #000000;      /* Pure black background */
--bg-paper: #0A0A0F;        /* Slightly lighter sections */
--primary: #A855F7;         /* Purple accent */
--secondary: #7C3AED;       /* Deeper purple */
--accent: #C084FC;          /* Light purple highlight */
--text-primary: #FFFFFF;
--text-secondary: #A1A1AA;
--gold: #FFD700;            /* Achievement highlights */
```

---

## Mobile Reveal Animation (Key Code)

```javascript
// In App.js - MobileReveal component
const { scrollYProgress } = useScroll({
  target: containerRef,
  offset: ["start end", "end start"]
});

// Phone scales from 0.6 → 1.2 → 0.8 as you scroll
const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1.2, 0.8]);

// Text fades in at 30-70% scroll progress
const textOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 0]);
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/contact` | Submit contact form |
| GET | `/api/contacts` | List all messages (admin) |

### Contact Form Payload
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello!"
}
```

---

## Local Development

### Backend
```bash
cd /app/backend
pip install -r requirements.txt
python server.py  # Runs on port 8001
```

### Frontend
```bash
cd /app/frontend
yarn install
yarn start  # Runs on port 3000
```

---

## Environment Variables

### Backend (.env)
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=portfolio_db
```

### Frontend (.env)
```
REACT_APP_BACKEND_URL=https://your-domain.com
```

---

## Customization Guide

### Change Profile Info
Edit `profileData` object in `/app/frontend/src/App.js`:
```javascript
const profileData = {
  name: "Your Name",
  title: "Your Title",
  email: "your@email.com",
  // ... etc
};
```

### Change Colors
Edit CSS variables in `/app/frontend/src/index.css`:
```css
:root {
  --primary: #YOUR_COLOR;
  --secondary: #YOUR_COLOR;
}
```

### Add/Remove Sections
Modify the component order in the `App` function return statement.

---

## Deployment Notes

1. Build frontend: `yarn build`
2. Serve static files from `build/` folder
3. Run FastAPI with uvicorn: `uvicorn server:app --host 0.0.0.0 --port 8001`
4. Ensure MongoDB is accessible
5. Update `REACT_APP_BACKEND_URL` to production domain

---

## Credits
- **Developer:** Abhaydeep Indwar
- **Design Inspiration:** Sonic Lamb (soniclamb.com)
- **Icons:** Lucide React
- **Animations:** Framer Motion

---

## Contact
- Email: abhayindwar7@gmail.com
- LinkedIn: linkedin.com/in/abhay-indwar7
- GitHub: github.com/indwar7
