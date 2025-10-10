import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'

import AppLayout from './layouts/AppLayout'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Articles from './pages/Articles'
import StrategyRoom from './pages/StrategyRoom'
import Children from './pages/Children'
import Settings from './pages/Settings'

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <Landing /> },
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/articles', element: <Articles /> },
      { path: '/strategy', element: <StrategyRoom /> },
      { path: '/children', element: <Children /> },
      { path: '/settings', element: <Settings /> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
