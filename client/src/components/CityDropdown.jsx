
import { Link } from 'react-router-dom'

import './CityDropdown.css'

function CityDropdown() {

  return (

    <div
      className='city-dropdown-container'>

      <Link to='/cities'>
        <button className='city-btn'>
          Cities 
        </button>
      </Link>

    </div>
  )
}

export default CityDropdown