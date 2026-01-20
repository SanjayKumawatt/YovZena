import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Component/ErrorPage'
import Home from './Pages/Home'
import About from './Pages/About'
import ServicesPage from './Pages/ServicesPage'
import Blog from './Pages/Blog'
import Contact from './Pages/Contact'
import PrivacyPolicy from './Pages/Privacy'
import Terms from './Pages/Terms'
import Login from './Pages/Login'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/about",
          element:<About/>
        },
        {
          path:"/services",
          element:<ServicesPage/>
        },
        {
          path:"/blog",
          element:<Blog/>
        },
        {
          path:"/contact",
          element:<Contact/>
        },
        {
          path:"/privacy",
          element:<PrivacyPolicy/>
        },
        {
          path:"/terms",
          element:<Terms/>
        },
        {
          path:"/login",
          element:<Login/>
        },
      ]
    }
  ])
  
  return (
    
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App