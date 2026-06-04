import './SilverPrice.css'

function SilverPrice() {

  const silverRates = [

    {
      city:'Chennai',
      price:'₹118 / gram'
    },

    {
      city:'Mumbai',
      price:'₹116 / gram'
    },

    {
      city:'Delhi',
      price:'₹119 / gram'
    },

    {
      city:'Bangalore',
      price:'₹117 / gram'
    }

  ]

  return (

    <div className='silver-page'>

      {/* HERO */}

      <div className='silver-hero'>

        <div className='silver-overlay'>

          <h1>Live Silver Price</h1>

          <p>
            Real-time Silver Market Updates Across India
          </p>

        </div>

      </div>

      {/* LIVE CARD */}

      <div className='silver-container'>

        {
          silverRates.map((item, index) => (

            <div
              className='silver-card'
              key={index}
            >

              <div className='silver-icon'>
                🥈
              </div>

              <h2>{item.city}</h2>

              <h1>{item.price}</h1>

              <span>
                Updated Just Now
              </span>

            </div>
          ))
        }

      </div>

    </div>
  )
}

export default SilverPrice