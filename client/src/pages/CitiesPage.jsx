import { Link } from 'react-router-dom'

import './CitiesPage.css'

function CitiesPage() {

  const cities = [

    {
      name: 'Chennai',
      image:
        'https://images.unsplash.com/photo-1582510003544-4d00b7f74220'
    },

    {
      name: 'Mumbai',
      image:
        'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7'
    },

    {
      name: 'Delhi',
      image:
        'https://images.unsplash.com/photo-1587474260584-136574528ed5'
    },

    {
      name: 'Bangalore',
      image:
        'https://images.unsplash.com/photo-1596176530529-78163a4f7af2'
    },

    {
      name: 'Hyderabad',
      image:
        'https://images.unsplash.com/photo-1566552881560-0be862a7c445'
    },

    {
      name: 'Kolkata',
      image:
        'https://images.unsplash.com/photo-1558431382-27e303142255'
    },

    {
      name: 'Jaipur',
      image:
        'https://images.unsplash.com/photo-1477587458883-47145ed94245'
    },

    {
      name: 'Goa',
      image:
        'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2'
    },

    {
      name: 'Kerala',
      image:
        'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944'
    }

  ]

  return (

    <div className='cities-page'>

      {/* HERO */}

      <div className='cities-hero'>

        <div className='cities-overlay'>

          <h1>Explore Indian Cities</h1>

          <p>
            Live News • Trending Stories • Videos • Local Updates
          </p>

        </div>

      </div>

      {/* GRID */}

      <div className='cities-grid'>

        {
          cities.map((city, index) => (

            <Link
              to={`/city/${city.name}`}
              className='cities-card'
              key={index}
            >

              <img
                src={city.image}
                alt={city.name}
              />

              <div className='cities-content'>

                <h2>{city.name}</h2>

                <button>
                  Explore News
                </button>

              </div>

            </Link>
          ))
        }

      </div>

    </div>
  )
}

export default CitiesPage