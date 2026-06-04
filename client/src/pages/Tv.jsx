import './Tv.css'

function Tv() {

  return (

    <div className='tv-page'>

      <h1>
        News Sphere TV
      </h1>

      <div className='tv-grid'>

        <iframe
          src='https://www.youtube.com/embed/WB-y7_ymPJ4'
          title='tv1'
          allowFullScreen
        ></iframe>

        <iframe
          src='https://www.youtube.com/embed/gCNeDWCI0vo'
          title='tv2'
          allowFullScreen
        ></iframe>

      </div>

    </div>
  )
}

export default Tv