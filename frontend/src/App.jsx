import { useEffect, useState } from 'react'
import './App.css'
import {BrowserRouter, Route, Routes} from "react-router-dom"
import  AuthProvider  from "./context/AuthContext"
import ConversationProvider from './context/ConversationContext'
import MessageProvider from './context/MessageContext'
import Message from './pages/message'
import Layout from './Components/layouts/rootLayout/layout'
import Home from './pages/home'
import ProtectedRoutes from './routes/ProtectedRoutes'
import PublicRoutes from './routes/PublicRoutes'

function App () {
  return (
    <AuthProvider>
      <ConversationProvider>
        <MessageProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<PublicRoutes />}>
                <Route path='/' element={<Home />} />
              </Route>

              <Route element={<ProtectedRoutes />}>
                <Route element={<Layout />}>
                  <Route
                    path='/message/:conversationid?'
                    element={<Message />}
                  />
                </Route>
              </Route>
            </Routes>
          </BrowserRouter>
        </MessageProvider>
      </ConversationProvider>
    </AuthProvider>
  )
}


export default App
