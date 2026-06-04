import { useParams } from 'react-router-dom'

import './CityNews.css'

function CityNews() {

  const { city } = useParams()

  const cityNewsData = {

    Chennai: {
      image:
        'https://images.unsplash.com/photo-1582510003544-4d00b7f74220',

      video:
        'https://www.youtube.com/embed/lol-7JYI6zw',

      desc:
        'Latest Chennai weather, education and local breaking news updates.'
    },

    Mumbai: {
      image:
        'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7',

      video:
        'https://www.youtube.com/embed/Bbstec5LaA4',

      desc:
        'Mumbai stock market, Bollywood and business live updates.'
    },

    Delhi: {
      image:
        'https://images.unsplash.com/photo-1587474260584-136574528ed5',

      video:
        'https://www.youtube.com/embed/WB-y7_ymPJ4',

      desc:
        'Delhi parliament and political breaking news coverage.'
    },

    Bangalore: {
      image:
        'https://images.unsplash.com/photo-1596176530529-78163a4f7af2',

      video:
        'https://www.youtube.com/embed/9Auq9mYxFEE',

      desc:
        'Technology, startup and AI ecosystem updates from Bangalore.'
    },

    Hyderabad: {
      image:
        'https://images.unsplash.com/photo-1566552881560-0be862a7c445',

      video:
        'https://www.youtube.com/embed/Bbstec5LaA4',

      desc:
        'Hyderabad city news, IT sector and public updates today.'
    },

    Kolkata: {
      image:
        'https://images.unsplash.com/photo-1558431382-27e303142255',

      video:
        'https://www.youtube.com/embed/WB-y7_ymPJ4',

      desc:
        'Kolkata cultural events and city breaking news coverage.'
    }

  }

  const currentCity = cityNewsData[city]

  return (

    <div className='city-news-page'>

      {/* HERO */}

      <div
        className='city-hero'
        style={{
          backgroundImage:
          `linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.8)),
          url(${currentCity.image})`
        }}
      >

        <div className='city-overlay'>

          <h1>{city} News</h1>

          <p>
            Live updates and breaking news from {city}
          </p>

        </div>

      </div>

      {/* CONTENT */}

      <div className='city-content-wrapper'>

        {/* IMAGE CARD */}

        <div className='city-image-card'>

          <img
            src={currentCity.image}
            alt={city}
          />

        </div>

        {/* VIDEO CARD */}

        <div className='city-video-card'>

          <iframe
            src={currentCity.video}
            title='city-news-video'
            allowFullScreen
          ></iframe>

          <div className='city-video-content'>

            <h2>{city} Breaking News</h2>

            <p>
              {currentCity.desc}
            </p>

            <button>
              Watch Live
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default CityNews