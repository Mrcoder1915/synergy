import React from 'react'

const MessageListSkeleton = () => {
  return (
      <div className="flex flex-col gap-4 animate-pulse">
                <div className='w-full h-16 flex gap-4 p-3 items-center bg-gray-400 rounded-2xl'>
                  <div className='w-12 h-12 rounded-full bg-gray-500'></div>
                  <div className='w-full h-full flex flex-col gap-3'>
                    <h1 className='w-38 h-5 bg-gray-500 rounded-3xl'></h1>
                    <p className='w-28 h-5 bg-gray-500 rounded-3xl'></p>
                  </div>
                </div>
                <div className='w-full h-16 flex gap-4 p-3 items-center bg-gray-400 rounded-2xl'>
                  <div className='w-12 h-12 rounded-full bg-gray-500'></div>
                  <div className='w-full h-full flex flex-col gap-3'>
                    <h1 className='w-38 h-5 bg-gray-500 rounded-3xl'></h1>
                    <p className='w-28 h-5 bg-gray-500 rounded-3xl'></p>
                  </div>
                </div>
                <div className='w-full h-16 flex gap-4 p-3 items-center bg-gray-400 rounded-2xl'>
                  <div className='w-12 h-12 rounded-full bg-gray-500'></div>
                  <div className='w-full h-full flex flex-col gap-3'>
                    <h1 className='w-38 h-5 bg-gray-500 rounded-3xl'></h1>
                    <p className='w-28 h-5 bg-gray-500 rounded-3xl'></p>
                  </div>
                </div>
                <div className='w-full h-16 flex gap-4 p-3 items-center bg-gray-400 rounded-2xl'>
                  <div className='w-12 h-12 rounded-full bg-gray-500'></div>
                  <div className='w-full h-full flex flex-col gap-3'>
                    <h1 className='w-38 h-5 bg-gray-500 rounded-3xl'></h1>
                    <p className='w-28 h-5 bg-gray-500 rounded-3xl'></p>
                  </div>
                </div>
                <div className='w-full h-16 flex gap-4 p-3 items-center bg-gray-400 rounded-2xl'>
                  <div className='w-12 h-12 rounded-full bg-gray-500'></div>
                  <div className='w-full h-full flex flex-col gap-3'>
                    <h1 className='w-38 h-5 bg-gray-500 rounded-3xl'></h1>
                    <p className='w-28 h-5 bg-gray-500 rounded-3xl'></p>
                  </div>
                </div>
                <div className='w-full h-16 flex gap-4 p-3 items-center bg-gray-400 rounded-2xl'>
                  <div className='w-12 h-12 rounded-full bg-gray-500'></div>
                  <div className='w-full h-full flex flex-col gap-3'>
                    <h1 className='w-38 h-5 bg-gray-500 rounded-3xl'></h1>
                    <p className='w-28 h-5 bg-gray-500 rounded-3xl'></p>
                  </div>
                </div>
      </div>
  )
}

export default MessageListSkeleton
