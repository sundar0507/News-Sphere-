import { Link } from 'react-router-dom'

import {

  FaTimes,
  FaSearch,
  FaTv,
  FaMapMarkerAlt,
  FaCloudSun,
  FaVideo,
  FaPodcast,
  FaFutbol,
  FaBell,
  FaCrown,
  FaMoneyBillWave,
  FaCoins,
  FaUserCircle

} from 'react-icons/fa'

import './SidebarMenu.css'

function SidebarMenu({ closeMenu }) {

  return (

    <div className='sidebar-menu'>

      {/* TOP */}

      <div className='sidebar-top'>

        <h1>
          NEWS SPHERE
        </h1>

        <button onClick={closeMenu}>
          <FaTimes />
        </button>

      </div>

      {/* SEARCH */}

      <div className='sidebar-search'>

        <FaSearch className='search-icon' />

        <input
          type='text'
          placeholder='Search News...'
          onKeyDown={(e) => {

            if(e.key === 'Enter'){

              window.location.href =
              `/search/${e.target.value}`

            }

          }}
        />

      </div>

      {/* LANGUAGE */}

      <div className='sidebar-section'>

        <h2>
          CHOOSE YOUR LANGUAGE
        </h2>

        <div className='destination-links'>

          <span>Tamil</span>
          <span>English</span>
          <span>Hindi</span>

        </div>

      </div>

      {/* NEWS UPDATES */}

      <div className='sidebar-section'>

        <h2>
          NEWS UPDATES
        </h2>

        <div className='sidebar-grid'>

          <Link to='/live' className='sidebar-card'>

            <FaTv />

            <span>Live TV</span>

          </Link>

          <Link to='/india' className='sidebar-card'>

            <FaMapMarkerAlt />

            <span>India</span>

          </Link>

          <Link to='/weather' className='sidebar-card active-card'>

            <FaCloudSun />

            <span>Weather</span>

          </Link>

          <Link to='/latest' className='sidebar-card'>

            <FaVideo />

            <span>Video</span>

          </Link>

          <Link to='/podcast' className='sidebar-card'>

            <FaPodcast />

            <span>Podcast</span>

          </Link>

          <Link to='/sports' className='sidebar-card'>

            <FaFutbol />

            <span>Sports News</span>

          </Link>

        </div>

      </div>

      {/* MORE */}

      <div className='sidebar-section'>

        <h2>
          MORE UPDATES
        </h2>

        <div className='sidebar-grid'>

          <Link to='/gold' className='sidebar-card'>

            <FaMoneyBillWave />

            <span>Gold Prize</span>

          </Link>

          <Link to='/silver' className='sidebar-card'>

            <FaCoins />

            <span>Silver Prize</span>

          </Link>

          <Link to='/notifications' className='sidebar-card'>

            <FaBell />

            <span>Notifications</span>

          </Link>

          <Link to='/premium' className='sidebar-card'>

            <FaCrown />

            <span>Upgrade Plans</span>

          </Link>

          <Link to='/profile' className='sidebar-card'>

            <FaUserCircle />

            <span>Profile</span>

          </Link>

          <Link to='/cities' className='sidebar-card'>

            <FaMapMarkerAlt />

            <span>Cities</span>

          </Link>

        </div>

      </div>

    </div>

  )
}

export default SidebarMenu