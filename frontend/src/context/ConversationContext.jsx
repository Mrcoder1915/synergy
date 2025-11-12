import React, { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'
import api from '../api/axios'

export const ConversationContext = createContext(null)

const ConversationProvider = ({ children }) => {
  const [conversationList, setConversationList] = useState([])
  const [messageListLoading, setMessageListLoading] = useState(false)
  const [tempRecieverName, setTempReciverName] = useState(null)
  const [createdConversationId, setCreatedConversationId] = useState(null)
  const { user } = useAuth()

  console.log("conversationList: ", conversationList);
  

  const createConversation = async reciever_id => {
    try {
      const result = await api.post('/api/createConversation', {
        reciever_id
      })

      if (result.data.tempConversation && !localStorage.getItem('tempConversation')) {
        localStorage.setItem(
          'tempConversation',
          JSON.stringify(result.data.tempConversation)
        )
      }

      setCreatedConversationId(result.data?.conversationID)
      setTempReciverName(result.data.reciever)
      setConversationList(prev => {
        const exists = prev.some(
          conv =>
            conv.conversationID === result.data.tempConversation?.conversationID
        )
        if (!exists && result.data.tempConversation) {
          console.log(result.data.tempConversation.Date)

          return [result.data.tempConversation, ...prev]
        }
        return prev
      })
      return result.data.conversationID
    } catch (error) {
      console.error('creating conversation Fail: ', error)
    }
  }

  useEffect(() => {
    const getConversation = async () => {
      setMessageListLoading(true)
      try {
        const res = await api.get('/api/getConversation')
        setConversationList(res.data)

        if (localStorage.getItem('tempConversation')) {
          const tempConversation = JSON.parse(
            localStorage.getItem('tempConversation')
          )

          setConversationList(prev => {
            const exists = prev.some(
              conv => conv.conversationID === tempConversation.conversationID
            )
            if (!exists && tempConversation) {
              console.log(tempConversation.Date)

              return [tempConversation, ...prev]
            }
            console.log("prev", prev)
            return prev
          })
        }
      } catch (error) {
        console.error('conversation list fail: ', error)
      } finally {
        setMessageListLoading(false)
      }
    }
    if (user) {
      getConversation()
    }
  }, [user])

  useEffect(() => {
    console.log('temp in if outside: ')
  }, [user])

  const value = {
    conversationList,
    messageListLoading,
    setConversationList,
    createConversation,
    createdConversationId,
    tempRecieverName
  }

  return (
    <ConversationContext.Provider value={value}>
      {children}
    </ConversationContext.Provider>
  )
}

export const useConversation = () => useContext(ConversationContext)

export default ConversationProvider
