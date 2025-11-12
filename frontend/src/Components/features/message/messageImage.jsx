import React from 'react'
import { useMessages } from '../../../context/MessageContext'

const messageImage = () => {
  const { images } = useMessages()
  return (
    <div className='w-full max-h-[90%] flex gap-5 flex-wrap md:p-5 overflow-y-auto'>
      {images.length > 0
        ? images.map((item, index) => (
            <div className='w-[100px] h-[100px] md:w-[150px] md:h-[150px] bg-white rounded-2xl drop-shadow-2xl '>
              <img src={item.message} alt='images' className='w-full h-full object-cover rounded-2xl'/>
            </div>
          ))
        : ''}
    </div>
  )
}

export default messageImage
