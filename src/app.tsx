import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from '@/components/ui/ToastNotification'
import { AppRouter } from '@/router/AppRouter'

export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <AppRouter />
    </BrowserRouter>
  )
}

