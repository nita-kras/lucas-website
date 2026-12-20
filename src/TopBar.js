import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './TopBar.css';

const TopBar = () => {
  const { pathname } = useLocation();

  // "Works" is highlighted only on the gallery page, not on individual work pages
  const worksActive = pathname.startsWith('/gallery');
  const infoActive = pathname.startsWith('/info');

  return (
    <>
      <div className="site-topbar">
        <Link to="/" className="site-topbar-logo-link">
          <img
            src={`${process.env.PUBLIC_URL}/my_logo.png`}
            alt="Logo"
            className="site-topbar-logo"
          />
        </Link>

        <div className="site-topbar-buttons">
          <Link
            to="/gallery"
            className={`site-topbar-button ${worksActive ? 'active' : ''}`}
          >
            Works
          </Link>
          <Link
            to="/info"
            className={`site-topbar-button ${infoActive ? 'active' : ''}`}
          >
            Info
          </Link>
        </div>
      </div>
      {/* Takes up the bar's space in the page, since the bar itself is fixed */}
      <div className="site-topbar-spacer" />
    </>
  );
};

export default TopBar;