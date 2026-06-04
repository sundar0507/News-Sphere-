import './BottomNewsVideos.css'

function BottomNewsVideos() {

  const videos = [

    {
      title: 'India Election Breaking Updates',
      description:
        'cm vijay meets mk stalin at his house | vijay meets stalin | mk stalin latest news | dmk | tvk vijay | cm vijay latest update | tamil nadu politics .',

      video:
        'https://www.youtube.com/embed/SV4dV9wH12o'
    },

    {
      title: 'World News Headlines Today',
      description:
        'Iran says it has sent its response to US proposals to end the war - Pakistani mediators say it has been passed on to Washington, but did not give further details.',

      video:
        'https://www.youtube.com/embed/qPnJBQXKLjY'
    },

     {
      title: 'Football News Today',
      description:
        'Arsenal will officially lift the Premier League trophy on the final day of the season on Sunday at Selhurst Park against Crystal Palace.',

      video:
        'https://www.youtube.com/embed/KH_2M5JPN5o'
    },

     {
      title: 'IPL 2026 Latest News',
      description:
        'சூர்யவன்ஷி அதிரடி - LSG-யை எளிதாக வீழ்த்திய RR | Rajasthan Royals vs LSG | IPL2026 .',

      video:
        'https://www.youtube.com/embed/sEWZf45s7zU'
    },

     {
      title: 'Tamil Nadu Rain Updates',
      description:
        'வெளுத்து வாங்கப்போகும் கனமழை - மக்களே உஷார்.',

      video:
        'https://www.youtube.com/embed/ofdaogLH07M'
    },

     {
      title: 'Lockdown updates in India',
      description:
        'இந்தியாவில் மீண்டும் Lockdown வர.."அடித்துச் சொல்லும் கணபதி | PT OPEN TALK.',

      video:
        'https://www.youtube.com/embed/Q2gc9BhQ9IA'
    },

     {
      title: 'Crime News Today',
      description:
        ' While the parents allege murder, harassment, and a dowry death, the in-laws maintain it was a suicide.',

      video:
        'https://www.youtube.com/embed/ykOmY3zax5U'
    },

     {
      title: 'World News Headlines Today',
      description:
        'Chinas Foreign Ministry Briefing as Russian President Arrives in China.',

      video:
        'https://www.youtube.com/embed/b_rwLF5fzW4'
    },


    {
      title: 'Education & Student News',
      description:
        'tn board results, tn board result, 12th board exam result, tamil nadu 12th result, tamil nadu 12th result 2026, tn 12th result today.',

      video:
        'https://www.youtube.com/embed/GjqxRihd8Gc'
    }

  ]

  return (

    <div className='bottom-news-container'>

      <div className='bottom-news-heading'>

        <h1>Trending News Videos</h1>

        <p>
          Watch today’s most trending live and breaking news videos
        </p>

      </div>

      <div className='bottom-news-grid'>

        {
          videos.map((item, index) => (

            <div
              className='bottom-video-card'
              key={index}
            >

              <iframe
                src={item.video}
                title='news-video'
                allowFullScreen
              ></iframe>

              <div className='bottom-video-content'>

                <h2>{item.title}</h2>

                <p>{item.description}</p>

              </div>

            </div>
          ))
        }

      </div>

    </div>
  )
}

export default BottomNewsVideos