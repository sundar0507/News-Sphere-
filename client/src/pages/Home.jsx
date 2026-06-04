import './Home.css'

import BottomNewsVideos from '../components/BottomNewsVideos'
import HeroSlider from '../components/HeroSlider'
import { Link } from 'react-router-dom'


function Home() {

  const topNews = [
    {
      title: 'India Breaking News Today',
      image:
        'https://images.unsplash.com/photo-1504711434969-e33886168f5c',
      video:
        'https://www.youtube.com/embed/WB-y7_ymPJ4',
      desc:
        'Latest political and economic updates happening across India.'
    },

    {
      title: 'Election Live Updates',
      image:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a',
      video:
        'https://www.youtube.com/embed/9Auq9mYxFEE',
      desc:
        'Live election counting and voting news from all states.'
    },

    {
      title: 'Education News Worldwide',
      image:
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f',
      video:
        'https://www.youtube.com/embed/fMzn3Z8Fs5w',
      desc:
        'International education updates and student opportunities.'
    }
  ]

  const articles = [
    {
      image:
        'https://images.unsplash.com/photo-1495020689067-958852a7765e',
      title: 'Technology is Changing Journalism',
      desc:
        'Artificial Intelligence and digital media are transforming the future of news.'
    },

    {
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
      title: 'World Market Updates',
      desc:
        'Stock market and business updates from global financial sectors.'
    },

     {
      image:
        'https://static.toiimg.com/thumb/imgsize-279593,msid-131028693,width-400,resizemode-4/131028693.jpg',
      title: 'TN Political News',
      desc:
        'CM has ordered the closure of 717 TASMAC liquor shops located near temples, schools, colleges and bus stands across the state.'
    },

    {
      image:
        'https://cf-images.assettype.com/thequint%2F2026-05-16%2Frp6i5yld%2Fchinamerica.jpg?auto=format%2Ccompress&fmt=webp&width=720',
      title: 'World news',
      desc:
        'US President Donald Trump’s recent visit to Beijing provided an opportunity to the world’s two most powerful men to calm worldwide anxieties.'
    },

    {
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
      title: 'World Market Updates',
      desc:
        'Stock market and business updates from global financial sectors.'
    },

    {
      image:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
      title: 'Sports Championship Highlights',
      desc:
        'Top sports stories and championship highlights around the world.'
    }
  ]

  return (

    <div className='home-container'>

      {/* HERO SECTION */}
      <HeroSlider />

    

      {/* BREAKING NEWS */}

      <div className='breaking-news'>

        <marquee>
          🔴 BREAKING :
          India Elections • Chennai Weather • Technology • Sports • Education • Politics
        </marquee>

      </div>

      {/* LIVE VIDEO SECTION */}

      <section className='video-section'>

        <div className='section-header'>

          <h2>Trending Live News</h2>

        </div>

        <div className='video-grid'>

          {
            topNews.map((news, index) => (

              <div className='video-card' key={index}>

                <img
                  src={news.image}
                  alt='news'
                />

                <div className='video-content'>

                  <h3>{news.title}</h3>

                  <p>{news.desc}</p>

                  <iframe
                    width='100%'
                    height='220'
                    src={news.video}
                    title='youtube-video'
                    allowFullScreen
                  ></iframe>

                </div>

              </div>
            ))
          }

        </div>

      </section>

      {/* ARTICLE SECTION */}

      <section className='article-section'>

        <div className='section-header'>

          <h2>Top Articles</h2>

        </div>

        <div className='article-grid'>

          {
            articles.map((article, index) => (

              <div className='article-card' key={index}>

                <img
                  src={article.image}
                  alt='article'
                />

                <div className='article-content'>

                  <h3>{article.title}</h3>

                  <p>{article.desc}</p>

                  <Link
                  to={`/article/${index}`}
                     state={article}
                  >   

                   <button>
                     Read More
                   </button>

                  </Link>

                  

                </div>

              </div>
            ))
          }

        </div>

      </section>

      <BottomNewsVideos />
      

    </div>
  )
}

export default Home