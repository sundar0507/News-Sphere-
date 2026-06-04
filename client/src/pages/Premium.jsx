import './Premium.css'

function Premium() {

  const plans = [

    {
      title: 'Basic Plan',
      monthly: '₹199',
      yearly: '₹1999',
      features: [
        'Live News Access',
        'HD Streaming',
        'Daily Headlines'
      ]
    },

    {
      title: 'Pro Plan',
      monthly: '₹499',
      yearly: '₹4999',
      features: [
        'Ad Free Experience',
        'Premium Articles',
        'World News Access'
      ]
    },

    {
      title: 'Ultimate Plan',
      monthly: '₹999',
      yearly: '₹9999',
      features: [
        'Exclusive Interviews',
        '4K Live Streaming',
        'Unlimited Premium Access'
      ]
    }

  ]

  return (

    <div className='premium-page'>

      {/* HEADER */}

      <div className='premium-header'>

        <h1>
          Premium Subscription Plans
        </h1>

        <p>
          Choose your perfect News Sphere premium experience
        </p>

      </div>

      {/* PLANS */}

      <div className='premium-grid'>

        {
          plans.map((plan, index) => (

            <div
              className='premium-card'
              key={index}
            >

              <h2>
                {plan.title}
              </h2>

              <div className='price-box'>

                <h3>
                  Monthly
                </h3>

                <span>
                  {plan.monthly}
                </span>

              </div>

              <div className='price-box'>

                <h3>
                  Yearly
                </h3>

                <span>
                  {plan.yearly}
                </span>

              </div>

              <ul>

                {
                  plan.features.map((feature, i) => (

                    <li key={i}>
                      ✔ {feature}
                    </li>
                  ))
                }

              </ul>

              <button>
                Subscribe Now
              </button>

            </div>
          ))
        }

      </div>

    </div>
  )
}

export default Premium