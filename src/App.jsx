
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import RedirectLink from './pages/Redirect-link'
import Link from './pages/Link'
import AppLayout from './layouts/app-layout'
import UrlProvider from './context'
import RequireAuth from './components/require-auth'

const router = createBrowserRouter([
  {
    element:<AppLayout/>,
    children :[
      {
        path:'/',
        element:<Landing/>,
      },
      {
        path:'/auth',
        element:<Auth/>
      },
      {
        path:'/dashboard',
        element:<RequireAuth><Dashboard/></RequireAuth>
      },
      {
        path:'/:id',
        element:<RedirectLink/>
      },
      {
        path:'/link/:id',
        element:<RequireAuth><Link/></RequireAuth>
      }
    ]
  }
])


function App() {
  

  return (
    <UrlProvider>
      <RouterProvider router={ router }/>
    </UrlProvider>
     
     
  )
}

export default App
