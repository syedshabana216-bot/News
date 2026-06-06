import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import Navbar from './Component/Navbar'
import Newsboard from './Component/Newsboard'
import NewsItem from './Component/NewsItem'

export const App = () => {
  const [category, setcategory] = useState('general')

  return (
    <>
      <Navbar setcategory={setcategory} />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/news' element={<Newsboard category={category} />} />
        <Route path='/item' element={<NewsItem />} />
      </Routes>
    </>
  )
}
export default App

