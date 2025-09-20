import React, { useContext, useState } from 'react'
import { useTheme } from '../Hooks/useTheme'
// import { ThemedContext } from './Contexts/ThemeContext'

const Header = ({theme}) => {
  // const [isDark,setIsDark]=theme
  // const [isDark,setIsDark]=useContext(ThemedContext)
  const [isDark,setIsDark]=useTheme()

  // if (isDark){
  //   document.body.classList.add("dark")
  // }
  // else{
  //   document.body.classList.remove("dark")
  // }
  return (
      <header className={`header-container ${isDark?'dark':''}`}>
      <div className="header-content">
        <h2 className="title">
          <a href="/">Where in the worlds?</a>
        </h2>
        <p className="theme-changer" onClick={()=>{
          
          setIsDark(!isDark)
          localStorage.setItem('isDarkMode',!isDark)
        }
        }>
          <i className={`fa-solid fa-${isDark?"sun":"moon"}`} />
          &nbsp;&nbsp;{isDark?"Light":"Dark"} Mode
        </p>
      </div>
    </header>
  )
}

export default Header
