import React from 'react'

const MessageItemSkeleton = () => {
  return (
    <div className='w-full flex-1 px-5 bg-gray-200 animate-pulse flex flex-col justify-end gap-5'>
        <div className='w-full h-16  flex justify-end'>
            <div className='w-[40%] h-full bg-gray-300 rounded-2xl'></div>
        </div>
        <div className='w-full h-16'>
            <div className='w-[40%] h-full bg-gray-300 rounded-2xl'></div>
        </div>
        <div className='w-full h-24'>
            <div className='w-[40%] h-full bg-gray-300 rounded-2xl'></div>
        </div>
        <div className='w-full h-16  flex justify-end'>
            <div className='w-[40%] h-full bg-gray-300 rounded-2xl'></div>
        </div>
        <div className='w-full h-28'>
            <div className='w-[40%] h-full bg-gray-300 rounded-2xl'></div>
        </div>
    </div>
  )
}

export default MessageItemSkeleton
