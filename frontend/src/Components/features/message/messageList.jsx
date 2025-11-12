import { Link, useParams,useLocation } from "react-router-dom"
import MessageListSkeleton from "./MessageListSkeleton"
import { useConversation } from "../../../context/ConversationContext"
import { useEffect, useRef } from "react"
import { useMessages } from "../../../context/MessageContext"
import { useAuth } from "../../../context/AuthContext"
const messageList = () => {
  const {conversationList, messageListLoading, setConversationList, createdConversationId } = useConversation()
  const {conversationID, setConversationExist} = useMessages()
  const {user} = useAuth()
  const prevConversationID = useRef(null);

useEffect(() => {
  if (prevConversationID.current === null) {
    prevConversationID.current = conversationID
    return
  }
  prevConversationID.current = conversationID
  
  if (prevConversationID.current != createdConversationId) {
    localStorage.removeItem('tempConversation')
    console.log('This useEffect run in MessList')

    setConversationList(
      prev =>
        prev.filter(
          conv => !conv.temporary || conv.conversationID == conversationID
        )
      // return temp || prev
    )
  }
  
}, [conversationID])

    

  return (
    <div className="w-full h-full overflow-y-scroll">
      {
        messageListLoading? (
          <MessageListSkeleton />
        ) : (
          <div className="flex flex-col gap-4 ">
            {conversationList.map((item) => (
                <Link key={item.conversationID} to={`/message/${item.conversationID}`}>
                    <div className='w-full h-16 flex gap-4 items-center bg-[rgba(0,0,0,.15)]' onClick={() => setConversationExist(true)}>
                      <div className='w-12 h-12 rounded-full'>
                        <img className='w-full h-full rounded-full' src="/vite.svg" alt="" />
                      </div>
                      
                      <div>
                        <h1 className='text-white'>{item?.receiver_name}</h1>
                        <p className='text-[rgba(253,255,255,0.68)]'>
                          {item.type == null? (
                                                      
                            item.message?.length > 20
                            ? item.message.substring(0, 20) + "..."
                            : item.message
                          
                          ) : 
                             "sent a File"
                          }

                        </p>
                      </div>
                    </div>
                </Link>
            ))}
          </div>
        )
      }
      
    </div>
  )
}

export default messageList
