import './Sports.css'

function Sports() {

  const sports = [

    {
      title:'Football Championship',
      image:'https://images.unsplash.com/photo-1517466787929-bc90951d0974'
    },

    {
      title:'Cricket World Cup',
      image:'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e'
    },

    {
      title:'Olympics 2026',
      image:'https://images.unsplash.com/photo-1517649763962-0c623066013b'
    }

  ]

  return (

    <div className='sports-page'>

      <h1>
        Sports News
      </h1>

      <div className='sports-grid'>

        {
          sports.map((sport,index)=>(

            <div
              className='sports-card'
              key={index}
            >

              <img
                src={sport.image}
                alt='sports'
              />

              <h2>
                {sport.title}
              </h2>

            </div>
          ))
        }

      </div>

    </div>
  )
}

export default Sports