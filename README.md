# 🎓 React-Based Menu Bar & University Portal

A modern, responsive, and accessible **React-Based Navigation Menu Bar** built for a university portal (**Nova University**). Built with **React 18**, **React Router v6**, and **Vite**, this project demonstrates how to structure multi-level dropdown menus, seamless client-side routing, and responsive web layouts with clean Vanilla CSS.

---

## ✨ Features

- 🧭 **Dynamic Dropdown Menu Bar**:
  - Interactive click-to-toggle dropdown menus.
  - Multi-level navigation for sections like *About Us*, *Academics*, *Admissions*, and *Campus Life*.
  - Automatic dropdown closing upon navigation.
  - Visual indicators (`▲` / `▼`) for active menu states.
- ⚡ **Lightning Fast Tooling**: Powered by Vite for near-instant hot module replacement (HMR) and optimized builds.
- 📱 **Fully Responsive Layout**: Adapts gracefully across desktops, tablets, and mobile screens.
- 🛣️ **Client-Side Routing**: Integrated with `react-router-dom` (v6) for instantaneous page transitions without full page reloads.
- 🎨 **Modern Clean UI**: Styled with clean, modern CSS including hero banners, statistic counters, feature cards, and responsive contact forms.

---

## 🛠️ Tech Stack

- **Frontend Library**: [React 18](https://react.dev/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Routing**: [React Router DOM v6](https://reactrouter.com/)
- **Styling**: Vanilla CSS (Modular, responsive, zero external CSS framework bloat)
- **Language**: JavaScript (ES Modules / JSX)

---

## 📂 Project Structure

```text
nova-university-react/
├── index.html              # HTML entry point
├── package.json            # Project dependencies & scripts
├── vite.config.js          # Vite configuration
├── .gitignore              # Ignored files (node_modules, dist, etc.)
├── README.md               # Project documentation
└── src/
    ├── main.jsx            # Application bootstrap & BrowserRouter wrapper
    ├── App.jsx             # Main layout & Route configuration
    ├── index.css           # Global stylesheets & responsive rules
    ├── components/
    │   ├── Navbar.jsx      # Core React-based menu bar with dropdowns
    │   └── Footer.jsx      # Footer component
    └── pages/
        ├── Home.jsx        # Landing page with hero banner & stats
        ├── About.jsx       # About Nova University & leadership
        ├── Academics.jsx   # Degree programs & departments
        ├── Admissions.jsx  # How to apply, eligibility & fees
        ├── Research.jsx    # Research initiatives & projects
        ├── CampusLife.jsx  # Student clubs, facilities & events
        ├── Placements.jsx  # Career placement records & recruiters
        └── Contact.jsx     # Contact info & feedback form
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (v16 or higher) and `npm` installed on your machine.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/coding-shoding/React-Based-Menu-Bar.git
   cd React-Based-Menu-Bar
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Running the Development Server

Start the local Vite development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` (or the port specified in your terminal).

### Building for Production

To create an optimized production bundle:

```bash
npm run build
```

The output will be generated in the `dist/` directory. You can preview the production build locally with:

```bash
npm run preview
```

---

## 🧩 Menu Bar Implementation Details

The core menu bar logic is implemented in [`src/components/Navbar.jsx`](src/components/Navbar.jsx):

```jsx
// Dynamic dropdown state handler
const [openMenu, setOpenMenu] = useState(null);

const handleMenuClick = (menuTitle) => {
  if (openMenu === menuTitle) {
    setOpenMenu(null);
  } else {
    setOpenMenu(menuTitle);
  }
};
```

- Each dropdown item dynamically maps to its target route path.
- State is automatically reset to `null` whenever a menu link or the brand logo is clicked, ensuring a seamless user experience across route changes.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
