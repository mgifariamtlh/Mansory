import React, { useRef, useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar2.css";

const Sidebar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [collapsed, setCollapsed] = useState(false);
  const dropdownRefs = {
    services: useRef(null),
    bookmarks: useRef(null),
  };

  // Collapse sidebar by default on small screens
  useEffect(() => {
    if (window.innerWidth <= 1024) {
      setCollapsed(true);
    }
  }, []);

  const toggleDropdown = (key) => {
    setActiveDropdown((prev) => (prev === key ? null : key));
  };

  const toggleSidebar = () => {
    setCollapsed((prev) => !prev);
    setActiveDropdown(null); // Close all dropdowns when toggling
  };

  const getMenuStyle = (key) => {
    const ref = dropdownRefs[key]?.current;
    if (ref) {
      return {
        height: activeDropdown === key ? `${ref.scrollHeight}px` : "0px",
        overflow: "hidden",
        transition: "height 0.3s ease",
      };
    }
    return {};
  };

  return (
    <>
      {/* Tombol menu sidebar (mobile) */}
      <button className="sidebar-menu-button" onClick={toggleSidebar}>
        <span className="material-symbols-rounded">menu</span>
      </button>

      <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
        <header className="sidebar-header">
          <NavLink to="/" className="header-logo">
            <img src="/images/logo.png" alt="Logo" />
          </NavLink>
          <span className="label-logo">MANSORY</span>
          <button className="sidebar-toggler" onClick={toggleSidebar}>
            <span className="material-symbols-rounded">chevron_left</span>
          </button>
        </header>

        <nav className="sidebar-nav">
          <ul className="nav-list primary-nav">
            <li className="nav-item">
              <NavLink to="/" className="nav-link">
                <span className="material-symbols-rounded">dashboard</span>
                <span className="nav-label">Dashboard</span>
              </NavLink>
            </li>

            {/* Dropdown: Services */}
            <li
              className={`nav-item dropdown-container ${
                activeDropdown === "services" ? "open" : ""
              }`}
            >
              <div
                className="nav-link"
                onClick={() => toggleDropdown("services")}
              >
                <span className="material-symbols-rounded">calendar_today</span>
                <span className="dropdown-label">
                  <span className="nav-label">Services</span>
                  <span className="dropdown-icon material-symbols-rounded">
                    keyboard_arrow_down
                  </span>
                </span>
              </div>
              <ul
                className="dropdown-menu"
                ref={dropdownRefs.services}
                style={getMenuStyle("services")}
              >
                <li>
                  <a href="#" className="dropdown-link">
                    IT Consulting
                  </a>
                </li>
                <li>
                  <a href="#" className="dropdown-link">
                    Cloud Solutions
                  </a>
                </li>
                <li>
                  <a href="#" className="dropdown-link">
                    Mobile Apps
                  </a>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <NavLink to="/notifications" className="nav-link">
                <span className="material-symbols-rounded">notifications</span>
                <span className="nav-label">Notifications</span>
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/resources" className="nav-link">
                <span className="material-symbols-rounded">local_library</span>
                <span className="nav-label">Resources</span>
              </NavLink>
            </li>

            {/* Dropdown: Bookmarks */}
            <li
              className={`nav-item dropdown-container ${
                activeDropdown === "bookmarks" ? "open" : ""
              }`}
            >
              <div
                className="nav-link dropdown-toggle"
                onClick={() => toggleDropdown("bookmarks")}
              >
                <span className="material-symbols-rounded">star</span>
                <span className="dropdown-label">
                  <span className="nav-label">Bookmarks</span>
                  <span className="dropdown-icon material-symbols-rounded">
                    keyboard_arrow_down
                  </span>
                </span>
              </div>
              <ul
                className="dropdown-menu"
                ref={dropdownRefs.bookmarks}
                style={getMenuStyle("bookmarks")}
              >
                <li>
                  <a href="#" className="dropdown-link">
                    Saved Tutorials
                  </a>
                </li>
                <li>
                  <a href="#" className="dropdown-link">
                    Favorite Blogs
                  </a>
                </li>
                <li>
                  <a href="#" className="dropdown-link">
                    Resource Guides
                  </a>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <NavLink to="/extensions" className="nav-link">
                <span className="material-symbols-rounded">extension</span>
                <span className="nav-label">Extensions</span>
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/settings" className="nav-link">
                <span className="material-symbols-rounded">settings</span>
                <span className="nav-label">Settings</span>
              </NavLink>
            </li>
          </ul>

          <ul className="nav-list secondary-nav">
            <li className="nav-item">
              <NavLink to="/support" className="nav-link">
                <span className="material-symbols-rounded">help</span>
                <span className="nav-label">Support</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/logout" className="nav-link">
                <span className="material-symbols-rounded">logout</span>
                <span className="nav-label">Sign Out</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
