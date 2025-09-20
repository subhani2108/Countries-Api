
import { useState } from 'react'
import Header from '../Components/Header'
import "./App.css"
import { Outlet } from 'react-router-dom'
import { ThemeProvider } from '../Components/Contexts/ThemeContext'

const App = () => {

  const [isDark,setIsDark]=useState(JSON.parse(localStorage.getItem("isDarkMode")))
  
  return (
    
    
          <ThemeProvider>
            <Header/>
            <Outlet/>
          </ThemeProvider>
    
    
  )
}

export default App

// const [isDark,setIsDark]=useState(JSON.parse(localStorage.getItem("isDarkMode")))
{/* // <ThemedContext.Provider value={[isDark,setIsDark]}>  */}
{/* <Header theme={[isDark,setIsDark]}/> */}
{/* <Outlet context={[isDark,setIsDark]}/> */}
{/* // </ThemedContext.Provider> */}