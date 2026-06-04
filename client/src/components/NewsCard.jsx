function NewsCard({ title, image, video }) {
  return (
    <div className='news-card'>

      <img src={image} alt='' />

      <div className='news-content'>
        <h3>{title}</h3>

        <iframe
          width='100%'
          height='220'
          src={video}
          title='news-video'
          allowFullScreen
        ></iframe>
      </div>


    </div>
  )
}

export default NewsCard