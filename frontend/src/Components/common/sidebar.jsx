import React, { useEffect, useState } from 'react'
import MessageList from '../features/message/messageList'
import Button from './button'
import { useAuth } from '../../context/AuthContext'
import { useParams } from 'react-router-dom'
import useMediaQuery from '../../hooks/useMediaQuery'
import UserList from '../features/message/UserList'
import api from '../../api/axios'
import { FaWindowClose } from 'react-icons/fa';
import { useMessages } from '../../context/MessageContext'

const sidebar = () => {
    const { logout, user } = useAuth()
    const [search, setSearch] = useState("")
    const [isSearching, setIsSearching] = useState(false)
    const {setConversationID} = useMessages()
    const [users, setUser] = useState([])
    const [searchLoading, setSearchLoading] = useState(false)
    const isDesktop = useMediaQuery("(max-width: 768px)")
    const conversationid = useParams()
    const id = conversationid.conversationid

    useEffect(() => {
        const getUSer = async () => {
            if(!search) {
                setUser([])
                return
            }
            setSearchLoading(true)
            try {
                 const result = await api.get("/api/findUser", {
                    params: {
                        search: search,
                        offset: 0,
                        limit: 20
                    }
                })
                console.log("result: ",result.data);
                
                setUser(result.data)
            } catch (error) {
                console.error("search error", error);
                setUser("")
            }finally{
                setSearchLoading(false)
            }
        }
        getUSer()
    }, [search])
    
    
    useEffect(() => {
          setConversationID(id)
    }, [user,id])
   
  return (
    <div className={`sidebar h-screen  bg-dark  p-2.5  flex flex-col ${isDesktop && id? "hidden": "flex"}`}>
        <div className='flex flex-shrink-0 gap-2 w-full h-16  mb-2.5'>
            <div className='w-12 h-12 rounded-full'>
                <img className='w-full h-full rounded-full' src="/vite.svg" alt="" />
                </div>
                <div>
                  <h1 className='text-white'>{user.user_name}</h1>
                  <p className='text-[rgba(253,255,255,0.68)] text-[12px]'>user ID: {user.user_Id}</p>
            </div>
        </div>
        <div className='w-full mb-10 flex-1 overflow-hidden flex flex-col'>
            <div className='w-full h-16 mb-2 flex items-center gap-1'>
                {
                isSearching && (
                    <div
                        className='p-2'
                        onClick={() => {
                            setIsSearching(false), setSearch('')
                        }}
                    >
                    <FaWindowClose size={30} color='#67C090'/>
                    </div>
                )
                }
               <input 
                 type="text"
                 className='w-full border-[1px] outline-none text-white border-white p-2 rounded-2xl'
                 placeholder='search'
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
                 onClick={() => setIsSearching(true)}
             />
            </div>
            {
                !isSearching? (
                    <div className='conversation  flex-1 overflow-hidden'>
                        <MessageList/>
                    </div>
                ) : (
                    <div className='conversation  flex-1 overflow-hidden'>
                        <UserList data={users} search={{search, setSearch}} setIsSearching={setIsSearching}/>
                    </div>
                )
            }


            
        </div>
        <div className='w-full flex-shrink-0  flex justify-center py-5'>
                <Button buttonOnclick={logout} ClassName = "bg-red-700 w-full" text="Logout"/>
        </div>
    </div>
  )
}

export default sidebar
