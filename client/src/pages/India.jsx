import './India.css'

function India() {

  const indiaNews = [

    {
      title: 'Delhi News Updates',
      image:
        'https://images.unsplash.com/photo-1587474260584-136574528ed5',

      video:
        'https://www.youtube.com/embed/3KgWA9F6m84',

      desc:
        'LDelhi is on high alert following intelligence inputs warning of potential terror attacks using improvised explosive devices (IEDs) at key installations.'
    },

     {
      title: 'Bangalore Technology News',
      image:
        'https://images.unsplash.com/photo-1596176530529-78163a4f7af2',

      video:
        'https://www.youtube.com/embed/zHKvYp2GeLs',

      desc:
        'Technology, AI and startup ecosystem news from Bangalore.'
    },

    {
      title: 'Chennai Today News',
      image:
        'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7',

      video:
        'https://www.youtube.com/embed/4e3tN1lT76c',

      desc:
        'Political, TN2026 and Election news from Chennai.'
    },

    {
      title: 'Chennai Weather',
      image:
        'https://images.unsplash.com/photo-1582510003544-4d00b7f74220',

      video:
        'https://www.youtube.com/embed/_i2q02zJW4g',

      desc:
        'Rainfall and public news updates from Chennai.'
    },

  ]

  return (

    <div className='india-page'>

      {/* HEADER */}

      <div className='india-header'>

        <h1>India News</h1>

        <p>
          Breaking news and live updates from all over India
        </p>

      </div>

      {/* NEWS GRID */}

      <div className='india-grid'>

        {
          indiaNews.map((news, index) => (

            <div
              className='india-card'
              key={index}
            >

              {/* IMAGE */}

              <img
                src={news.image}
                alt='india-news'
              />

              {/* CONTENT */}

              <div className='india-content'>

                <h2>{news.title}</h2>

                <p>{news.desc}</p>

                {/* VIDEO */}

                <iframe
                  src={news.video}
                  title='india-news-video'
                  allowFullScreen
                ></iframe>

              </div>

            </div>
          ))
        }

      </div>

    </div>
  )
}

export default India