import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'

import Home from './pages/Home'
import LiveNews from './pages/LiveNews'
import Latest from './pages/Latest'
import India from './pages/India'
import Election from './pages/Election'
import Education from './pages/Education'
import CityNews from './pages/CityNews'
import Profile from './pages/Profile'
import WeatherPage from './pages/WeatherPage'
import ArticleDetails from './pages/ArticleDetails'
import Sports from './pages/Sports'
import Tv from './pages/Tv'
import Premium from './pages/Premium'
import Footer from './components/Footer'
import SearchPage from './pages/SearchPage'
import CitiesPage from './pages/CitiesPage'
import GoldPrice from './pages/GoldPrice'
import SilverPrice from './pages/SilverPrice'

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/live' element={<LiveNews />} />
        <Route path='/latest' element={<Latest />} />
        <Route path='/india' element={<India />} />
        <Route path='/election' element={<Election />} />
        <Route path='/education' element={<Education />} />
        <Route path='/city/:city' element={<CityNews />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/weather' element={<WeatherPage />} />
        <Route path='/article/:id'element={<ArticleDetails />} />
        <Route path='/sports' element={<Sports />} />
        <Route path='/tv' element={<Tv />} />
        <Route path='/premium' element={<Premium />} />
        <Route path='/search/:query' element={<SearchPage />} />
        <Route path='/cities' element={<CitiesPage />} />
        <Route path='/gold' element={<GoldPrice />} />
        <Route path='/silver' element={<SilverPrice />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  )
}

export default App