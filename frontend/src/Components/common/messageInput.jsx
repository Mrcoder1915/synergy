import React from 'react'
import Button from "./button"
import { MdOutlineEmojiEmotions } from "react-icons/md";
import { IoSendSharp } from "react-icons/io5";
import { FaFileImage } from "react-icons/fa";
import { useState } from 'react';
import useMediaQuery from '../../hooks/useMediaQuery';
import { useMessages } from '../../context/MessageContext';
import { FaWindowClose } from 'react-icons/fa';

const messageInput = () => {
  const isMobile = useMediaQuery("(max-width: 768px)") 
  const [file, setFile] = useState(null)
  const {sendMessage, sendingLoading} = useMessages()
  const [message, setMessage] = useState("")
  // console.log("file: ", file);
  
  
  
  const handleChange = (e) => {
    const selectedFile = e.target.files[0]
    console.log(selectedFile.type);
    
    setFile(selectedFile)

  }
  
  return (
    <div className='w-full p-3 bottom-0 flex flex-col gap-1 bg-white'>
      {
        file && (
          <>
          
          <div className='w-full p-2 border-t-2 border-black flex gap-2'>
            <div className='flex flex-1 flex-row gap-2 select-none'>
            <img
              className='w-16 h-16 rounded-2xl object-cover'
              src={file && URL.createObjectURL(file)}
              alt=''
            />
            </div>
            <div className='w-10 h-full'>
              <div  onClick={() => setFile(null)}>
                <FaWindowClose size={30} color='#67C090'/>
              </div>
            </div>
          </div>
          </>
        )
      }
        <div className='w-full p-3 bottom-0 flex gap-3 bg-white'>
        <div className='w-[80px] p-1.5 text-3xl inline-flex gap-3 justify-center items-center'>
            <MdOutlineEmojiEmotions size={20}/>
            <input type="file" name="file" id="file" className='hidden' onChange={handleChange}/>
            <label htmlFor="file"><FaFileImage size={20}/></label>
            
        </div>

        <textarea 
             className='flex-1 h-11 p-1.5 rounded-[5px] outline-0 border-2 border-black resize-none'
             placeholder='Message'
             wrap="off" 
             value={message}
             onChange={(e) => setMessage(e.target.value)}
        >
        </textarea>
        <Button 
          buttonOnclick={() => (sendMessage({text: message, file}), setMessage(""), setFile(null))}
          text= {`${!isMobile? "Send":  ""}`} disable={sendingLoading} Icon={<IoSendSharp/>}
          ClassName={"w-[50px] md:w-[150px]"}
         />
        </div>
    </div>
  )
}

export default messageInput
