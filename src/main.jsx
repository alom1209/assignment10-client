import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Toaster } from 'react-hot-toast'
import { RouterProvider } from "react-router/dom";
import { router } from './Router/Routes.jsx'
import AuthProvider from './context/AuthProvider.jsx'
import { ToastContainer } from 'react-toastify'
import { LoadingProvider } from './context/LoadingContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <AuthProvider>
    <LoadingProvider>
      <RouterProvider router={router}></RouterProvider>
   <Toaster></Toaster>
    <ToastContainer />
    </LoadingProvider>
   </AuthProvider>
  </StrictMode>,
)
