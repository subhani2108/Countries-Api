
import React, { useContext, useEffect, useState } from 'react'

import SearchBar from './SearchBar'
import SelectMenu from './SelectMenu'
import CountriesList from './CountriesList'
import { useOutletContext } from 'react-router'
// import { ThemedContext } from './Contexts/ThemeContext'
import { useTheme } from '../Hooks/useTheme'
// import {  useWindowSize } from '../Hooks/useWindowSize'


const Home = () => {
     const [query,setQuery]=useState("")
    //  const [isDark]=useOutletContext()
    //  console.log(theme);
    const [isDark]=useTheme()

    // const windowSize=useWindowSize()
     
  return (
    <>
    <main className={`${isDark?'dark':''}`}>
      {/* <h1 style={{textAlign:'center'}}>{windowSize.width}X{windowSize.height}</h1> */}
     <div className='search-filter-container'>

        <SearchBar setQuery={setQuery}/>
        <SelectMenu setQuery={setQuery}/>
    </div>
    {/* <CountriesList query={query}/> */}
    {query==='unmount'?'':<CountriesList query={query}/>}
    </main>
    </>
  )
}

export default Home
