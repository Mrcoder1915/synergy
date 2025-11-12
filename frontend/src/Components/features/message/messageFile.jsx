import React from 'react'
import { SiGoogledocs } from 'react-icons/si';

const messageFile = () => {
  return (
    <div className='w-full max-h-screen flex flex-col gap-3 '>
        <div className='w-full flex items-center gap-2'>
            <div className='w-16 h-16 rounded-2xl shadow-2xl flex items-center justify-center'>
                <SiGoogledocs  size={40} />
            </div>
            <h1 className=' text-blue-400'>file.txt</h1>
        </div>
        <div className='w-full flex items-center gap-2'>
            <div className='w-16 h-16 rounded-2xl shadow-2xl flex items-center justify-center'>
                <SiGoogledocs  size={40}/>
            </div>
            <h1 className=' text-blue-400'>code.pptx</h1>
        </div>   
    </div>
  )
}

export default messageFile
