# Gopi Bolligarla — Developer Portfolio (Phase 1)

Clean, responsive, data-driven developer portfolio built with **React**, **Vite**, and **Tailwind CSS**.

## 🚀 Tech Stack (Phase 1)
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Architecture**: Centralized Data Model (`src/data/portfolio.js`) & Reusable Components

---

## 🛠️ Project Setup & Commands

Inside the `portfolio` folder:

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 📁 Architecture

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Responsive header with mobile drawer
│   │   ├── Hero.jsx         # Status badge, role headline, CTAs, code preview
│   │   ├── About.jsx        # Story, key stats, engineering highlights
│   │   ├── Skills.jsx       # Real technical skills grouped by category
│   │   ├── Projects.jsx     # Dynamic project list
│   │   ├── ProjectCard.jsx  # Reusable card with links and tags
│   │   ├── Experience.jsx   # Vertical milestone timeline
│   │   ├── Contact.jsx      # Direct info + responsive message form
│   │   └── Footer.jsx       # Copyright + back to top
│   ├── data/
│   │   └── portfolio.js     # Single source of truth for all content
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── vite.config.js
```

---

## ✏️ How to Customize Your Content
To change your name, bio, social links, skills, or add a new project, simply edit:
👉 `src/data/portfolio.js`

Adding a new project to the `projects` array will automatically render a new card on the website without modifying any JSX components!
