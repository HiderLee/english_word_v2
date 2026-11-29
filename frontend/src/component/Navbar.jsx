
import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const menus = [
    { name: "홈", path: "/", icon: "⌂" },
    { name: "단어 등록", path: "/words", icon: "✎" },
    { name: "문제 풀기", path: "/quiz", icon: "✦" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-logo">
          Word<span>Flow</span>
        </NavLink>

        <nav className="navbar-menu">
          {menus.map((menu) => (
            <NavLink
              key={menu.path}
              to={menu.path}
              end={menu.path === "/"}
              className={({ isActive }) =>
                `navbar-link ${isActive ? "active" : ""}`
              }
            >
              <span className="navbar-icon">{menu.icon}</span>
              {menu.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
