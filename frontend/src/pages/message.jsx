import {io} from "socket.io-client"
import { FaAngleLeft,  } from 'react-icons/fa';
import { MdCall, MdMissedVideoCall, MdPermDeviceInformation } from 'react-icons/md';
import MessageInput from "../Components/common/messageInput"
import MessageItem from "../Components/features/message/messageItem"
import MessageInfo from "../Components/features/message/messageInfo";
import { useParams,Link } from "react-router-dom"
import useMediaQuery from '../hooks/useMediaQuery'
import { useState } from "react";
import { useMessages } from "../context/MessageContext";
import { useConversation } from "../context/ConversationContext";

const message = () => {
   const [showMessageInfo, setShowMessageInfo] = useState(false)
   const isMobile = useMediaQuery("(max-width: 768px)")
   const isLaptop = useMediaQuery("(max-width: 1279px)")
   const conversationid = useParams()
   const id = conversationid.conversationid
   const {messages, loading, conversationExist} = useMessages()
   const {tempRecieverName} = useConversation()
   const handleChange = () => {
      setShowMessageInfo(!showMessageInfo)
   }
   
  return (
     <div className={`w-full  message overflow-hidden ${isMobile && id? "flex h-screen": "hidden"} md:flex`}>
      {!id && !isMobile || !conversationExist ? (  
         <div className="w-full h-full flex flex-col justify-center items-center gap-2">
            <h1 className="text-2xl lg:text-5xl">Welcome to Synergy</h1>
            <p className="text-[10px] lg:text-[14px]">Select or start a conversation to stay in touch with your loved ones.</p>
         </div>
      ) : (
      <>
       <div className={`w-full h-full border-r-[1px] border-[#37353E] flex flex-col  md:flex-1/2 ${showMessageInfo && isLaptop? "hidden": ""}`}>
         <div className="w-full h-[60px] p-2 flex items-center gap-3 shadow ">
            <Link to="/message">
               <div className="h-full border-black border-2 border-solid rounded-[10px] md:hidden">
                  <FaAngleLeft size={40} color="green"/>
               </div>
            </Link>
                           {
                  loading? 
                     <div className="flex flex-row items-center gap-4 animate-pulse w-full">
                           <div className='w-10 h-10 rounded-full bg-gray-500 flex-shrink-0'></div>
                           <div className='w-full h-full'>
                              <h1 className='w-38 h-5 bg-gray-500 rounded-3xl'></h1>
                           </div>
                     </div>
                  : 
               <>
            <div className="w-12 h-12 rounded-full">
               <img className="w-full h-full rounded-full" src="/vite.svg" alt="profile picture" />
            </div>
            <div>
                     <h2 className="text-2xl opacity-90">{messages[0]?.first_name || tempRecieverName?.first_name + " " + tempRecieverName?.last_name}</h2>  
            </div>
            </>
}
            <div className="flex flex-1 h-full items-center justify-end gap-5">
               <MdCall size={30}/> 
               <MdMissedVideoCall size={30}/> 
               <div className="xl:hidden " onClick={handleChange}>
                  <MdPermDeviceInformation size={30}/> 
               </div>
            </div>
         </div>
            <MessageItem />
            <MessageInput/>
       </div>
       <div className={`w-full h-full xl:flex xl:flex-1/2 ${showMessageInfo && isLaptop? "flex h-screen": "hidden"}`}>
         <MessageInfo backBtnClick = {handleChange}/>
       </div>
      </>
)}
     </div>
  )
}

export default message
