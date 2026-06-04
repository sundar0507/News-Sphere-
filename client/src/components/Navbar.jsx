import { Link } from 'react-router-dom'
import { useState } from 'react'
import { FaBars } from 'react-icons/fa'

import {
  FaUserCircle,
  FaHome,
  FaNewspaper
} from 'react-icons/fa'

import LoginModal from './LoginModal'
import CityDropdown from './CityDropdown'
import SidebarMenu from './SidebarMenu'

function Navbar() {

  const [showLogin, setShowLogin] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  return (
    <>

      <nav className='navbar'>

        {/* LOGO */}
        <div className='menu-btn'>

  <FaBars
    className='menu-icon'
    onClick={() => setShowMenu(true)}
  />

</div>
        <div className='logo'>

          <div className='logo-icon'>
            <FaNewspaper />
          </div>

          <h2>News Sphere</h2>

        </div>
        

        {/* NAV LINKS */}
        <ul className='nav-links'>

          <li>

            <Link to='/' className='home-link'>

              <FaHome className='home-icon' />

              Home

            </Link>

          </li>

          <li>
            <Link to='/live'>
              <span className='live-dot'></span>
              LIVE
            </Link>
          </li>

          <li>
            <Link to='/latest'>Latest</Link>
          </li>

          <li>
            <Link to='/india'>India</Link>
          </li>

          {/* CITY DROPDOWN */}
          <li>
            <CityDropdown />
          </li>

          <li>
            <Link to='/sports'>Sports</Link>
          </li>

          <li>
            <Link to='/education'>Education</Link>
          </li>

        </ul>

       {/* RIGHT SIDE */}
<div className='nav-right'>



          <FaUserCircle
            className='login-icon'
            onClick={() => setShowLogin(true)}
          />

        </div>

      </nav>

      {/* LOGIN MODAL */}
      {
        showLogin && (
          <LoginModal
            close={() => setShowLogin(false)}
          />
        )
      }

      {
  showMenu && (
    <SidebarMenu
      closeMenu={() => setShowMenu(false)}
    />
  )
}

    </>
  )
}

export default Navbar