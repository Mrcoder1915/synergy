import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from "../../common/header"
import Sidebar from "../../common/sidebar"

const layout = () => {
  return (
    <>
        <div className='Layout  max-w-[2560px] m-auto'>
            <Header/>
            <Sidebar/>
                <Outlet/>
        </div>
    </>
  )
}

export default layout
