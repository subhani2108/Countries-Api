import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Contact from '../Components/Contact.jsx'
import Header from '../Components/Header.jsx'
import Home from '../Components/Home.jsx'
import Error from '../Components/Error.jsx'
import CountryDetail from '../Components/CountryDetail.jsx'


const router=createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    errorElement:<Error/>,
    children:[
       {
          path:"/contact",
          element:<Contact/>
      },
       {
          path:"/",
          element:<Home/>
      },
        {
          path:"/:country",
          element:<CountryDetail/>
      },
    ]
  },
 
])

createRoot(document.getElementById('root')).render(
  <>

  <RouterProvider router={router}/>
  </>
)
