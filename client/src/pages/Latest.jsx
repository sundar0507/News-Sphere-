import './Latest.css'

function Latest() {

  const latestNews = [

    {
      title: 'India Breaking News',
      image:
        'https://pbs.twimg.com/media/HIADc9xbsAAiErs.jpg',

      desc:
        'The Supreme court in the S.R.Bommai v, Union of india (1994) has categorically held that the floor of the House. This was reiterated in the Rameshwaram prasad case(2006).'
    },

    {
      title: 'World News Headlines',
      image:
        'https://images.unsplash.com/photo-1495020689067-958852a7765e',

      desc:
        'Global headlines including politics, sports and technology.'
    },

    {
      title: 'Election Live Updates',
      image:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a',


      desc:
        'Election campaigns and voting updates from all states.'
    },

    {
      title: 'Education News Today',
      image:
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f',

      desc:
        'Education updates, exams and international student news.'
    }

  ]

  return (

    <div className='latest-page'>

      {/* HEADER */}

      <div className='latest-header'>

        <h1>Latest News </h1>

        <p>
          Trending breaking news and live updates today
        </p>

      </div>

      {/* NEWS GRID */}

      <div className='latest-grid'>

        {
          latestNews.map((news, index) => (

            <div
              className='latest-card'
              key={index}
            >

              {/* IMAGE */}

              <img
                src={news.image}
                alt='news'
              />

              {/* CONTENT */}

              <div className='latest-content'>

                <h2>{news.title}</h2>

                <p>{news.desc}</p>

                {/* VIDEO */}

                <iframe
                  src={news.video}
                  title='latest-news-video'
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

export default Latest