import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Info.css';
import { useNavigate } from 'react-router-dom';


const Info = () => {
  const navigate = useNavigate();
  const [showAssistants, setShowAssistants] = useState(false); // ← toggle state

  const toggleAssistants = () => setShowAssistants(!showAssistants);

  return (
    <div className="info-page">
<div className="topbar">
  <div></div> {/* Empty div to create space on the left */}

  <img
    src={`${process.env.PUBLIC_URL}/NameLogo.jpg`}
    alt="Logo"
    className="topbar-logo"
    onClick={() => navigate('/gallery')}
    style={{ cursor: 'pointer' }}
  />

  <Link to="/gallery" className="topbar-button gallery-button">
    Works
  </Link>
</div>


      <div className="info-content">
        <div className="info-text">

          {/* Selected Exhibitions & Awards Section */}
          <div>
            <p><strong>SELECTED EXHIBITIONS & AWARDS:</strong></p>
            <ul className="employment-list">
              <li><a href="https://www.stanleypickergallery.org/programme/lobby-palatability/" target="_blank" rel="noopener noreferrer">‘Palatability’, Stanley Picker, 2022</a></li>
              <li style={{ color: 'blue' }}>Goldsmiths Exchange Exhibition, HFBK, 2024</li>
              <li><a href="https://www.gold.ac.uk/degree-shows/student-work/warmth-by-lucas-taberna-/" target="_blank" rel="noopener noreferrer">Goldsmiths degree show, Laurie Grove Baths, 2026</a></li>
              <li><a href="https://puristgallery.uk/i-want-another-chance" target="_blank" rel="noopener noreferrer">‘I want another chance’, purist, 2026</a></li>
              <li><a href="https://www.portobellofilmfestival.com" target="_blank" rel="noopener noreferrer">Screening of ‘A Thousand Deaths’, Portobello Film Festival, 2026</a></li>
              <li><a href="https://www.londonartcollective.com/whats-on/after-the-centre-the-invisible-forces-of-our-time" target="_blank" rel="noopener noreferrer">‘After the centre’, London Art Collective at The Bomb Factory, 2026</a></li>
              <li style={{ color: 'blue' }}>Recipient of V22 Studio Scholarship</li>
            </ul>
          </div>

          <div className="space-between"></div>

          {/* Education Section */}
          <div>
            <p><strong>EDUCATION:</strong></p>
            <ul className="employment-list">
              <li>BA (HONS) FINE ART, GOLDSMITHS UNIVERSITY</li>
              <li>DISTINCTION, FOUNDATION DIPLOMA, KINGSTON UNIVERSITY</li>
            </ul>
          </div>

          <div className="space-between"></div>

          {/* Past Employment Section */}
          <p><strong>PAST EMPLOYMENT:</strong></p>
          <ul className="employment-list">

          <li className="dropdown-header" onClick={toggleAssistants}>
  <span>{showAssistants ? '▲' : '▼'}</span> Assisting Set and Production Designers
</li>


{showAssistants && (
  <ul className="nested-list">
    <li><a href="https://www.timur-celikdag.com/#all" target="_blank" rel="noopener noreferrer">Timur Celikdag</a></li>
    <li><a href="https://thomasdanbury.com" target="_blank" rel="noopener noreferrer">Thomas Danbury</a></li>
    <li><a href="https://ranafadavi.com" target="_blank" rel="noopener noreferrer">Rana Fadavi</a></li>
    <li><a href="https://www.thesetstylist.com" target="_blank" rel="noopener noreferrer">Lee Flude</a></li>
    <li><a href="https://amyfriend.co.uk" target="_blank" rel="noopener noreferrer">Amy Friend</a></li>
    <li><a href="https://www.luxartists.net/artists/gini-godwin" target="_blank" rel="noopener noreferrer">Gini Godwin</a></li>
    <li><a href="https://www.elena-isolini.com" target="_blank" rel="noopener noreferrer">Elena Isolin</a></li>
    <li><a href="https://www.minititle.com/lisa-jahovic" target="_blank" rel="noopener noreferrer">Lisa Jahovic</a></li>
    <li><a href="https://themagnetagency.com/artists/alexandra-leavey" target="_blank" rel="noopener noreferrer">Alexandra Leavey</a></li>
    <li><a href="https://annalomax.com" target="_blank" rel="noopener noreferrer">Anna Lomax</a></li>
    <li><a href="https://samuelpidgen.com" target="_blank" rel="noopener noreferrer">Samuel Pidgen</a></li>
    <li><a href="https://paulinapiipponen.com" target="_blank" rel="noopener noreferrer">Paulina Piipponen</a></li>
    <li><a href="https://tomschneider.info/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnghySnyGVIB8jgyvvMmvSOIYzON1CKIc8r7Xo19_kfhkDIyoCCdsG0tmQ9IM_aem_TqioAraK_eJ7T9X1jmTEWw" target="_blank" rel="noopener noreferrer">Tom Schneider </a></li>
    <li><a href="https://www.maxwell-randall.com" target="_blank" rel="noopener noreferrer">Max Randall</a></li>
    <li><a href="https://www.phoebeshakespeare.com" target="_blank" rel="noopener noreferrer">Phoebe Shakespeare</a></li>
    <li><a href="https://www.joshstovell.com" target="_blank" rel="noopener noreferrer">Josh Stovell</a></li>
    <li><a href="https://themagnetagency.com/artists/roxy-walton" target="_blank" rel="noopener noreferrer">Roxy Walton</a></li>
    <li><a href="https://www.charlottewales.com" target="_blank" rel="noopener noreferrer">Charlotte Wales</a></li>
    <li><a href="https://www.lucywebster.co.uk" target="_blank" rel="noopener noreferrer">Lucy Webster</a></li>
  </ul>
)}


            {/* Remaining Companies */}
            <li><a href="http://renway.net" target="_blank" rel="noopener noreferrer">Carbon Way</a></li>
            <li><a href="https://www.archbronze.com" target="_blank" rel="noopener noreferrer">Arch Bronze</a></li>
            <li><a href="https://www.pep-ltd.co.uk" target="_blank" rel="noopener noreferrer">PEP</a></li>
            <li><a href="http://www.taoh.es" target="_blank" rel="noopener noreferrer">Taoh Motorecambios</a></li>
            <li><a href="https://www.paulsmith.com/uk/discover" target="_blank" rel="noopener noreferrer">Paul Smith</a></li>
            <li><a href="https://thefootsoldiers.com" target="_blank" rel="noopener noreferrer">The Foot Soldiers</a></li>
          </ul>
          {/* Email Section */}
          <p><strong>EMAIL:</strong></p>
          <p>
            <a href="mailto:kastaberna@gmail.com" className="email-link">kastaberna@gmail.com</a>
          </p>

          <div className="space-between"></div>

          <p><strong>INSTAGRAM:</strong></p>
          <p>
            <a
              href="https://www.instagram.com/lucastaberna1/"
              className="email-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              @lucastaberna1
            </a>
          </p>

          {/* Credits */}
          <p className="credits">
  <a href="https://www.linkedin.com/in/nita-krasniqi/" target="_blank" rel="noopener noreferrer">
    Website made by Nita Krasniqi
  </a>
</p>


        </div>
      </div>
    </div>
  );
};

export default Info;