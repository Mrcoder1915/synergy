import { createContext, useContext, useEffect, useState, useRef } from 'react'
import { useAuth } from './AuthContext'
import api from '../api/axios'
import { useConversation } from './ConversationContext'

export const MessageContext = createContext(null)

const MessageProvider = ({children}) => {
      const {user} = useAuth()
      const {conversationList, setConversationList } = useConversation()
      const [messages, setMessages] = useState([])
      const [loading, setLoading] = useState(false)
      const [conversationID, setConversationID] = useState(null)
      const [sendingLoading, setSendingLoading] = useState(false)
      const [receiverName, setReciverName] = useState(null)
      const [conversationExist, setConversationExist] = useState(true)
      const [images, setImages] =  useState([])
      const cacheRef = useRef({})  


useEffect(() => {
    const getMessages = async () => {
      if(cacheRef.current[conversationID]){
        setMessages(cacheRef.current[conversationID])
        return
      }
      setLoading(true)
      try {
        const result = await api.get("/api/getMessage", {
          params: { conversationID }
        })
        
        setMessages(result.data)   
        cacheRef.current[conversationID] = result.data
      } catch (error) {
        let response = error.response.data
        console.error("messages fail to fetch: ", error.response)
        if(error.response.status == 404 && response.message == "Conversation not found"){
          setConversationExist(false)
        }
        
      }finally{
        setLoading(false)
      }
    }
    if(conversationID && user){
      getMessages()
    }
  }, [conversationID])

const sendMessage = async ({ text, file }) => {
  if (!text && !file) return

  const createTempMsg = (
    message_id,
    message,
    conversationID,
    Date,
    // is_File
    type,
    mime_type
  ) => {
    const tempMessage = {
      message_id,
      user_Id: user.user_Id,
      message,
      conversationID,
      Date,
      loading: true,
      // is_File
      type,
      mime_type
    }
    return tempMessage
  }

  const tempID = Date.now()

  let tempMessages = []

  if (text) {
    const tempMessage = createTempMsg(tempID, text, conversationID, tempID, null, null)
    tempMessages.push(tempMessage)
  }

  if (file) {
    const fileMessage = createTempMsg(
      tempID + 1,
      URL.createObjectURL(file),
      conversationID,
      tempID,
      file.type.split("/")[0],
      file.type
    )
    tempMessages.push(fileMessage)
  }

  setMessages(prev => [...prev, ...tempMessages])

  try {
    const formData = new FormData()
    formData.append('conversationID', conversationID)
    if (text) formData.append('message', text)
    if (file) formData.append('file', file)

    const result = await api.post('/api/insertMessage', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })

    setMessages(prev =>
      prev.map(Msg => { 
        const insertedMsg = result.data.data.find(
          newMsg =>
            (Msg?.message_id == tempID && newMsg?.type == null) ||
            (Msg?.message_id == tempID + 1 && newMsg?.type != null)
        )

        return insertedMsg || Msg
      })
    )
        setConversationList((prev) => (
          prev.map((item) => (
            item.conversationID == conversationID || item.temporary ?      
             {...item, message: result.data.data.at(-1).message, type: result.data.data.at(-1).type}
             : item
          ))
        ))
        
  } catch (error) {
    console.error('sending message failed:', error)
  } finally {
    setSendingLoading(false)
  }
}

const SelectRecieverName = (data) => {
  const activeConversation = data.find(
    item => item.conversationID == conversationID
  )
  if (activeConversation) {
    setReciverName(activeConversation.receiver_name)
    console.log("active: ", activeConversation);
    
  }
}
const getImages = async  (conversationID, limit, offset) => {
  console.log("convID in func: ", conversationID);
  
  try {
    const result = await api.get("/api/getImages", {
        params: {
          conversationID,
          limit,
          offset
      }
      
    })
    console.log("get images: ", result);
    
    setImages(result.data.data)
  } catch (error) {
    console.error("failed to fetch images")
    if(error.response.status == 404){
      setImages([])
    }
  }
}

  const value = {
    messages,
    loading,
    conversationID,
    setConversationID,
    sendMessage,
    receiverName,
    SelectRecieverName,
    conversationExist,
    setConversationExist,
    getImages,
    images
  }
  return (
    <MessageContext.Provider value={value}>
        {children}
    </MessageContext.Provider>
  )
}

export const useMessages = () => useContext(MessageContext)

export default MessageProvider

