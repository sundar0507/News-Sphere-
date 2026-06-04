import { useLocation } from 'react-router-dom'

import './ArticleDetails.css'

function ArticleDetails() {

  const location = useLocation()

  const article = location.state

  return (

    <div className='article-details-page'>

      {/* HERO */}

      <div
        className='article-hero'
        style={{
          backgroundImage:
          `linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.8)), url(${article.image})`
        }}
      >

        <div className='article-overlay'>

          <h1>
            {article.title}
          </h1>

        </div>

      </div>

      {/* CONTENT */}

      <div className='article-content-container'>

        <div className='article-main-card'>

          <img
            src={article.image}
            alt='article'
          />

          <h2>
            {article.title}
          </h2>

          <p>
            {article.desc}
          </p>

          <p>

            News Sphere delivers accurate and real-time
            journalism with deep analysis on politics,
            business, education, sports, technology,
            elections and world affairs.

            This article provides complete updates,
            expert opinions and detailed reports related
            to the current topic.

          </p>

          <p>

            Stay connected with News Sphere for more
            live updates, breaking news and exclusive
            coverage from India and around the world.

          </p>

        </div>

      </div>

    </div>
  )
}

export default ArticleDetails