import React, { useEffect, useState } from 'react'
import MessageImage from './messageImage'
import MessageLink from './messageLink'
import MessageFile from './messageFile'
import {motion, AnimatePresence} from 'framer-motion'
import { FaAngleLeft,  } from 'react-icons/fa';
import { useMessages } from '../../../context/MessageContext'
 
const messageInfo = ({backBtnClick}) => {
    const {getImages, getFiles, getLinks, conversationID, messages} = useMessages()  
    const tabs = ["Images", "Files", "Links"]
    const [selected, setSelected] = useState(tabs[0])
    const [limit, setLimit] = useState(10)
    const [offset, setOffset] = useState(0)
    console.log("conversationID in info: ", conversationID);
    
    useEffect(() => {
        if(!conversationID) return; 
        if(selected == "Images"){
            getImages(conversationID, limit, offset)
        }else if(selected == "Files"){
            getFiles(conversationID, limit, offset)
        }else{
            getLinks(conversationID, limit, offset)
        }
    }, [selected, conversationID, messages])
  return (
    <div className='w-full h-full'>
        <header className='w-full h-[60px] p-2 flex items-center gap-3 shadow'>
              <div className="h-full border-black border-2 border-solid rounded-[10px] xl:hidden" onClick={backBtnClick}>
                  <FaAngleLeft size={40} color="green"/>
               </div>
            {
                tabs.map((selection, index) => (
                    <div 
                        key={index}
                        onClick={() => setSelected(selection)}
                        className={`flex-1 bg-dark p-2 rounded-2xl text-white pointer transition-all delay-75 ease-in-out  ${selected === selection? "bg-secondary text-black" : ""}`}           
                    >
                        <h1 className='text-center select-none'>{selection}</h1>
                    </div>
                ))
            }

        </header>
        <div className='flex-1 h-full p-5 overflow-hidden'>
            {/* --------for images-------- */}
            <AnimatePresence mode='wait'>
                {selected === "Images" && (
                    <motion.div
                        key="Images"
                        initial = {{opacity: 0, x: 50}}
                        animate = {{opacity: 1, x: 0}}
                        exit = {{opacity: 0, x: -50}}
                        transition={{duration: 0.3}}
                        className="h-full"
                    >
                        <MessageImage/>
                    </motion.div>
                    )}
                {selected === "Links" && (
                    <motion.div
                        key="Links"
                        initial = {{opacity: 0, x: 50}}
                        animate={{opacity: 1, x: 0}}
                        exit = {{opacity: 0, x: -50}}
                        transition={{duration: 0.3}}
                        className="h-full"
                    >
                        <MessageLink/>
                    </motion.div>
                    )}
                {selected === "Files" && (
                    <motion.div
                        key="file"
                        initial = {{opacity: 0, x: 50}}
                        animate = {{opacity: 1, x: 0}}
                        exit = {{opacity: 0, x: -50}}
                        transition={{duration: 0.3}}
                        className="h-full"
                    >
                        <MessageFile/>
                    </motion.div>
                    )}
            </AnimatePresence>
        </div>
    </div>
  )
}

export default messageInfo
