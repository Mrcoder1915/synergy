import { useState } from "react"
import Button from "../../common/button"
import Input from "../../common/Input"
import api from "../../../api/axios"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../../context/AuthContext"

function Login({onclick, show}) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const {login, loadingRef} = useAuth()
  const nav = useNavigate()

  
  const onSubmit = async (e) => {
    e.preventDefault()
    if(!password || !email) {
        setErrorMessage("Enter valid email or password")
        return
      }

    setLoading(true)
    loadingRef.current?.continuousStart()
    try {
      const res = await api.post("/api/Login", {
        email,
        password
      })
      
      if(res.status == 200){
        login(res.data.user, res.data.accessToken)   
        nav("/message")    
      }
    } catch (error) {
      console.error("login fail: ",error)
      setErrorMessage("Wrong email or password")
    } finally {
      setLoading(false)
      loadingRef.current?.complete()
      setEmail("")
      setPassword("")
    }
  }
  
  return (
    
    <div className={`w-full md:w-[400px]  md:bg-[rgba(255,255,255,.15)] md:backdrop-blur-2xl rounded-2xl p-3 md:p-1.5 select-none flex flex-col transition-transform ease-in duration-300 absolute ${show == "login"?  " translate-x-[0]": " -translate-x-[200%]"} `}>
        <form onSubmit={onSubmit}>
        <h1 className='text-center text-4xl mt-10 text-[#67C090]'>Sign In</h1>
        {errorMessage? <p className="text-[14px] text-center pt-3 text-red-500">{errorMessage}</p> : ""}
        <div className='pt-10 w-full flex flex-col gap-5 m-auto'>
           <Input onchange={(e) => setEmail(e.target.value)} value={email} type="text" placeholder="Email or User name"/>
           <Input onchange={(e) => setPassword(e.target.value)} value={password} type="password" placeholder="Password"/>
        </div>
        <div className='w-full flex justify-between py-3 text-white'>
            <div className="flex items-center gap-1 ">
                <input type="checkbox" className="w-4 h-4"/>
                <p> Remember Me</p>
            </div>
            <p>Forgot Password</p>
        </div>
        <div>
          <Button text= "Sign In" disable={loading}  ClassName={`w-full ${loading? "opacity-50": ""}`}/>
        </div>
        <div className="w-full text-white py-2">
            <p>Dont Have an Account: <b className="underline" onClick={onclick}>SIGN UP</b></p>
        </div>
        <div className="w-full h-full flex items-center flex-col justify-center gap-4">
              <p className="text-[14px] text-[rgba(253,255,255,0.68)]">Or Sign Up Using</p> 
          <div className="w-full flex items-center justify-center gap-5">
               <div className="w-9 h-9 rounded-full">
              <img src="/google.svg" alt=""  className="w-full h-full rounded-full"/>
              </div>
              <div className="w-9 h-9 rounded-full">
                  <img src="/fb.svg" alt=""  className="w-full h-full rounded-full"/>
              </div>
          </div>        
        </div>
        </form>
    </div>
  )
}

export default Login