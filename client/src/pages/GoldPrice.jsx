import './GoldPrice.css'

function GoldPrice() {

  const goldRates = [

    {
      city:'Chennai',
      price:'₹9,320 / gram'
    },

    {
      city:'Mumbai',
      price:'₹9,280 / gram'
    },

    {
      city:'Delhi',
      price:'₹9,350 / gram'
    },

    {
      city:'Bangalore',
      price:'₹9,300 / gram'
    }

  ]

  return (

    <div className='gold-page'>

      {/* HERO */}

      <div className='gold-hero'>

        <div className='gold-overlay'>

          <h1>Live Gold Price</h1>

          <p>
            Real-time Gold Market Updates Across India
          </p>

        </div>

      </div>

      {/* LIVE CARD */}

      <div className='gold-container'>

        {
          goldRates.map((item, index) => (

            <div
              className='gold-card'
              key={index}
            >

              <div className='gold-icon'>
                🪙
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

export default GoldPrice