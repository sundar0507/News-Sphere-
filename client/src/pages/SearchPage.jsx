import { useParams } from 'react-router-dom'

function SearchPage() {

  const { query } = useParams()

  return (

    <div
      style={{
        minHeight:'100vh',
        background:'#050816',
        color:'white',
        padding:'60px'
      }}
    >

      <h1
        style={{
          fontSize:'55px',
          marginBottom:'20px'
        }}
      >
        Search Results
      </h1>

      <p
        style={{
          fontSize:'28px',
          color:'#c5c5c5'
        }}
      >
        Showing results for:
        <span style={{color:'#ff3b3b'}}>
          {" "} {query}
        </span>
      </p>

    </div>
  )
}

export default SearchPage