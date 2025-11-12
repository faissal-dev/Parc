import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { UserContext } from "../Context/UserContext";
import { Spinner } from "react-bootstrap";
import "../Styles/Header.css"; // Assurez-vous de créer ce fichier CSS
import { CiMenuBurger } from "react-icons/ci";

const Header = () => {
  const { user, loading, logoutUser } = useContext(UserContext);
  const navigate = useNavigate();

  if (loading) {
    return (
      <nav className="custom-navbar">
        <div className="container-fluid">
          <div className="d-flex w-100 justify-content-between align-items-center">
            <NavLink className="navbar-brand" to="/">Parc National de Tazekka</NavLink>
            <Spinner animation="border" size="sm" />
          </div>
        </div>
      </nav>
    );
  }

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  const getDashboardPath = () => {
    return user?.role === 1 ? "/dashboard/admin" : "/dashboard/user";
  };

  return (
    <nav className="custom-navbar">
      <div className="container-fluid">
        <div className="d-flex w-100 justify-content-between align-items-center">
          <NavLink className="navbar-brand brand-glow" to="/">Parc National de Tazekka</NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"><CiMenuBurger/></span>
          </button>
        </div>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link custom-link ${isActive ? "active-link" : ""}`} to="/">
                Accueil
              </NavLink>
            </li>
            {user ? (
              <>
                <li className="nav-item">
                <NavLink className="nav-link custom-link" to="/other-places">
                  Lieux à visiter
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link custom-link" to="/map">
                  Carte intéractive
                </NavLink>
              </li>
                              
              <li className="nav-item dropdown">
    <button
      className="btn btn-light text-dark dropdown-toggle custom-link"
      type="button"
      data-bs-toggle="dropdown"
      aria-expanded="false"
    >
      {user.first_name} {user.last_name}
    </button>
    <ul className="dropdown-menu">
      <li>
        <NavLink className="dropdown-item" to={getDashboardPath()}>
          Profile
        </NavLink>
      </li>
      <li><hr className="dropdown-divider" /></li>
      <li>
        <button className="dropdown-item" onClick={handleLogout}>
          se déconnécter
        </button>
      </li>
                </ul>
              </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link custom-link ${isActive ? "active-link" : ""}`} to="/register">
                    Inscription
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link custom-link ${isActive ? "active-link" : ""}`} to="/login">
                    Se connecter
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
