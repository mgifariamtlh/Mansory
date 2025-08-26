import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css"; 

const Sidebar = () => {

  const location = useLocation(); // untuk highlight menu aktif

  const isActive = (path) => location.pathname === path;
  return (
    <aside className="sidebar">
      <div className="logo">
        <img src="/images/logo.png" width={5} alt="logo" />
        <h2>Mansory</h2>
      </div>
      <ul className="links">
        <h4>Main Menu</h4>
        <li className={isActive("/") ? "active" : ""}>
          <span className="material-symbols-outlined">dashboard</span>
          <Link to="/">Dashboard</Link>
        </li>
        <li>
          <span className="material-symbols-outlined">checklist</span>
          <a href="/todo">Todo List</a>
        </li>
        <li>
          <span className="material-symbols-outlined">flag</span>
          <a href="#">Reports</a>
        </li>
        <hr />
        <h4>Advanced</h4>
        <li>
        <span class="material-symbols-outlined">explore</span>
          <a href="#">Explore</a>
        </li>
        <li>
        <span class="material-symbols-outlined">add_box</span>
          <a href="#">Create</a>
        </li>
        <li>
        <span class="material-symbols-outlined">notifications</span>
          <a href="#">Notification</a>
        </li>
        {/* <li>
          <span className="material-symbols-outlined">pacemaker</span>
          <a href="#">Theme Maker</a>
        </li>
        <li>
          <span className="material-symbols-outlined">monitoring</span>
          <a href="#">Analytic</a>
        </li> */}
        <hr />
        <h4>Account</h4>
        <li>
          <span className="material-symbols-outlined">bar_chart</span>
          <a href="#">Overview</a>
        </li>
        <li>
          <span className="material-symbols-outlined">mail</span>
          <a href="#">Message</a>
        </li>
        <li>
          <span className="material-symbols-outlined">settings</span>
          <a href="#">Settings</a>
        </li>
        <li className="logout-link">
          <span className="material-symbols-outlined">logout</span>
          <a href="#">Logout</a>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
