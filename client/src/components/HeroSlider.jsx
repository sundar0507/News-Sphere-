import { useEffect, useState } from 'react'

import './HeroSlider.css'

function HeroSlider() {

  const slides = [

    {
      image:
        'https://images.unsplash.com/photo-1495020689067-958852a7765e',

      title:
        'BREAKING NEWS LIVE',

      desc:
        'Watch live updates from India and around the world'
    },

    {
      image:
        'https://images.unsplash.com/photo-1504711434969-e33886168f5c',

      title:
        'ELECTION 2026',

      desc:
        'Latest election results and political updates'
    },

    {
      image:
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f',

      title:
        'WORLD EDUCATION',

      desc:
        'Global education news and student opportunities'
    }

    
  ]

  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {

    const slider = setInterval(() => {

      setCurrentSlide((prevSlide) =>
        prevSlide === slides.length - 1
          ? 0
          : prevSlide + 1
      )

    }, 4000)

    return () => clearInterval(slider)

  }, )

  return (

    <div className='hero-slider'>

      {
        slides.map((slide, index) => (

          <div
            key={index}
            className={
              index === currentSlide
                ? 'slide active'
                : 'slide'
            }
            style={{
              backgroundImage:
                `linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.7)), url(${slide.image})`
            }}
          >

            <div className='slide-content'>

              <h1>
                {slide.title}
              </h1>

              <p>
                {slide.desc}
              </p>

              <button>
                Watch Now
              </button>

            </div>

          </div>
        ))
      }

      {/* DOTS */}

      <div className='slider-dots'>

        {
          slides.map((_, index) => (

            <span
              key={index}
              className={
                index === currentSlide
                  ? 'dot active-dot'
                  : 'dot'
              }
              onClick={() => setCurrentSlide(index)}
            ></span>

          ))
        }

      </div>

    </div>
  )
}

export default HeroSlider