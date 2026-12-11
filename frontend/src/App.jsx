import React from 'react'
import { RouterProvider } from 'react-router'
import { router } from './config/reactRouter'

const App = () => {
  return (
    <RouterProvider router={router} />
  )
}

export default App