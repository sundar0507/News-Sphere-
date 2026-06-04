import './LiveNews.css'

function LiveNews() {

  const liveVideos = [

    {
      title: 'TamilNadu Live News',
      video:
        'https://www.youtube.com/embed/Bbstec5LaA4'
    },

    {
      title: 'Breaking News',
      video:
        'https://www.youtube.com/embed/pkFDQL4KG9I'
    },

    {
      title: 'Live Updates',
      video:
        'https://www.youtube.com/embed/8kjza8MzPXE'
    },

    {
      title: 'News Live',
      video:
        'https://www.youtube.com/embed/gynWNinqmjw'
    },

    {
      title: 'India News Live',
      video:
        'https://www.youtube.com/embed/uoK1dFpMo98'
    },

     {
      title: 'India Today TV Live',
      video:
        'https://www.youtube.com/embed/sYZtOFzM78M'
    }

  ]

  return (

    <div className='live-news-page'>

      {/* HEADER */}

      <div className='live-header'>

        <h1>
          🔴 LIVE NEWS CHANNELS
        </h1>

        <p>
          Watch multiple live news channels and breaking updates
        </p>

      </div>

      {/* VIDEO GRID */}

      <div className='live-video-grid'>

        {
          liveVideos.map((item, index) => (

            <div
              className='live-video-card'
              key={index}
            >

              <iframe
                src={item.video}
                title='live-news'
                allowFullScreen
              ></iframe>

              <div className='live-video-content'>

                <h2>{item.title}</h2>

                <span className='live-status'>
                  🔴 LIVE STREAMING
                </span>

              </div>

            </div>
          ))
        }

      </div>

    </div>
  )
}

export default LiveNews