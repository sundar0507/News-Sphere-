import './Footer.css'

import {
  FaTwitter,
  FaInstagram,
  FaPinterestP,
  FaEnvelope
} from 'react-icons/fa'

function Footer() {


  return (

    <footer className='footer'>

      <div className='footer-container'>

        {/* LEFT */}

        <div className='footer-about'>

          <h2>
            NEWS SPHERE
          </h2>

          <h3>
            THE ART OF PUBLISHING
          </h3>

          <p>
            Stay updated with breaking news, politics,
            technology, education, sports and live
            updates from India and around the world.
          </p>

          <div className='social-icons'>

            <FaTwitter />

            <FaInstagram />

            <FaPinterestP />

          </div>

        </div>

        {/* CENTER */}

        <div className='footer-newsletter'>

          <h2>
            Newsletter
          </h2>

          <p>
            Get daily trending headlines and breaking
            updates directly to your email.
          </p>

          <div className='newsletter-box'>

            <input
              type='email'
              placeholder='Email Address'
            />

            <FaEnvelope className='mail-icon' />

          </div>

        </div>

       {/* RIGHT */}

<div className='footer-links-section'>

  <h2>
    Quick Links
  </h2>

  <div className='footer-column-links'>

    <span>About Us</span>

    <span>Advertise</span>

    <span>Channels</span>

    <span>Disclaimer</span>

    <span>Feedback</span>

    <span>Terms & Conditions</span>

    <span>Partner Contacts</span>

  </div>

</div>

      </div>

      {/* BOTTOM */}

      <div className='footer-bottom'>

        <p>
          Copyright ©2026 All rights reserved |
          News Sphere
        </p>

        <div className='footer-links'>

          <span>TERMS OF USE</span>

          <span>PRIVACY POLICY</span>

          <span>CONTACT</span>

        </div>

      </div>

    </footer>
  )
}

export default Footer