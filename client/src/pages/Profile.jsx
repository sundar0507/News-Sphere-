import { useLocation } from 'react-router-dom'

import './Profile.css'

function Profile() {

  const location = useLocation()

  const user = location.state

  return (

    <div className='profile-page'>

      <div className='profile-card'>

        <div className='profile-top'>

          <img
            src='https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
            alt='user'
          />

          <h1>
            Welcome {user?.name}
          </h1>

        </div>

        <div className='profile-info'>

          <div className='profile-box'>
            <h3>Email</h3>
            <p>{user?.email}</p>
          </div>

          <div className='profile-box'>
            <h3>Country</h3>
            <p>{user?.country}</p>
          </div>

          <div className='profile-box'>
            <h3>Language</h3>
            <p>{user?.language}</p>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Profile