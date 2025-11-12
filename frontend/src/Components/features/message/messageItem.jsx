import { useRef, useEffect } from "react"
import { useAuth } from "../../../context/AuthContext"
import MessageItemSkeleton from "./MessageItemSkeleton"
import { useMessages } from "../../../context/MessageContext"

const messageItem = () => {
    const scrollRef = useRef()
    const {messages, loading, conversationID} = useMessages()
    const {user} = useAuth()
    
useEffect(() => {
    if (!scrollRef.current) return

    const timer = setTimeout(() => {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }, 100)

    return () => clearTimeout(timer)
  }, [messages, conversationID])

    const formatDate = (messageDate) => {
      const date = new Date(messageDate)
      const formatedDate = date.toLocaleDateString()

      return formatedDate
    }

  return (
            <div ref={scrollRef} className=" w-full  h-full pb-2 p-3 flex flex-col justify-end-safe gap-10 overflow-y-auto ">
               {
                  loading ?  (
                     <MessageItemSkeleton />
                  ) : (
                  messages?.map((message) => {
                     {if(message.message == null){
                        return
                     }
                     }
                     return (
                     <div key={message?.message_id} className={`w-full  will-change-transform flex items-end ${message?.user_Id == user?.user_Id? "justify-end": ""}`}>
                        <div className = {
                                          `min-w-[150px] max-w-[250px] xs:max-w-[60%] md:max-w-[350px] xl:max-w-[70%] h-auto  p-2 rounded-2xl relative pb-5
                                           ${
                                             message?.user_Id == user.user_Id && !message?.is_File ? ("bg-[#67C090]")
                                             : message?.is_File
                                             ? (" bg-none")
                                             : "text-white bg-[#37353E]"
                                           }
                                       `}>
                           {message?.type == null? 
                              <p  className="break-all whitespace-pre-wrap">{message?.message && message?.message}</p>
                            :
                            <img className="rounded-2xl hover:scale-95 delay-75 ease-linear min-h-[100px] max-h-[300px] w-[200px] object-contain" src={message?.message && message?.message} alt="" />
                           }
                           <div className="w-full h-5 absolute left-0 bottom-0" >
                              <div className={`w-32 h-full   rounded-tr-2xl rounded-b-2xl backdrop-blur-2xl ${message?.user_Id == user.user_Id?  "bg-[rgba(0,0,0,.1)]": "bg-[#67C090]"}`}>
                                 <p className="text-xs text-center ">{formatDate(message?.Date)}</p>
                              </div>
                             
                              {message?.loading == true &&
                                 <div className={`flex ${message?.user_Id == user.user_Id? "justify-end": ""}`}>
                                    <svg
                                       className=" size-5 text-[#67C090]  animate-spin"
                                       xmlns="http://www.w3.org/2000/svg"
                                       fill="none"
                                       viewBox="0 0 24 24"
                                    >
                                       <circle
                                          className="opacity-25"
                                          cx="12"
                                          cy="12"
                                          r="10"
                                          stroke-width="1"
                                       ></circle>
                                       <path
                                          className="opacity-75"
                                          fill="currentColor"
                                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                       ></path> 
                                    </svg>
                                 </div>
                              }
                           </div>
                        </div>
                     </div>)
})
                  )

               }
            </div>
  )
}

export default messageItem
