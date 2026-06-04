import './WeatherPage.css'

function WeatherPage() {

  return (

    <div className='weather-page'>

      {/* HERO */}

      <div className='weather-hero'>

        <div className='weather-overlay'>

          <h1>
            Chennai Weather
          </h1>

          <p>
            Live weather updates and forecast
          </p>

        </div>

      </div>

      {/* WEATHER */}

      <div className='weather-widget-container'>

        <iframe
          src='https://www.meteoblue.com/en/weather/widget/daily/chennai_india_1264527?geoloc=fixed&days=7&tempunit=C&windunit=kmh&layout=image'
          frameBorder='0'
          scrolling='NO'
          className='weather-frame'
          title='weather'
        ></iframe>

      </div>

      {/* CARDS */}

      <div className='weather-cards'>

        <div className='weather-card'>

          <h2>Humidity</h2>

          <p>72%</p>

        </div>

        <div className='weather-card'>

          <h2>Wind Speed</h2>

          <p>12 km/h</p>

        </div>

        <div className='weather-card'>

          <h2>Condition</h2>

          <p>Mostly Sunny</p>

        </div>

      </div>

    </div>
  )
}

export default WeatherPage