  import React from 'react'
  import HomePage from './pages/HomePage'
  import { createBrowserRouter, RouterProvider } from 'react-router-dom'
  import AboutPage from './pages/AboutPage'
  import ContactPage from './pages/ContactPage'

  function App() {
    let router=createBrowserRouter([
      {
        path:'/',
        element:<HomePage/>
      },
        {
        path:'/about',
        element:<AboutPage/>
      },
        {
        path:'/contact',
        element:<ContactPage/>
      }
    ])
    return <RouterProvider router={router}/>
  }

  export default App