import { useMemo, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function Navbar() {
  const { user, setUser, shoppingList = [] } = useApp();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const listCount = useMemo(() => {
    return (shoppingList || []).reduce((sum, i) => sum + (i.qty || 1), 0);
  }, [shoppingList]);

  function logout() {
    setUser(null);
    setOpen(false);
    navigate("/login");
  }

  const linkClass = ({ isActive }) =>
    `nav__link ${isActive ? "nav__link--active" : ""}`;

  return (
    <header className="nav">
      <div className="nav__inner">
        <Link to="/" className="nav__brand" onClick={() => setOpen(false)}>
          <span className="nav__logo" aria-hidden>🛍️</span>
          <span className="nav__title">To-Go Grocery</span>
        </Link>

        <button
          className="nav__toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`burger ${open ? "burger--open" : ""}`} />
        </button>

        <nav className={`nav__menu ${open ? "nav__menu--open" : ""}`}>
          <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>
            Home
          </NavLink>

          <NavLink to="/search" className={linkClass} onClick={() => setOpen(false)}>
            Search
          </NavLink>

          <NavLink to="/shopping-list" className={linkClass} onClick={() => setOpen(false)}>
            List
            {listCount > 0 ? <span className="badge">{listCount}</span> : null}
          </NavLink>

          <NavLink to="/pantry" className={linkClass} onClick={() => setOpen(false)}>
            Pantry
          </NavLink>

          <NavLink to="/ai-buddy" className={linkClass} onClick={() => setOpen(false)}>
            AI Buddy
          </NavLink>

          <div className="nav__spacer" />

          {user?.email ? (
            <div className="nav__right">
              <div className="nav__user" title={user.email}>
                <div className="avatar" aria-hidden>
                  {(user?.name?.trim()?.[0] || user.email[0] || "U").toUpperCase()}
                </div>
                <div className="nav__userText">
                  <div className="nav__userName">{user?.name || "Account"}</div>
                  <div className="nav__userEmail">{user.email}</div>
                </div>
              </div>

              <button className="btn btn--muted" type="button" onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="nav__right">
              <NavLink to="/login" className="btn btn--muted" onClick={() => setOpen(false)}>
                Login
              </NavLink>
              <NavLink to="/register" className="btn btn--primary" onClick={() => setOpen(false)}>
                Register
              </NavLink>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
