import { Link } from 'react-router-dom'

import { FaHome } from 'react-icons/fa'

import './HomeButton.css'

function HomeButton() {

  return (

    <Link
      to='/'
      className='home-btn'
    >

      <FaHome />

      <span>
        Home
      </span>

    </Link>
  )
}

export default HomeButton