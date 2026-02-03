import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from "../../context/AuthContext.jsx";
import './navbar.scss';
import avatarText from '../../utils/utils.js';
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n/i18n.js';

const languages = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'HI' },
  { code: 'fr', label: 'FR' },
];

const Navbar = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [openLang, setOpenLang] = useState(false);
  const [currentLang, setCurrentLang] = useState(localStorage.getItem("lang")?.toUpperCase() || "EN"); // 👈 restore from LS
  const dropdownRef = useRef(null);

  useEffect(() => {
    document.title = `My Blog - ${currentLang}`;
  }, [currentLang]);

  const handleLogin = () => {
    navigate('/login');
  };

  const handleSelect = (langLabel, langCode) => {
    setCurrentLang(langLabel);
    setOpenLang(false);
    i18n.changeLanguage(langCode); 
    localStorage.setItem("lang", langCode); 
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="container navbar__container">
        <h2 className="navbar__logo">My Blog</h2>
        <div className="navbar__content">
          <ul className="navbar__links">
            <li className="navbar__item"><Link to="/">{t("000001")}</Link></li>
            <li className="navbar__item"><Link to="/posts">{t("000002")}</Link></li>
            <li className="navbar__item"><Link to="/about">{t("000003")}</Link></li>
          </ul>

          {/* Language Selector */}
          <div className="navbar__lang">
            <button
              className="navbar__lang-toggle"
              onClick={() => setOpenLang(!openLang)}
            >
              {currentLang}
            </button>
            {openLang && (
              <ul className="navbar__lang-list">
                {languages.map((lang) => (
                  <li
                    key={lang.code}
                    className="navbar__lang-item"
                    onClick={() => handleSelect(lang.label, lang.code)}
                  >
                    {lang.label}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Profile */}
          <div className="navbar__profile">
            {!user ? (
              <button
                type="button"
                className="navbar__login-btn"
                onClick={handleLogin}
              >
                Login
              </button>
            ) : (
              <div className="profile-wrapper" ref={dropdownRef}>
                <div
                  className="navbar__profile-avatar"
                  onClick={() => setOpen(!open)}
                >
                  {user?.avatar ? (
                    <img
                      src={user.avatar}
                      alt="Profile"
                      className="navbar__profile-pic"
                    />
                  ) : (
                    <div className="navbar__profile-initials">
                      {avatarText(user?.username)}
                    </div>
                  )}
                </div>

                {open && (
                  <div className="profile-dropdown">
                    <ul>
                      <li><Link to="/profile">Profile</Link></li>
                      <li>
                        <button
                          type="button"
                          className="navbar__logout-btn"
                          onClick={handleLogout}
                        >
                          Logout
                        </button>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
