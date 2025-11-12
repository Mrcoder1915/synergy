import { useState } from 'react'
import Login from '../Components/features/auth/Login'
import Register from '../Components/features/auth/Register'
import Button from '../Components/common/button'
import useMediaQuery from '../hooks/useMediaQuery'
import { useEffect } from 'react'

const Home = () => {
  const [login, setLogin] = useState("login")
  const [showLogin, setShowLogin] = useState(false)
  const isMobile = useMediaQuery("(max-width: 768px)")

  useEffect(() => {
    localStorage.setItem("currentLocation", "/message")
  }, [])

  const HandleChange = (setter) => {
    setLogin(setter)
  }
  const handleShow = () => {
    setShowLogin(prev => !prev)
  }
  
  return (
    <div className='w-full h-screen bg-dark flex overflow-hidden'>
        <div className='absolute top-0 w-full px-5 py-7 z-50 flex md:hidden  justify-end'>
            <Button  buttonOnclick={handleShow} text={!showLogin? "Sign in": "X"}/>
        </div>
        <div className={`md:w-full h-full flex flex-col gap-4 items-center justify-center ${showLogin && isMobile? "w-0 hidden": "w-full"}`}>
                <h1 className='text-7xl md:text-9xl text-[#67C090]'>SYNERGY</h1>
                <p className='text-[rgba(253,255,255,0.68)]'>Connect With Your Love Ones</p>
        </div>
        <div className={`md:w-full h-full flex justify-center items-center relative overflow-hidden ${showLogin && isMobile? "w-full": "w-0"}`}>
            <Login show={login} onclick={() => HandleChange("register")}/>
            <Register show={login}  onclick={ () => HandleChange("login")}/>
        </div>
    </div>
  )
}

export default Home
