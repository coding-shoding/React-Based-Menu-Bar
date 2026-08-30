import { useState } from "react";
import { Link } from "react-router-dom";

const menus = [
  {
    title: "About Us",
    items: [
      { label: "University", path: "/about" },
      { label: "Vision & Mission", path: "/about" },
      { label: "Leadership", path: "/about" }
    ]
  },
  {
    title: "Academics",
    items: [
      { label: "Programs", path: "/academics" },
      { label: "Departments", path: "/academics" },
      { label: "Academic Calendar", path: "/academics" }
    ]
  },
  {
    title: "Admissions",
    items: [
      { label: "How to Apply", path: "/admissions" },
      { label: "Eligibility", path: "/admissions" },
      { label: "Fees", path: "/admissions" }
    ]
  },
  {
    title: "Campus Life",
    items: [
      { label: "Clubs", path: "/campus-life" },
      { label: "Facilities", path: "/campus-life" },
      { label: "Events", path: "/campus-life" }
    ]
  }
];

function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);

  const handleMenuClick = (menuTitle) => {
    if (openMenu === menuTitle) {
      setOpenMenu(null);
    } else {
      setOpenMenu(menuTitle);
    }
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo" onClick={() => setOpenMenu(null)}>
        NOVA<span>UNIVERSITY</span>
      </Link>

      <nav>
        <Link to="/" onClick={() => setOpenMenu(null)}>
          Home
        </Link>

        {menus.map((menu) => (
          <div className="nav-dropdown" key={menu.title}>
            <button
              className="nav-dropdown-button"
              onClick={() => handleMenuClick(menu.title)}
            >
              {menu.title}{" "}
              <span>{openMenu === menu.title ? "▲" : "▼"}</span>
            </button>

            {openMenu === menu.title && (
              <div className="dropdown-menu">
                {menu.items.map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => setOpenMenu(null)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}

        <Link to="/research" onClick={() => setOpenMenu(null)}>
          Research
        </Link>

        <Link to="/placements" onClick={() => setOpenMenu(null)}>
          Placements
        </Link>

        <Link to="/contact" onClick={() => setOpenMenu(null)}>
          Contact Us
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;